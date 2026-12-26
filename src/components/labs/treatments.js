import { clamp, inkFor, mix, noise, patch, standing } from "@/components/portrait/drawing";
import { loadShots } from "@/components/portrait/portraitSource";

// Every treatment draws the portrait into `box`, using `ink`, the text colour of the page.

function layer(width, height, scale) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  return [canvas, ctx];
}

/* 1. Upright bars, after the logo. Each bar swells and thins with the light. */
function bars(ctx, { box, src, dark }) {
  const pitch = box.w / 76;
  const step = 2;
  for (let x = box.x + pitch / 2; x < box.x + box.w; x += pitch) {
    let run = [];
    const flush = () => {
      if (run.length > 8) {
        ctx.beginPath();
        run.forEach(([y, r], i) => ctx[i ? "lineTo" : "moveTo"](x - r, y));
        const [endY, endR] = run.at(-1);
        ctx.arc(x, endY, endR, Math.PI, 0, true);
        for (let i = run.length - 1; i >= 0; i--) ctx.lineTo(x + run[i][1], run[i][0]);
        ctx.arc(x, run[0][0], run[0][1], 0, Math.PI, true);
        ctx.fill();
      }
      run = [];
    };
    for (let y = box.y; y < box.y + box.h; y += step) {
      const { a, l } = patch(src, box, x - pitch / 2, y - 1, pitch, step + 2);
      if (a < 0.5) flush();
      else run.push([y, Math.max(0.4, inkFor(l, dark) * pitch * 0.45)]);
    }
    flush();
  }
}

/* 2. Print halftone on a 45° screen. */
function halftone(ctx, { box, src, dark }) {
  const pitch = Math.max(5, box.w / 74);
  const reach = Math.ceil((box.w + box.h) / pitch);
  const c = Math.SQRT1_2;
  ctx.beginPath();
  for (let i = -reach; i < reach; i++) {
    for (let j = -reach; j < reach; j++) {
      const x = box.x + box.w / 2 + (i - j) * pitch * c;
      const y = box.y + box.h / 2 + (i + j) * pitch * c;
      if (x < box.x || y < box.y || x > box.x + box.w || y > box.y + box.h) continue;
      const { a, l } = patch(src, box, x - pitch / 2, y - pitch / 2, pitch, pitch);
      if (a < 0.5) continue;
      const r = Math.sqrt(inkFor(l, dark)) * pitch * 0.6;
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, Math.PI * 2);
    }
  }
  ctx.fill();
}

/* 3. Characters. Near the pointer they take their colour from the photo. */
const glyphs = " .:;i=+</>{abdi}#%@";
function characters(ctx, { box, src, dark, pointer, ink }) {
  const cw = box.w / 104;
  const ch = cw * 1.7;
  ctx.font = `600 ${ch * 0.94}px ui-monospace, "Cascadia Mono", Consolas, Menlo, monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const radius = box.w * 0.24;
  for (let y = box.y; y < box.y + box.h; y += ch) {
    for (let x = box.x; x < box.x + box.w; x += cw) {
      const near = pointer && Math.hypot(pointer.x - x, pointer.y - y) < radius;
      const { a, l, rgb } = patch(src, box, x, y, cw, ch, near);
      if (a < 0.5) continue;
      const amount = inkFor(l, dark);
      const glyph = glyphs[Math.round(amount * (glyphs.length - 1))];
      ctx.globalAlpha = 0.35 + 0.65 * amount;
      ctx.fillStyle = near ? `rgb(${rgb.map((v) => Math.round(dark ? v + (255 - v) * 0.22 : v * 0.9))})` : ink;
      ctx.fillText(glyph, x + cw / 2, y + ch / 2);
    }
  }
}

/* 4. One-bit dither (Atkinson), like an early Macintosh screen. */
function dither(ctx, { box, src, dark, ink }) {
  const size = box.w > 480 ? 3 : 2;
  const cols = Math.floor(box.w / size);
  const rows = Math.floor(box.h / size);
  const [sheet, cells] = layer(cols, rows, 1);
  cells.fillStyle = ink;
  const values = new Float32Array(cols * rows);
  const inside = new Uint8Array(cols * rows);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const { a, l } = src.at(x / cols, y / rows, (x + 1) / cols, (y + 1) / rows);
      // Lifted, because this dither drops faint tones and would lose the hair and shirt.
      values[y * cols + x] = dark ? 0.16 + 0.84 * l ** 0.85 : inkFor(l, dark);
      inside[y * cols + x] = a >= 0.5 ? 1 : 0;
    }
  }
  const spread = [[1, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [0, 2]];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const i = y * cols + x;
      if (!inside[i]) continue;
      const on = values[i] > 0.5;
      const error = (values[i] - (on ? 1 : 0)) / 8;
      if (on) cells.fillRect(x, y, 1, 1);
      for (const [dx, dy] of spread) {
        if (x + dx >= 0 && x + dx < cols && y + dy < rows) values[(y + dy) * cols + x + dx] += error;
      }
    }
  }
  // Scaled up in one go, so no hairlines show between pixels on fractional displays.
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(sheet, box.x, box.y, cols * size, rows * size);
}

/* 5. Level lines across the page that rise and thicken over the portrait. */
function waves(ctx, { w, box, src, dark, paper, ink }) {
  const gap = Math.max(5, box.h / 74);
  const lift = gap * 1.8;
  const step = 2;
  // Quiet at the page edges, full strength at the portrait.
  const stroke = ctx.createLinearGradient(0, 0, w, 0);
  const faint = ink.replace(")", ", 0.16)").replace("rgb(", "rgba(");
  stroke.addColorStop(0, faint);
  stroke.addColorStop(clamp(box.x / w, 0, 1), ink);
  stroke.addColorStop(clamp((box.x + box.w) / w, 0, 1), ink);
  stroke.addColorStop(1, faint);
  for (let base = box.y + gap; base <= box.y + box.h + lift; base += gap) {
    const points = [];
    for (let x = 0; x <= w + step; x += step) {
      const { a, l } = patch(src, box, x - 3, base - gap / 2, 6, gap);
      points.push([x, base - a * (0.35 + l) * lift, 0.35 + a * inkFor(l, dark) * gap * 0.42]);
    }
    // Paint the page colour under each line first, so nearer lines hide the ones behind.
    ctx.fillStyle = paper;
    ctx.beginPath();
    ctx.moveTo(0, base + gap);
    points.forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.lineTo(w, base + gap);
    ctx.fill();
    ctx.fillStyle = stroke;
    ctx.beginPath();
    points.forEach(([x, y, r], i) => ctx[i ? "lineTo" : "moveTo"](x, y - r));
    points.toReversed().forEach(([x, y, r]) => ctx.lineTo(x, y + r));
    ctx.fill();
  }
}

/* 6. Colour photo behind reeded glass. The pointer shifts the refraction. */
function glass(ctx, { w, box, src, pointer }) {
  const { photo } = src;
  const flute = box.w / 15;
  const shift = pointer ? (pointer.x / w - 0.5) * flute * 1.6 : 0;
  const toSource = photo.naturalWidth / box.w;
  for (let x = box.x - flute * 2; x < box.x + box.w + flute * 2; x += flute) {
    const span = flute * 2.3;
    const sx = (x + flute / 2 - span / 2 + shift - box.x) * toSource;
    ctx.drawImage(photo, sx, 0, span * toSource, photo.naturalHeight, x, box.y, flute + 0.5, box.h);
  }
  ctx.globalCompositeOperation = "source-atop";
  for (let x = box.x - flute * 2; x < box.x + box.w + flute * 2; x += flute) {
    const shade = ctx.createLinearGradient(x, 0, x + flute, 0);
    shade.addColorStop(0, "rgb(255 255 255 / 0.34)");
    shade.addColorStop(0.12, "rgb(255 255 255 / 0.1)");
    shade.addColorStop(0.6, "rgb(0 0 0 / 0)");
    shade.addColorStop(1, "rgb(0 0 0 / 0.42)");
    ctx.fillStyle = shade;
    ctx.fillRect(x, box.y, flute, box.h);
  }
  ctx.globalCompositeOperation = "source-over";
}

/* 7. Colour tiles: large where the photo is flat, small where there is detail. */
function tiles(ctx, { box, src, dark }) {
  const start = box.w / 10;
  const smallest = box.w / 80;
  const place = (x, y, size) => {
    const whole = patch(src, box, x, y, size, size, true);
    if (whole.a < 0.02) return;
    if (size / 2 >= smallest) {
      const half = size / 2;
      const parts = [[x, y], [x + half, y], [x, y + half], [x + half, y + half]];
      const lights = parts.map(([px, py]) => patch(src, box, px, py, half, half)).filter((p) => p.a > 0.05).map((p) => p.l);
      if (whole.a < 0.96 || Math.max(...lights) - Math.min(...lights) > 0.1) {
        parts.forEach(([px, py]) => place(px, py, half));
        return;
      }
    }
    if (whole.a < 0.5) return;
    ctx.fillStyle = `rgb(${whole.rgb.map((v) => Math.round(dark ? v + (255 - v) * 0.13 : v))})`;
    ctx.beginPath();
    const inset = Math.min(0.5, size * 0.05);
    ctx.roundRect(x + inset, y + inset, size - inset * 2, size - inset * 2, Math.min(3, size * 0.16));
    ctx.fill();
  };
  for (let y = box.y; y < box.y + box.h; y += start) {
    for (let x = box.x; x < box.x + box.w; x += start) place(x, y, start);
  }
}

/* 8. Brush-and-ink stencil: an extended difference of Gaussians, cut to two tones. */
function blur(input, width, height, sigma) {
  const radius = Math.ceil(sigma * 2.5);
  const kernel = Array.from({ length: radius * 2 + 1 }, (_, i) => Math.exp(-((i - radius) ** 2) / (2 * sigma * sigma)));
  const total = kernel.reduce((a, b) => a + b);
  const pass = (from, dx, dy) => {
    const to = new Float32Array(from.length);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        let sum = 0;
        for (let k = -radius; k <= radius; k++) {
          sum += kernel[k + radius] * from[clamp(y + k * dy, 0, height - 1) * width + clamp(x + k * dx, 0, width - 1)];
        }
        to[y * width + x] = sum / total;
      }
    }
    return to;
  };
  return pass(pass(input, 1, 0), 0, 1);
}

let stencil;
function makeStencil(src) {
  const width = 750;
  const height = 870;
  const [canvas, ctx] = layer(width, height, 1);
  ctx.drawImage(src.tone, 0, 0);
  const image = ctx.getImageData(0, 0, width, height);
  const light = new Float32Array(width * height);
  for (let i = 0; i < light.length; i++) light[i] = image.data[i * 4 + 3] > 127 ? image.data[i * 4] / 255 : 0.3;
  const fine = blur(light, width, height, 3);
  const wide = blur(light, width, height, 5);
  const local = blur(light, width, height, 34);
  const paper = new Float32Array(light.length);
  for (let i = 0; i < light.length; i++) {
    const edge = fine[i] + 9 * (fine[i] - wide[i]);
    const threshold = mix(0.33, local[i], 0.45);
    paper[i] = clamp((edge - threshold) * 22 + 0.5, 0, 1) * (image.data[i * 4 + 3] / 255);
  }
  return { canvas, ctx, image, paper };
}

function stencilInk(ctx, { box, src, dark, ink }) {
  stencil ??= makeStencil(src);
  const { canvas, image, paper } = stencil;
  const [r, g, b] = ink.match(/[\d.]+/g).map(Number);
  const out = new ImageData(image.width, image.height);
  for (let i = 0; i < paper.length; i++) {
    const covered = image.data[i * 4 + 3];
    out.data[i * 4] = r;
    out.data[i * 4 + 1] = g;
    out.data[i * 4 + 2] = b;
    out.data[i * 4 + 3] = dark ? paper[i] * 255 : covered * (1 - paper[i]);
  }
  stencil.ctx.putImageData(out, 0, 0);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(canvas, box.x, box.y, box.w, box.h);
}

/* 9 is the hero on the home page: see components/portrait/GrainPortrait.jsx. */

/* 10. The portrait printed over a wall of project screenshots. */
function collage(ctx, { box, src, extra, scale }) {
  const [sheet, paint] = layer(box.w, box.h, scale);
  const tile = box.w / 4;
  const tall = tile * (9 / 16);
  const rows = Math.ceil(box.h / tall);
  for (let row = 0; row < rows; row++) {
    for (let col = -1; col < 5; col++) {
      const image = extra[(((row * 3 + col) % extra.length) + extra.length) % extra.length];
      const x = col * tile + (row % 2) * tile * 0.5;
      paint.drawImage(image, 0, 0, image.naturalWidth, image.naturalWidth * (9 / 16), x + 1, row * tall + 1, tile - 2, tall - 2);
    }
  }
  // Lift the shots so the portrait carries the light and dark, then let it through.
  paint.fillStyle = "rgb(255 255 255 / 0.28)";
  paint.fillRect(0, 0, box.w, box.h);
  paint.globalCompositeOperation = "hard-light";
  paint.globalAlpha = 0.86;
  paint.drawImage(src.tone, 0, 0, box.w, box.h);
  paint.globalAlpha = 1;
  paint.globalCompositeOperation = "destination-in";
  paint.drawImage(src.photo, 0, 0, box.w, box.h);
  ctx.drawImage(sheet, box.x, box.y, box.w, box.h);
}

export const treatments = {
  bars: { draw: bars },
  halftone: { draw: halftone },
  characters: { draw: characters, pointer: true },
  dither: { draw: dither },
  waves: { draw: waves, place: standing(0.5, 0.94) },
  glass: { draw: glass, pointer: true, place: standing(0.5) },
  tiles: { draw: tiles },
  stencil: { draw: stencilInk },
  collage: { draw: collage, load: loadShots },
};
