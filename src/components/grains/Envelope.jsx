"use client";

import { windAt } from "./shapes";
import { clamp, mix, noise } from "../portrait/drawing";
import { usePortraitCanvas } from "../portrait/usePortraitCanvas";

// Across the envelope from -0.5 to 0.5, down it from 0 to 1.
const FOLD = 0.58; // Where the folds meet.
const FLAP = 0.66; // How far the flap reaches once it is shut.
const pocketEdges = [
  [-0.5, 0, -0.5, 1, 170],
  [0.5, 0, 0.5, 1, 170],
  [-0.5, 1, 0.5, 1, 400],
  [-0.5, 0, 0, FOLD, 330],
  [0.5, 0, 0, FOLD, 330],
  [-0.5, 1, -0.1, FOLD + 0.1, 130],
  [0.5, 1, 0.1, FOLD + 0.1, 130],
];
const flapEdges = [
  [-0.5, 0, 0, FLAP, 330],
  [0.5, 0, 0, FLAP, 330],
];

const ease = (t) => t * t * (3 - 2 * t);

function fold() {
  const grains = [];
  const along = (edges, flap) => {
    for (const [ax, ay, bx, by, count] of edges) {
      for (let i = 0; i < count; i++) {
        const n = grains.length;
        const t = noise(n, 1);
        grains.push({ x: mix(ax, bx, t) + (noise(n, 2) - 0.5) * 0.006, y: mix(ay, by, t) + (noise(n, 3) - 0.5) * 0.014, flap });
      }
    }
  };
  along(pocketEdges, false);
  along(flapEdges, true);
  // A thin sprinkle on the paper itself.
  for (let i = 0; i < 420; i++) {
    const x = noise(i, 21) - 0.5;
    const y = noise(i, 22);
    if (y > FOLD * (1 - Math.abs(x) * 2)) grains.push({ x, y, flap: false, faint: true });
  }
  return grains.map((grain, i) => ({
    ...grain,
    size: mix(1, 1.9, noise(i, 4)) * (grain.faint ? 0.7 : 1),
    give: mix(0.3, 1, noise(i, 5)),
    loose: noise(i, 6) < 0.09,
    phase: noise(i, 7),
    turn: noise(i, 8) * 6.3,
  }));
}

function draw(ctx, { canvas, w, h, ink, paper, pointer, seconds, calm, live: stage, state }) {
  state.grains ??= fold();
  if (state.w !== w || state.h !== h) {
    const pocket = canvas.parentElement.querySelector("[data-pocket]");
    Object.assign(state, { w, h, left: pocket.offsetLeft, top: pocket.offsetTop, width: pocket.offsetWidth, height: pocket.offsetHeight });
  }
  const { left, top, width, height } = state;
  if (!calm) state.time = (state.time ?? 0) + seconds;
  const time = state.time ?? 0;

  // First the letter goes in (CSS), then the flap comes down, then it all blows away.
  const step = (from, to, takes) => (calm ? to : from + clamp(to - from, -seconds / takes, seconds / takes));
  state.shut = step(state.shut ?? 0, stage === "open" && !(state.gone > 0) ? 0 : 1, 1.25);
  state.gone = step(state.gone ?? 0, stage === "gone" && state.shut === 1 ? 1 : 0, 1.9);
  const { gone } = state;
  const lean = mix(-1, 1, ease(clamp((state.shut - 0.5) / 0.5, 0, 1)));
  const middle = left + width / 2;

  if (gone < 1) {
    // The paper hides what is inside it.
    ctx.fillStyle = paper;
    ctx.globalAlpha = 1 - clamp(gone * 4, 0, 1);
    ctx.beginPath();
    ctx.moveTo(left, top);
    ctx.lineTo(middle, top + height * FOLD);
    ctx.lineTo(left + width, top);
    ctx.lineTo(left + width, top + height + 2);
    ctx.lineTo(left, top + height + 2);
    ctx.fill();
    if (lean > 0) {
      ctx.beginPath();
      ctx.moveTo(left, top);
      ctx.lineTo(middle, top + height * FLAP * lean);
      ctx.lineTo(left + width, top);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  if (gone === 1) return false;

  ctx.fillStyle = ink;
  for (const { x, y, flap, size, give, loose, phase, turn } of state.grains) {
    // Behind the letter while it is open.
    if (flap && lean < 0 && Math.abs(x) * width < width / 2 - 20) continue;
    const wind = windAt(time, x + 0.5) * give;
    let px = middle + x * width + Math.sin(time * 0.9 + turn) * 0.9 + wind * 9;
    let py = top + y * (flap ? lean : 1) * height + Math.cos(time * 0.7 + turn) * 0.9 - wind * 4;
    let grown = size;
    if (loose && !calm) {
      const progress = (phase + time * 0.1) % 1;
      px += progress * progress * 150 * give;
      py -= progress * 46 * give;
      grown *= Math.min(1, (1 - progress) * 2);
    }
    if (pointer) {
      const dx = px - pointer.x;
      const dy = py - pointer.y;
      const distance = Math.hypot(dx, dy) || 1;
      const push = clamp(1 - distance / 70, 0, 1) * 16 * give;
      px += (dx / distance) * push;
      py += (dy / distance) * push;
    }
    if (gone) {
      // The side the wind blows towards leaves first.
      const off = clamp(gone * 1.7 - (0.5 - x) * 0.5 - phase * 0.2, 0, 1);
      px += off * off * w * mix(0.35, 0.75, give);
      py -= off * mix(20, 190, phase) + Math.sin(off * 5 + turn) * 18 * off;
      grown *= 1 - off;
    }
    ctx.fillRect(px, py, grown, grown);
  }
  return !calm;
}

const envelope = { draw, portrait: false, pointer: true, fps: 50 };

/** An envelope of grains over the `[data-pocket]` beside it. `stage` is open, closed or gone. */
export default function Envelope({ stage }) {
  const ref = usePortraitCanvas(envelope, stage);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />;
}
