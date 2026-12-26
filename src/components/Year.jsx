"use client";

import { windAt } from "./grains/shapes";
import { clamp } from "./portrait/drawing";
import { usePortraitCanvas } from "./portrait/usePortraitCanvas";

const REACH = 3.2; // How many days away the pointer is still felt.
const strength = [0.07, 0.28, 0.48, 0.72, 1]; // How solid a day's square is, by level.

function draw(ctx, { w, ink, seconds, calm, live, state }) {
  const { levels, picked } = live;
  const cell = w / Math.ceil(levels.length / 7);
  const side = cell - 2 * clamp(cell * 0.11, 0.5, 2);
  state.swell ??= levels.map(() => 0);
  if (!calm) state.time = (state.time ?? 0) + seconds;
  const time = state.time ?? 0;
  const settle = calm ? 1 : 1 - Math.exp(-seconds * 10);

  ctx.fillStyle = ink;
  levels.forEach((level, day) => {
    const week = Math.floor(day / 7);
    const weekday = day % 7;
    // Filled in week by week the first time it is seen.
    const shown = calm ? 1 : clamp((time - week * 0.014) / 0.5, 0, 1);
    if (!shown) return;
    const distance = picked === null ? REACH : Math.hypot(week - Math.floor(picked / 7), weekday - (picked % 7));
    state.swell[day] += (clamp(1 - distance / REACH, 0, 1) - state.swell[day]) * settle;
    // The hero's breath of wind crosses at a slant: squares lift, grow and light up as it passes.
    const wind = windAt(time, (week + weekday * 0.8) / (levels.length / 7));
    const size = side * (1 + state.swell[day] * 0.55 + wind * (level ? 0.22 : 0.08));
    ctx.globalAlpha = Math.min(1, strength[level] + wind * (level ? 0.25 : 0.06)) * shown;
    ctx.beginPath();
    // One empty row above the days leaves room for the squares that lift.
    ctx.roundRect((week + 0.5) * cell - size / 2, (weekday + 1.5) * cell - size / 2 - wind * cell * 0.22, size, size, size * 0.28);
    ctx.fill();
  });
  return !calm;
}

const year = { draw, portrait: false };

/** The days of a year as squares, a column for each week. `picked` is the day under the pointer, or null. */
export default function Year({ levels, picked }) {
  const ref = usePortraitCanvas(year, { levels, picked });
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />;
}
