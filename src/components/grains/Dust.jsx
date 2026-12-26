"use client";

import { clamp, mix, noise } from "../portrait/drawing";
import { usePortraitCanvas } from "../portrait/usePortraitCanvas";

function draw(ctx, { w, h, ink, seconds, calm, state }) {
  state.grains ??= Array.from({ length: 140 }, (_, i) => ({
    x: noise(i, 1),
    y: noise(i, 2),
    near: noise(i, 3),
    phase: noise(i, 4) * 6.3,
  }));
  if (!calm) state.time = (state.time ?? 0) + seconds;
  const time = state.time ?? 0;
  // Near grains pass by faster than far ones while the page scrolls.
  const scrolled = window.scrollY - (state.scroll ?? window.scrollY);
  state.scroll = window.scrollY;

  ctx.fillStyle = ink;
  ctx.globalAlpha = 0.34;
  const count = clamp(Math.round((w * h) / 10000), 45, 140);
  for (const grain of state.grains.slice(0, count)) {
    if (!calm) grain.x = (grain.x + (mix(5, 20, grain.near) * seconds) / w) % 1.04;
    grain.y = (((grain.y - (scrolled * mix(0.05, 0.35, grain.near)) / h) % 1) + 1) % 1;
    const size = mix(0.9, 2.1, grain.near);
    ctx.fillRect(grain.x * w - 8, grain.y * h + Math.sin(time * 0.6 + grain.phase) * 9, size, size);
  }
  return !calm;
}

const dust = { draw, portrait: false, sharp: 1.5, fps: 30 };

/** Loose grains from the portrait, adrift behind every page. */
export default function Dust() {
  const ref = usePortraitCanvas(dust);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 size-full" />;
}
