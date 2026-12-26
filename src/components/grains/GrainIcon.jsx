"use client";

import { lines } from "../Icon";
import { clamp, mix, noise } from "../portrait/drawing";
import { usePortraitCanvas } from "../portrait/usePortraitCanvas";
import { fade, placesIn, placesOn, windAt } from "./shapes";
import { logos } from "@/data/logos";

function draw(ctx, { w, h, ink, pointer, seconds, calm, live: name, state }) {
  const side = Math.min(w, h) * 0.8;
  const key = `${name}|${Math.round(side)}`;
  if (state.key !== key) {
    const count = Math.round(clamp(side * side * 0.075, 700, 2200));
    const places = logos[name] ? placesIn(logos[name], count) : placesOn(lines[name] ?? lines.code, count);
    const known = state.grains ?? [];
    state.grains = places.map(([x, y], i) => ({
      x: known[i]?.x ?? w / 2 + (noise(i, 7) - 0.2) * w,
      y: known[i]?.y ?? h / 2 + (noise(i, 8) - 0.5) * h,
      homeX: w / 2 + (x - 0.5) * side,
      homeY: h / 2 + (y - 0.5) * side,
      size: mix(1, 1.9, noise(i, 9)),
      give: mix(0.3, 1, noise(i, 10)),
      turn: noise(i, 11) * 6.3,
      loose: noise(i, 12) < 0.1,
      phase: noise(i, 13),
    }));
    // The old picture flies apart, and the same grains close up as the new one.
    state.burst = state.key ? 1 : 0;
    state.key = key;
  }
  const travelled = pointer && state.from ? Math.hypot(pointer.x - state.from.x, pointer.y - state.from.y) : 0;
  state.from = pointer;
  state.stir = clamp((state.stir ?? 0) * Math.exp(-seconds * 3.5) + travelled / 90, 0, 1);
  state.burst *= Math.exp(-seconds * 3.2);
  if (!calm) state.time = (state.time ?? 0) + seconds;
  const time = state.time ?? 0;

  ctx.fillStyle = ink;
  for (const grain of state.grains) {
    const { homeX, homeY, give, turn } = grain;
    const wind = windAt(time, homeX / w) * 14 * give;
    let toX = homeX + Math.sin(time * 0.9 + homeY * 0.03) * 2.4 + wind;
    let toY = homeY + Math.cos(time * 0.7 + homeX * 0.03) * 2.4 - wind * 0.4;
    let size = grain.size;
    if (grain.loose && !calm) {
      const progress = (grain.phase + time * 0.12) % 1;
      if (progress < grain.progress) [grain.x, grain.y] = [homeX, homeY];
      grain.progress = progress;
      toX += progress * side * 0.75 * give;
      toY -= progress * side * 0.3 * give;
      size *= fade(progress);
    }
    toX += Math.cos(turn + time) * state.burst * side * 0.5 * give;
    toY += Math.sin(turn + time) * state.burst * side * 0.4 * give;
    if (pointer) {
      const dx = homeX - pointer.x;
      const dy = homeY - pointer.y;
      const distance = Math.hypot(dx, dy) || 1;
      const push = clamp(1 - distance / (side * 0.4), 0, 1) * side * 0.3 * give * state.stir;
      toX += ((dx - dy * 0.6) / distance) * push;
      toY += ((dy + dx * 0.6) / distance) * push;
    }
    const settle = calm ? 1 : 1 - Math.exp(-seconds * mix(3.5, 8, give));
    grain.x += (toX - grain.x) * settle;
    grain.y += (toY - grain.y) * settle;
    ctx.fillRect(grain.x, grain.y, size, size);
  }
  return !calm;
}

const icon = { draw, portrait: false, pointer: true };

/** A line icon or a technology's logo made of grains. A new `name` scatters them and gathers them again as the new picture. */
export default function GrainIcon({ name, className = "" }) {
  const ref = usePortraitCanvas(icon, name);
  return <canvas ref={ref} aria-hidden="true" className={`block ${className}`} />;
}
