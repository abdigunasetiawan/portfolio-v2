"use client";

import { clamp, mix, noise } from "@/components/portrait/drawing";
import { usePortraitCanvas } from "@/components/portrait/usePortraitCanvas";

const ROOM = 48; // How far the canvas reaches past the box.
const ROUND = 24;

/** The point `s` pixels along the edge of the box, clockwise from its top left, and the way out from there. */
function edgeAt(s, w, h) {
  const across = w - ROUND * 2;
  const down = h - ROUND * 2;
  const arc = (Math.PI / 2) * ROUND;
  const sides = [
    [across, ROUND, 0, 1, 0, w - ROUND, ROUND],
    [down, w, ROUND, 0, 1, w - ROUND, h - ROUND],
    [across, w - ROUND, h, -1, 0, ROUND, h - ROUND],
    [down, 0, h - ROUND, 0, -1, ROUND, ROUND],
  ];
  for (const [length, x, y, dx, dy, cx, cy] of sides) {
    if (s < length) return [x + dx * s, y + dy * s, dy, -dx];
    s -= length;
    if (s < arc) {
      const angle = Math.atan2(-dx, dy) + s / ROUND;
      return [cx + Math.cos(angle) * ROUND, cy + Math.sin(angle) * ROUND, Math.cos(angle), Math.sin(angle)];
    }
    s -= arc;
  }
  return [ROUND, 0, 0, -1];
}

function draw(ctx, { w, h, ink, pointer, seconds, calm, live: { letters, focused, busy }, state }) {
  const wide = w - ROOM * 2;
  const high = h - ROOM * 2;
  const around = 2 * (wide + high) - 8 * ROUND + 2 * Math.PI * ROUND;
  state.grains ??= Array.from({ length: 1900 }, (_, i) => ({
    along: noise(i, 1),
    // Most keep to the line, a few stray outwards.
    off: noise(i, 2) ** 4 * 26 + (noise(i, 3) - 0.5) * 2.5,
    pace: mix(5, 24, noise(i, 4)),
    size: mix(0.9, 1.9, noise(i, 5)),
    give: noise(i, 6),
  }));
  // Every letter typed shakes the edge a little.
  if (state.letters !== undefined && state.letters !== letters) state.shake = Math.min(1, (state.shake ?? 0) + 0.4);
  state.letters = letters;
  state.shake = (state.shake ?? 0) * Math.exp(-seconds * 4);
  const near = calm ? 1 : 1 - Math.exp(-seconds * 5);
  state.tight = mix(state.tight ?? 1, focused ? 0.3 : 1, near);
  state.rush = mix(state.rush ?? 1, busy ? 14 : 1, near);
  if (!calm) {
    state.run = (state.run ?? 0) + seconds * state.rush;
    state.time = (state.time ?? 0) + seconds;
  }
  const run = state.run ?? 0;
  const gust = ((state.time ?? 0) * 0.11) % 1;

  ctx.fillStyle = ink;
  const count = Math.min(state.grains.length, Math.round(around * 1.05));
  for (let i = 0; i < count; i++) {
    const { along, off, pace, size, give } = state.grains[i];
    const at = (along + (run * pace) / around) % 1;
    const [x, y, outX, outY] = edgeAt(at * around, wide, high);
    // A breath of wind that travels around the box.
    const apart = Math.abs(at - gust);
    const wind = calm ? 0 : Math.exp(-((Math.min(apart, 1 - apart) / 0.045) ** 2));
    const swell = pointer ? Math.exp(-(((x + ROOM - pointer.x) ** 2 + (y + ROOM - pointer.y) ** 2) / 3600)) : 0;
    const out = off * state.tight + (wind * 15 + state.shake * 12 + swell * 14) * give ** 1.5;
    const grown = size * clamp(1 - out / 46, 0.35, 1);
    ctx.fillRect(ROOM + x + outX * out - grown / 2, ROOM + y + outY * out - grown / 2, grown, grown);
  }
  return !calm;
}

const outline = { draw, portrait: false, pointer: true, fps: 45 };

/** The edge of a box, drawn by grains that keep walking around it. */
export default function Outline({ live }) {
  const ref = usePortraitCanvas(outline, live);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute -top-12 -left-12 h-[calc(100%+6rem)] w-[calc(100%+6rem)]" />;
}
