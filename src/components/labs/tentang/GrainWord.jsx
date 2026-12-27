"use client";

import { clamp, mix, noise } from "@/components/portrait/drawing";
import { usePortraitCanvas } from "@/components/portrait/usePortraitCanvas";
import { fade, windAt } from "@/components/grains/shapes";

/** `count` places on a word written across the canvas, in the page's own typeface. */
function placesOnWord(word, w, h, family) {
  const sheet = Object.assign(document.createElement("canvas"), { width: Math.round(w), height: Math.round(h) });
  const ctx = sheet.getContext("2d", { willReadFrequently: true });
  const fontAt = (size) => `600 ${size}px ${family}`;
  ctx.font = fontAt(100);
  const size = Math.min(84, (w * 0.92 * 100) / ctx.measureText(word).width);
  ctx.font = fontAt(size);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(word, w / 2, h / 2);
  const { data, width } = ctx.getImageData(0, 0, sheet.width, sheet.height);
  const inside = [];
  for (let i = 3; i < data.length; i += 4) if (data[i] > 128) inside.push([((i - 3) / 4) % width, Math.floor((i - 3) / 4 / width)]);
  return { inside, size };
}

function draw(ctx, { canvas, w, h, ink, pointer, seconds, calm, live: word, state }) {
  const key = `${word}|${w}|${h}`;
  if (state.key !== key) {
    const { inside, size } = placesOnWord(word, w, h, getComputedStyle(canvas).fontFamily);
    const known = state.grains ?? [];
    const small = clamp(size / 84, 0.55, 1);
    const count = Math.round(clamp(inside.length * 0.62, 1800, 6500));
    state.grains = Array.from({ length: count }, (_, i) => {
      const [x, y] = inside[Math.floor(noise(i, 1) * inside.length)];
      return {
        homeX: x + noise(i, 2),
        homeY: y + noise(i, 3),
        x: known[i]?.x ?? w * noise(i, 4),
        y: known[i]?.y ?? h * noise(i, 5),
        size: mix(1, 1.75, noise(i, 6)) * mix(0.75, 1, small),
        give: mix(0.3, 1, noise(i, 7)),
        turn: noise(i, 8) * 6.3,
        loose: noise(i, 9) < 0.05,
        phase: noise(i, 10),
      };
    });
    state.burst = state.key ? 1 : 0;
    state.key = key;
  }
  const travelled = pointer && state.from ? Math.hypot(pointer.x - state.from.x, pointer.y - state.from.y) : 0;
  state.from = pointer;
  state.stir = clamp((state.stir ?? 0) * Math.exp(-seconds * 3.5) + travelled / 90, 0, 1);
  state.burst *= Math.exp(-seconds * 4);
  if (!calm) state.time = (state.time ?? 0) + seconds;
  const time = state.time ?? 0;

  ctx.fillStyle = ink;
  for (const grain of state.grains) {
    const { homeX, homeY, give, turn } = grain;
    const wind = windAt(time, homeX / w) * 9 * give;
    let toX = homeX + Math.sin(time * 0.9 + homeY * 0.03) * 0.9 + wind;
    let toY = homeY + Math.cos(time * 0.7 + homeX * 0.03) * 0.9 - wind * 0.5;
    let { size } = grain;
    if (grain.loose && !calm) {
      const progress = (grain.phase + time * 0.12) % 1;
      if (progress < grain.progress) [grain.x, grain.y] = [homeX, homeY];
      grain.progress = progress;
      toX += progress * 90 * give;
      toY -= progress * 45 * give;
      size *= fade(progress);
    }
    toX += Math.cos(turn + time) * state.burst * 70 * give;
    toY += Math.sin(turn + time) * state.burst * 50 * give;
    if (pointer) {
      const dx = homeX - pointer.x;
      const dy = homeY - pointer.y;
      const distance = Math.hypot(dx, dy) || 1;
      const push = clamp(1 - distance / 80, 0, 1) * 55 * give * state.stir;
      toX += ((dx - dy * 0.6) / distance) * push;
      toY += ((dy + dx * 0.6) / distance) * push;
    }
    const settle = calm ? 1 : 1 - Math.exp(-seconds * mix(4.5, 9, give));
    grain.x += (toX - grain.x) * settle;
    grain.y += (toY - grain.y) * settle;
    ctx.fillRect(grain.x, grain.y, size, size);
  }
  return !calm;
}

const writing = { draw, load: () => document.fonts.ready, portrait: false, pointer: true, fps: 45 };

/** A word written in grains. A new one scatters them, and they gather again as the new word. */
export default function GrainWord({ word, className = "" }) {
  const ref = usePortraitCanvas(writing, word);
  return <canvas ref={ref} aria-hidden="true" className={`block ${className}`} />;
}
