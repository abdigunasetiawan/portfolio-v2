"use client";

import { useMemo } from "react";
import { clamp, mix, noise } from "../portrait/drawing";
import { usePortraitCanvas } from "../portrait/usePortraitCanvas";
import { fade } from "./shapes";

/** Colours picked from the chosen screenshot, or null until it has loaded. Too close to the page and they are lifted. */
function coloursOf(image, grains, dark) {
  if (!image?.complete || !image.naturalWidth) return null;
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 36;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(image, 0, 0, 64, 36);
  const { data } = ctx.getImageData(0, 0, 64, 36);
  return grains.map((grain, i) => {
    const at = (Math.floor(grain.along * 35) * 64 + Math.floor(mix(24, 63, noise(i, 8)))) * 4;
    const rgb = [data[at], data[at + 1], data[at + 2]];
    const light = (rgb[0] + rgb[1] + rgb[2]) / 765;
    const lift = dark ? clamp(0.55 - light, 0, 0.55) : clamp(light - 0.55, 0, 0.45);
    return rgb.map((value) => mix(value, dark ? 255 : 0, lift));
  });
}

function draw(ctx, { canvas, seconds, calm, dark, live, state }) {
  const { active, on } = live;
  state.grains ??= Array.from({ length: 420 }, (_, i) => ({
    along: noise(i, 1),
    top: noise(i, 2) < 0.24,
    travel: mix(26, 210, noise(i, 3) ** 1.7),
    climb: mix(-14, 74, noise(i, 4)),
    phase: noise(i, 5),
    pace: mix(0.07, 0.15, noise(i, 6)),
    size: mix(1, 2.4, noise(i, 7)),
    colour: dark ? [230, 230, 230] : [30, 30, 30],
  }));
  if (calm) return false;
  state.strength = clamp((state.strength ?? 0) + (on ? seconds : -seconds) * 1.6, 0, 1);
  if (!state.strength && !on) return false;
  const beside = canvas.parentElement;
  const card = beside.querySelector('[data-active="true"] [data-shot]') ?? beside.querySelector("[data-shot]");
  if (!card) return true;
  state.time = (state.time ?? 0) + seconds;
  const key = `${active}|${dark}`;
  if (state.key !== key) {
    const colours = coloursOf(card.querySelector("img"), state.grains, dark);
    if (colours) Object.assign(state, { colours, key });
  }

  // Follows the card a moment late, so the grains swing over when another one steps forward.
  const from = canvas.getBoundingClientRect();
  const box = card.getBoundingClientRect();
  const goal = { right: box.right - from.left, left: box.left - from.left, top: box.top - from.top, height: box.height };
  const settle = 1 - Math.exp(-seconds * 5);
  state.card ??= goal;
  for (const side in goal) state.card[side] += (goal[side] - state.card[side]) * settle;
  const { right, left, top, height } = state.card;

  state.grains.forEach((grain, i) => {
    const goalColour = state.colours?.[i];
    if (goalColour) grain.colour = grain.colour.map((value, c) => value + (goalColour[c] - value) * settle);
    const progress = (grain.phase + state.time * grain.pace) % 1;
    const startX = grain.top ? mix(left + (right - left) * 0.45, right - 12, grain.along) : right - 3;
    const startY = grain.top ? top + 2 : mix(top + 10, top + height - 10, grain.along);
    const size = grain.size * fade(progress) * state.strength;
    const [r, g, b] = grain.colour;
    ctx.fillStyle = `rgb(${r | 0} ${g | 0} ${b | 0})`;
    ctx.fillRect(
      startX + progress * grain.travel * (grain.top ? 0.6 : 1),
      startY - progress * grain.climb * (grain.top ? 0.8 : 1) - (grain.top ? progress * 24 : 0) + Math.sin(state.time + grain.phase * 9) * 5 * progress,
      size,
      size,
    );
  });
  return true;
}

const crumbs = { draw, portrait: false };

/**
 * A picture that comes loose at its edge, in its own colours. It looks beside itself for `[data-shot]`, and follows the
 * one inside `[data-active="true"]` when there are several. `active` names the picture; without `on` it dies down.
 */
export default function Crumbs({ active, on = true, className = "inset-0 size-full" }) {
  const live = useMemo(() => ({ active, on }), [active, on]);
  const ref = usePortraitCanvas(crumbs, live);
  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute z-10 ${className}`} />;
}
