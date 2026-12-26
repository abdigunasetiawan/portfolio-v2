"use client";

import { useEffect, useRef } from "react";
import BrandIcon from "@/components/BrandIcon";
import { stackCounts } from "@/data/projects";

const GRAVITY = 0.45;
const TICK = 16.6; // ms

/** One tick for a box of balls. Speed is the distance moved since the last tick, so pushing a ball also gives it speed. */
function step(balls, width, height, held) {
  for (const ball of balls) {
    const speedX = (ball.x - ball.lastX) * 0.985;
    const speedY = (ball.y - ball.lastY) * 0.985;
    ball.lastX = ball.x;
    ball.lastY = ball.y;
    if (ball === held?.ball) {
      ball.x += (held.x - ball.x) * 0.35;
      ball.y += (held.y - ball.y) * 0.35;
    } else {
      ball.x += speedX;
      ball.y += speedY + GRAVITY;
    }
  }
  for (let pass = 0; pass < 8; pass++) {
    for (let i = 0; i < balls.length; i++) {
      for (let j = i + 1; j < balls.length; j++) {
        const a = balls[i];
        const b = balls[j];
        const dx = b.x - a.x || 0.01;
        const dy = b.y - a.y;
        const distance = Math.hypot(dx, dy);
        const overlap = a.r + b.r - distance;
        if (overlap <= 0) continue;
        const pushX = (dx / distance) * overlap * 0.5;
        const pushY = (dy / distance) * overlap * 0.5;
        a.x -= pushX;
        a.y -= pushY;
        b.x += pushX;
        b.y += pushY;
      }
    }
    for (const ball of balls) {
      ball.x = Math.min(Math.max(ball.x, ball.r), width - ball.r);
      if (ball.y > height - ball.r) {
        ball.y = height - ball.r;
        ball.lastX += (ball.x - ball.lastX) * 0.06; // the floor slows rolling
      }
    }
  }
  for (const ball of balls) ball.angle += (ball.x - ball.lastX) / ball.r;
}

/** The tools drop into a heap under the text and can be picked up and thrown. */
export default function Pile() {
  const box = useRef(null);
  const control = useRef({});

  useEffect(() => {
    const element = box.current;
    const nodes = [...element.children];
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = element.clientWidth;
    const height = element.clientHeight;
    const balls = nodes.map((node, index) => {
      const r = node.offsetWidth / 2;
      const x = width * (0.2 + 0.6 * ((index * 0.618) % 1));
      const y = -r - index * r * 1.5;
      return { x, y, lastX: x - Math.sin(index * 9) * 2, lastY: y, r, angle: Math.sin(index * 5) * 0.4 };
    });
    let frame = 0;
    let quiet = 0;
    let before = 0;

    const draw = () =>
      balls.forEach((ball, index) => {
        nodes[index].style.transform = `translate(${ball.x - ball.r}px, ${ball.y - ball.r}px)`;
        nodes[index].firstElementChild.style.transform = `rotate(${ball.angle}rad)`;
        nodes[index].style.visibility = "visible";
      });
    const loop = (now) => {
      // Fixed ticks, so the screen's refresh rate doesn't change the speed.
      const due = Math.floor((now - before) / TICK);
      const ticks = Math.min(due, 3);
      if (ticks > 0) {
        before += due * TICK;
        for (let i = 0; i < ticks; i++) step(balls, width, height, control.current.held);
        draw();
        const moving = balls.some((ball) => Math.hypot(ball.x - ball.lastX, ball.y - ball.lastY) > 0.12);
        quiet = moving || control.current.held ? 0 : quiet + 1;
      }
      frame = quiet > 40 ? 0 : requestAnimationFrame(loop);
    };
    const wake = () => {
      quiet = 0;
      if (frame) return;
      before = performance.now();
      frame = requestAnimationFrame(loop);
    };
    const settle = () => {
      for (let i = 0; i < 500; i++) step(balls, width, height);
      draw();
    };
    control.current.balls = balls;
    control.current.wake = wake;

    let started = false;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        if (calm) settle();
        else wake();
      },
      { threshold: 0.3 },
    );
    seen.observe(element);
    const resized = new ResizeObserver(() => {
      if (element.clientWidth === width) return;
      width = element.clientWidth;
      if (!started) return;
      if (calm) settle();
      else wake();
    });
    resized.observe(element);
    return () => {
      seen.disconnect();
      resized.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const place = (event) => {
    const area = box.current.getBoundingClientRect();
    return { x: event.clientX - area.left, y: event.clientY - area.top };
  };
  function grab(event, index) {
    event.currentTarget.setPointerCapture(event.pointerId);
    control.current.held = { ball: control.current.balls[index], ...place(event) };
    control.current.wake();
  }
  function drag(event) {
    if (control.current.held) Object.assign(control.current.held, place(event));
  }
  function drop() {
    control.current.held = null;
  }

  return (
    <>
      <p className="mx-auto max-w-[46rem] text-[clamp(1.375rem,2.8vw,2.125rem)] leading-[1.4] tracking-[-0.025em] text-pretty">
        I learned to program on my own, and I’m still studying: Information Systems, in Medan. I care most about the part people touch. This is what I’ve built with
        so far.
      </p>
      <ul aria-label="What I build with" ref={box} className="pile">
        {stackCounts.map(({ name }, index) => (
          <li key={name} onPointerDown={(event) => grab(event, index)} onPointerMove={drag} onPointerUp={drop} onPointerCancel={drop} onLostPointerCapture={drop}>
            <span className="pile-face">
              <BrandIcon name={name} className="size-[45%]" />
            </span>
            <span className="pile-name">{name}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm text-muted">Pick one up and throw it</p>
    </>
  );
}
