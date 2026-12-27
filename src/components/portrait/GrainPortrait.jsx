"use client";

import { clamp, inkFor, mix, noise, patch, standing } from "./drawing";
import { PORTRAIT_RATIO } from "./portraitSource";
import { usePortraitCanvas } from "./usePortraitCanvas";

/** Photo colour, a little richer, and kept readable against the page. */
function tint([r, g, b], dark) {
  const grey = (r + g + b) / 3;
  return [r, g, b].map((v) => {
    const rich = grey + (v - grey) * 1.45;
    return clamp(dark ? mix(rich, 255, 0.24) : rich * 0.88, 0, 255);
  });
}

const smooth = (t) => t * t * (3 - 2 * t);

/** How whole the portrait still is at a point, 1 to 0. It ends in a ragged curve under the chest, never a straight cut. */
function wholeness(across, down) {
  const edge = 0.99 - 0.6 * (across - 0.42) ** 2 + Math.sin(across * 11) * 0.025;
  return 1 - smooth(clamp((down - edge + 0.24) / 0.24, 0, 1));
}

const brightness = ([r, g, b]) => (r * 0.3 + g * 0.59 + b * 0.11) / 255;

/** How surely a patch is hair, 0 to 1: the dark part of the photo above the brows and down the far temple. */
function hairiness(rgb, across, down) {
  if (down > 0.236 && (across < 0.593 || down > 0.316)) return 0;
  const light = brightness(rgb);
  return 1 - smooth(clamp((light - 0.2) / 0.12, 0, 1));
}

/** Ink for hair on a dark page: a lit rim around a dark inside. Sown evenly, black hair looked like a flat cap. */
function hairInk(src, box, x, y, rgb, across) {
  const reach = box.w * 0.04;
  const rim = smooth(clamp((1 - patch(src, box, x - reach, y - reach, reach * 2, reach * 2).a) / 0.5, 0, 1));
  // The light comes from the left, as it does on the face.
  const lit = clamp(1.75 - across * 2.27, 0.3, 1);
  const shine = clamp((brightness(rgb) - 0.062) / 0.14, 0, 1);
  return 0.1 + 0.52 * rim * lit + 0.22 * shine;
}

function sow({ w, box, src, dark }) {
  const grains = [];
  const cell = Math.max(1.5, box.w / 300);
  for (let y = box.y; y < box.y + box.h; y += cell) {
    for (let x = box.x; x < box.x + box.w; x += cell) {
      const { a, l, rgb } = patch(src, box, x, y, cell, cell, true);
      if (a < 0.5) continue;
      const across = (x - box.x) / box.w;
      const down = (y - box.y) / box.h;
      // The dark shirt would all but vanish on a dark page and leave the head hanging, so it gets extra grains.
      const body = dark ? 0.2 * smooth(clamp((down - 0.7) / 0.12, 0, 1)) : 0;
      const hair = dark ? hairiness(rgb, across, down) : 0;
      const ink = hair ? mix(inkFor(l, dark), hairInk(src, box, x, y, rgb, across), hair) : inkFor(l, dark);
      if (noise(x, y) > ink ** 1.15 + body) continue;
      const whole = wholeness(across, down);
      if (noise(x + 9, y + 4) > whole) continue;
      // From mid-face to the far shoulder grains come loose and trail off to the right; along the bottom they fall.
      const drift = clamp((across - 0.52 + (noise(y, x) - 0.5) * 0.3) / 0.48, 0, 1) ** 2.2;
      const fall = (1 - whole) * noise(x + 6, y + 2) ** 2;
      const travelX = drift * (w - box.x) * 0.75 + fall * box.w * 0.16;
      const travelY = fall * box.h * 0.3 - drift * noise(x + 5, y) * box.h * 0.3;
      grains.push({
        rootX: x + noise(x + 1, y) * cell,
        rootY: y + noise(x, y + 1) * cell,
        travelX,
        travelY,
        // 0 stays part of the portrait, 1 leaves it, and then fades in and out along the way.
        loose: clamp((Math.abs(travelX) + Math.abs(travelY) - 4) / 24, 0, 1),
        phase: noise(x, y + 3),
        pace: mix(0.05, 0.11, noise(x + 3, y + 8)),
        across,
        // Movement keeps its proportion to the portrait, so a small face stays as readable as a large one.
        reach: box.w / 490,
        size: mix(0.6, 1.1, noise(x + 2, y)) * cell * (1 - drift * 0.3),
        give: mix(0.2, 1, noise(y + 4, x)),
        colour: tint(rgb, dark),
        progress: 0,
        wait: 0,
        warmth: 0,
      });
    }
  }
  return grains;
}

/** Where a grain wants to be when nothing disturbs it. Time 0 is the still picture. */
function rest(grain, time) {
  const progress = (grain.phase + time * grain.pace) % 1;
  // A slow sway shared by neighbours, so the portrait breathes instead of flickering.
  const sway = Math.min(1, time) * mix(1.1, 5, grain.loose) * grain.reach;
  // Every ten seconds or so a breath of wind crosses from left to right.
  const front = ((time * 0.17) % 1.8) - 0.4;
  const wind = time ? Math.exp(-(((grain.across - front) / 0.13) ** 2)) * 12 * grain.give * grain.reach : 0;
  return {
    progress,
    x: grain.rootX + grain.travelX * progress + Math.sin(time * 0.9 + grain.rootY * 0.021) * sway + wind,
    y: grain.rootY + grain.travelY * progress + Math.cos(time * 0.7 + grain.rootX * 0.024) * sway - wind * 0.4,
  };
}

/** Starts the grains where they rest or, the first time, off to the right in colour, ready to blow in. */
function settleIn(grains, { w, box }, time, arriving) {
  for (const grain of grains) {
    Object.assign(grain, rest(grain, time));
    if (!arriving) continue;
    const { rootX, rootY, across } = grain;
    grain.x += (0.25 + noise(rootX + 7, rootY)) * w * 0.55;
    grain.y += (noise(rootX, rootY + 7) - 0.6) * box.h * 0.5;
    grain.wait = across * 0.35 + noise(rootY, rootX + 2) * 0.35;
    grain.warmth = 1;
  }
}

/** Writes one soft-edged square straight into the pixels; far cheaper than thousands of fillRect calls. */
function stamp({ data, width, height }, x, y, size, r, g, b) {
  const right = x + size;
  const bottom = y + size;
  for (let py = Math.max(0, Math.floor(y)); py < bottom && py < height; py++) {
    const tall = Math.min(py + 1, bottom) - Math.max(py, y);
    for (let px = Math.max(0, Math.floor(x)); px < right && px < width; px++) {
      const cover = tall * (Math.min(px + 1, right) - Math.max(px, x));
      const i = (py * width + px) * 4;
      const under = (data[i + 3] / 255) * (1 - cover);
      const total = cover + under;
      if (total <= 0) continue;
      data[i] = (r * cover + data[i] * under) / total;
      data[i + 1] = (g * cover + data[i + 1] * under) / total;
      data[i + 2] = (b * cover + data[i + 2] * under) / total;
      data[i + 3] = total * 255;
    }
  }
}

function draw(ctx, env) {
  const { box, dark, ink, pointer, scale, state, seconds, calm, w, h } = env;
  const key = `${w}|${box.w}|${dark}`;
  if (state.key !== key) {
    // The grains blow in only the first time; a resize or theme change just re-sows them in place.
    state.time ??= 0;
    state.grains = sow(env);
    settleIn(state.grains, env, state.time, !state.key && !calm);
    state.key = key;
    state.stir = 0;
  }
  const { width, height } = ctx.canvas;
  if (state.image?.width !== width || state.image?.height !== height) state.image = ctx.createImageData(width, height);
  else state.image.data.fill(0);

  // A moving pointer stirs the grains; once it rests they close up again and show the face whole, in colour.
  const travelled = pointer && state.from ? Math.hypot(pointer.x - state.from.x, pointer.y - state.from.y) : 0;
  state.from = pointer;
  state.stir = calm ? 0 : clamp(state.stir * Math.exp(-seconds * 3.5) + travelled / 90, 0, 1);

  const [inkR, inkG, inkB] = ink.match(/[\d.]+/g).map(Number);
  const pushReach = box.w * 0.2;
  const warmReach = box.w * 0.4;
  const settle = 1 - Math.exp(-seconds * 6);
  const heat = 1 - Math.exp(-seconds * 12);
  const cool = 1 - Math.exp(-seconds * 1.3);
  if (!calm) state.time += seconds;
  let moving = !calm;

  for (const grain of state.grains) {
    if (grain.wait > 0) {
      grain.wait -= seconds;
      moving = true;
      continue;
    }
    const home = rest(grain, state.time);
    if (home.progress < grain.progress && grain.loose > 0) {
      // Back to the start of its path; it is invisible here, so it can simply jump.
      grain.x = home.x;
      grain.y = home.y;
    }
    grain.progress = home.progress;
    let toX = home.x;
    let toY = home.y;
    let toWarmth = 0;
    if (pointer) {
      const dx = home.x - pointer.x;
      const dy = home.y - pointer.y;
      const distance = Math.hypot(dx, dy) || 1;
      if (distance < warmReach) toWarmth = smooth(clamp((1 - distance / warmReach) * 1.8, 0, 1));
      if (distance < pushReach) {
        // Outwards with a slight turn, uneven per grain, so it scatters instead of opening a clean hole.
        const push = (1 - distance / pushReach) * pushReach * 0.6 * grain.give * state.stir;
        toX += ((dx - dy * 0.6) / distance) * push;
        toY += ((dy + dx * 0.6) / distance) * push;
      }
    }
    grain.x += (toX - grain.x) * settle;
    grain.y += (toY - grain.y) * settle;
    grain.warmth += (toWarmth - grain.warmth) * (toWarmth > grain.warmth ? heat : cool);
    if (Math.abs(toX - grain.x) + Math.abs(toY - grain.y) > 0.1 || Math.abs(toWarmth - grain.warmth) > 0.01) moving = true;

    // Coloured grains grow a touch, so the photo's darker tones still show.
    const warmth = grain.warmth;
    const [r, g, b] = grain.colour;
    // Falling grains shrink to nothing before the canvas ends, so no straight line gives the edge away.
    const shown = mix(1, smooth(clamp(Math.min(home.progress / 0.12, (1 - home.progress) / 0.35), 0, 1)), grain.loose);
    const size = grain.size * (1 + warmth * 0.35) * shown * clamp((h - grain.y) / (h * 0.07), 0, 1) * scale;
    stamp(state.image, grain.x * scale, grain.y * scale, size, mix(inkR, r, warmth), mix(inkG, g, warmth), mix(inkB, b, warmth));
  }
  ctx.putImageData(state.image, 0, 0);
  return moving;
}

const grains = { draw, pointer: true, place: (w, h) => ({ ...standing(0)(w, h), x: 0 }) };

/** The portrait as loose grains: always gently adrift, grey at rest, in the photo's own colours around the pointer. */
export default function GrainPortrait({ className, label = "Portrait of Abdi Guna Setiawan" }) {
  const ref = usePortraitCanvas(grains);
  // The cursor's swarm steps aside over the figure: two answers to one pointer muddied the face.
  return <canvas ref={ref} data-swarm-away={PORTRAIT_RATIO} role="img" aria-label={label} className={`block ${className}`} />;
}
