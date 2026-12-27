"use client";

import { useState } from "react";
import Link from "next/link";
import BrandIcon from "@/components/BrandIcon";
import { useLanguage } from "@/components/Language";
import { clamp, mix, noise } from "@/components/portrait/drawing";
import { usePortraitCanvas } from "@/components/portrait/usePortraitCanvas";
import { stackCounts } from "@/data/projects";
import { fill } from "@/text/helpers";
import { words } from "./words";

const GAP = 15;
const SPEED = 210; // How fast a ring widens, in pixels a second.
const LIFE = 3.2;

function sow(w, h) {
  const grains = [];
  for (let row = 0; row * GAP < h; row++) {
    for (let column = 0; column * GAP < w; column++) {
      const x = (column + 0.5 + (noise(column, row) - 0.5) * 0.35) * GAP;
      const y = (row + 0.5 + (noise(row, column + 3) - 0.5) * 0.35) * GAP;
      // The field thins out towards its edges, and under the words so they stay easy to read.
      const edge = clamp(Math.min(x / (w * 0.14), (w - x) / (w * 0.14), y / (h * 0.22), (h - y) / (h * 0.22)), 0, 1);
      const middle = Math.hypot((x - w / 2) / Math.min(w * 0.62, 440), (y - h / 2) / (h * 0.36));
      const strength = edge * clamp((middle - 0.62) / 0.5, 0.1, 1);
      if (strength > 0.02) grains.push({ x, y, strength, size: mix(1.1, 1.9, noise(column + 5, row)) });
    }
  }
  return grains;
}

function draw(ctx, { w, h, ink, seconds, calm, live: tap, state }) {
  if (state.w !== w || state.h !== h) Object.assign(state, { w, h, grains: sow(w, h) });
  state.time = (state.time ?? 0) + seconds;
  const { time } = state;
  state.rings ??= [];
  if (tap && tap !== state.tap) state.rings.push({ x: tap.x, y: tap.y, born: time, force: 1 });
  state.tap = tap;
  // Left alone, a drop falls every two seconds or so, away from the words.
  if (!calm && time > (state.next ?? 0.3)) {
    const n = (state.drops = (state.drops ?? 0) + 1);
    state.rings.push({ x: w * (n % 2 ? mix(0.08, 0.26, noise(n, 1)) : mix(0.74, 0.92, noise(n, 1))), y: h * mix(0.2, 0.8, noise(n, 2)), born: time, force: 0.6 });
    state.next = time + mix(1.6, 2.8, noise(n, 3));
  }
  state.rings = state.rings.filter(({ born }) => time - born < LIFE).slice(-8);
  const rings = calm ? [] : state.rings.map(({ x, y, born, force }) => ({ x, y, reach: (time - born) * SPEED, force: force * (1 - (time - born) / LIFE) ** 1.4 }));

  ctx.fillStyle = ink;
  for (const { x, y, strength, size } of state.grains) {
    let toX = x;
    let toY = y;
    let lift = 0;
    for (const ring of rings) {
      const dx = x - ring.x;
      const dy = y - ring.y;
      const distance = Math.hypot(dx, dy) || 1;
      const off = (distance - ring.reach) / 24;
      if (off > 2.5 || off < -2.5) continue;
      const wave = Math.exp(-off * off) * ring.force;
      toX += (dx / distance) * wave * 10;
      toY += (dy / distance) * wave * 10;
      lift += wave;
    }
    const grown = size * (1 + lift * 1.3);
    ctx.globalAlpha = clamp(strength * (0.5 + lift), 0, 1);
    ctx.fillRect(toX - grown / 2, toY - grown / 2, grown, grown);
  }
  ctx.globalAlpha = 1;
  return !calm;
}

const field = { draw, portrait: false, fps: 45 };

/** A still field of grains that ripples wherever it is touched, around the sentence that promises just that. */
export default function Ripples() {
  const { lang, to } = useLanguage();
  const { title, text, hint, more } = words[lang].ripples;
  const [tap, setTap] = useState(null);
  const ref = usePortraitCanvas(field, tap);
  const main = stackCounts.slice(0, 6);

  function touch(event) {
    const box = ref.current.getBoundingClientRect();
    setTap({ x: event.clientX - box.left, y: event.clientY - box.top });
  }

  return (
    <section suppressHydrationWarning className="overflow-x-clip text-center">
      <div onPointerDown={touch} className="relative mx-auto grid min-h-[34rem] max-w-[84rem] touch-manipulation place-items-center">
        <canvas ref={ref} aria-hidden="true" className="absolute inset-0 size-full" />
        <div className="wrap relative">
          <h3 className="title mx-auto max-w-[17em]">{title}</h3>
          <p className="mx-auto mt-4 max-w-[31rem] leading-relaxed text-pretty text-muted">{text}</p>
          <p className="mt-6 text-sm text-muted motion-reduce:hidden">{hint}</p>
        </div>
      </div>
      <ul className="wrap flex flex-wrap justify-center gap-x-6 gap-y-1 text-[0.9375rem] text-muted">
        {main.map(({ name }) => (
          <li key={name}>
            <Link href={to(`/projects?stack=${encodeURIComponent(name)}`)} className="flex items-center gap-2 py-1.5 transition-colors hover:text-text">
              <BrandIcon name={name} className="size-4" />
              {name}
            </Link>
          </li>
        ))}
        <li>
          <Link href={to("/projects")} className="link block py-1.5 hover:text-text">
            {fill(more, { count: stackCounts.length - main.length })}
          </Link>
        </li>
      </ul>
    </section>
  );
}
