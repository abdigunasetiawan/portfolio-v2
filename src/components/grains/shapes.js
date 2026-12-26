import { noise } from "../portrait/drawing";

const SIDE = 192;

/** Every pixel a path covers, as fractions of the grid it was drawn on. */
function covered(paint, grid = 16) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIDE;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.scale(SIDE / grid, SIDE / grid);
  ctx.lineWidth = 1.15;
  ctx.lineCap = ctx.lineJoin = "round";
  paint(ctx);
  const { data } = ctx.getImageData(0, 0, SIDE, SIDE);
  const points = [];
  for (let i = 3; i < data.length; i += 4) {
    if (data[i] > 128) points.push([(((i - 3) / 4) % SIDE) / SIDE, Math.floor((i - 3) / 4 / SIDE) / SIDE]);
  }
  return points;
}

/** `count` places on a line drawing: most on its lines, the rest sprinkled thinly inside. The same every time. */
export function placesOn(path, count, inside = 0.16) {
  const shape = new Path2D(path);
  const line = covered((ctx) => ctx.stroke(shape));
  const fill = covered((ctx) => ctx.fill(shape));
  return Array.from({ length: count }, (_, i) => {
    const from = fill.length && noise(i, 5) < inside ? fill : line;
    const [x, y] = from[Math.floor(noise(i, 1) * from.length)];
    return [x + (noise(i, 2) - 0.5) / SIDE, y + (noise(i, 3) - 0.5) / SIDE];
  });
}

/** `count` places on a solid logo, on the 24 × 24 grid the logos use. Most trace its edges, so letters cut out of it stay readable. */
export function placesIn(path, count) {
  const shape = new Path2D(path);
  const fill = covered((ctx) => ctx.fill(shape), 24);
  const edge = covered((ctx) => {
    ctx.lineWidth = 0.55;
    ctx.clip(shape);
    ctx.stroke(shape);
  }, 24);
  return Array.from({ length: count }, (_, i) => {
    const from = noise(i, 5) < 0.3 ? fill : edge;
    return from[Math.floor(noise(i, 1) * from.length)];
  });
}

/** 0 at both ends of a path and 1 in between, so grains fade in and out instead of popping. */
export const fade = (progress) => Math.max(0, Math.min(1, progress / 0.15, (1 - progress) / 0.4));

/** The hero's breath of wind: every ten seconds or so it crosses from left (0) to right (1). */
export function windAt(time, across) {
  const front = ((time * 0.17) % 1.8) - 0.4;
  return time ? Math.exp(-(((across - front) / 0.13) ** 2)) : 0;
}
