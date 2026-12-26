"use client";

import { useMemo } from "react";
import { windAt } from "@/components/grains/shapes";
import { clamp, mix, noise } from "@/components/portrait/drawing";
import { usePortraitCanvas } from "@/components/portrait/usePortraitCanvas";

function draw(ctx, { w, h, ink, seconds, calm, live: { from, to }, state }) {
  const start = from * w;
  const length = (to - from) * w;
  if (state.length !== length) {
    state.length = length;
    state.grains = Array.from({ length: Math.round(clamp(length * 1.7, 90, 1300)) }, (_, i) => ({
      along: noise(i, 1),
      // Three rolls added up: most grains keep to the middle of the stream.
      off: (noise(i, 2) + noise(i, 3) + noise(i, 4)) / 1.5 - 1,
      pace: mix(5, 15, noise(i, 5)),
      size: mix(0.9, 2.1, noise(i, 6)),
    }));
  }
  if (!calm) state.time = (state.time ?? 0) + seconds;
  const time = state.time ?? 0;
  const middle = h / 2;

  ctx.fillStyle = ink;
  // The rest of the time, as a thin dotted line.
  ctx.globalAlpha = 0.22;
  for (let x = 0; x < w; x += 7) if (x < start || x > start + length) ctx.fillRect(x, middle, 1, 1);

  ctx.globalAlpha = 1;
  // Soft ends, because the dates are only known roughly.
  const soft = Math.min(0.4, 56 / length);
  for (const { along, off, pace, size } of state.grains) {
    const at = (along + (time * pace) / length) % 1;
    const solid = clamp(Math.min(at, 1 - at) / soft, 0, 1);
    const x = start + at * length;
    const wind = windAt(time, x / w);
    const y = middle + off * h * 0.3 * mix(0.35, 1, solid) + Math.sin(x * 0.022 + time * 0.8) * 4 - wind * 9 * (1 - Math.abs(off));
    const grown = size * solid * (1 + wind * 0.5);
    ctx.fillRect(x, y, grown, grown);
  }
  return !calm;
}

const stream = { draw, portrait: false, fps: 40 };

/** A stream of grains between two points of its width, `from` and `to` (0–1). */
export default function Stream({ from, to, className = "" }) {
  const live = useMemo(() => ({ from, to }), [from, to]);
  const ref = usePortraitCanvas(stream, live);
  return <canvas ref={ref} aria-hidden="true" className={`block ${className}`} />;
}
