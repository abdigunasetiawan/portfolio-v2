"use client";

import { clamp, mix, noise } from "../portrait/drawing";
import { usePortraitCanvas } from "../portrait/usePortraitCanvas";

const RING = 25; // Radius of the circle around a stop.
const spread = (i) => (noise(i, 2) + noise(i, 3) + noise(i, 4)) / 1.5 - 1;

function draw(ctx, { canvas, w, h, ink, seconds, calm, state }) {
  if (state.w !== w || state.h !== h) {
    const knots = [...canvas.parentElement.querySelectorAll("[data-knot]")].map((knot) => ({
      x: knot.offsetLeft + knot.offsetWidth / 2,
      y: knot.offsetTop + knot.offsetHeight / 2,
    }));
    const grains = Array.from({ length: Math.round(clamp(h * 1.3, 400, 1300)) }, (_, i) => ({
      along: noise(i, 1),
      off: spread(i),
      side: noise(i, 5) < 0.5 ? -1 : 1,
      pace: mix(12, 34, noise(i, 6)),
      size: mix(0.9, 2, noise(i, 7)),
    }));
    Object.assign(state, { w, h, knots, grains });
  }
  const { knots, grains } = state;
  if (!knots.length) return false;
  if (!calm) state.time = (state.time ?? 0) + seconds;
  const time = state.time ?? 0;
  const { x: middle } = knots[0];
  const last = knots.at(-1).y + RING;
  // A gust that runs down the thread every eight seconds or so.
  const gust = calm ? -200 : ((time * 0.125) % 1) * (h + 400) - 200;
  const gustAt = (y) => Math.exp(-(((y - gust) / 60) ** 2));

  ctx.fillStyle = ink;
  for (const { along, off, side, pace, size } of grains) {
    const y = ((along + (time * pace) / h) % 1) * h;
    const knot = knots.find((stop) => Math.abs(stop.y - y) < RING);
    // Past the last stop the thread comes undone.
    const undone = clamp((y - last) / (h - last), 0, 1);
    const wind = gustAt(y);
    let x = middle + off * (6 + undone * 70 + wind * 10) + Math.sin(y * 0.014 + time * 0.6) * 3 * (1 + undone * 3);
    if (knot) x = middle + side * Math.sqrt(RING ** 2 - (y - knot.y) ** 2) + off * 4;
    const grown = size * Math.min(1, y / 50) * (1 - undone) * (1 + wind * 0.5);
    ctx.fillRect(x, y, grown, grown);
  }
  knots.forEach((knot, k) => {
    const wind = gustAt(knot.y);
    for (let i = 0; i < 120; i++) {
      const angle = noise(i, k + 10) * Math.PI * 2 + time * mix(0.25, 0.6, noise(i, k + 20)) * (k % 2 ? -1 : 1);
      const reach = RING + spread(i + k * 200) * (3 + wind * 9);
      const size = mix(0.9, 1.9, noise(i, k + 30)) * (1 + wind * 0.4);
      ctx.fillRect(knot.x + Math.cos(angle) * reach, knot.y + Math.sin(angle) * reach, size, size);
    }
  });
  return !calm;
}

const falling = { draw, portrait: false, fps: 40 };

/** Grains falling past every `[data-knot]` beside it, parting around each one. */
export default function Falling() {
  const ref = usePortraitCanvas(falling);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 size-full" />;
}
