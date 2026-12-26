import { PORTRAIT_RATIO } from "./portraitSource";

export const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
export const mix = (a, b, t) => a + (b - a) * t;

/**
 * How much ink a patch needs, 0–1. On a dark page the light parts of the face are drawn and on a light page the
 * dark parts are, so the portrait always reads as a positive.
 */
export const inkFor = (l, dark) => (dark ? 0.07 + 0.93 * l : 0.05 + 0.95 * (1 - l) ** 1.15);

/** Repeatable noise, 0–1, so a redraw never reshuffles the dots. */
export function noise(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

/** Average of a patch given in canvas pixels. */
export function patch(src, box, x, y, width, height, withColour) {
  return src.at((x - box.x) / box.w, (y - box.y) / box.h, (x + width - box.x) / box.w, (y + height - box.y) / box.h, withColour);
}

/** Portrait box standing on the bottom edge: `centre` and `height` are fractions of the canvas. */
export const standing = (centre, height = 1) => (w, h) => {
  const boxHeight = h * height;
  const boxWidth = boxHeight * PORTRAIT_RATIO;
  return { x: w * centre - boxWidth / 2, y: h - boxHeight, w: boxWidth, h: boxHeight };
};
