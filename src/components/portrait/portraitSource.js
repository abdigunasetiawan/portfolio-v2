// Loads the portrait once and makes it cheap to ask "how bright is this patch?".
export const PORTRAIT_RATIO = 750 / 870;

// Averages are read from summed-area tables at half size; that is plenty for dots, bars and tiles.
const W = 375;
const H = 435;

function loadImage(src) {
  const image = new Image();
  image.src = src;
  return image.decode().then(() => image);
}

function pixels(image, width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(image, 0, 0, width, height);
  return ctx.getImageData(0, 0, width, height).data;
}

// One table per channel, each value weighted by alpha so the transparent surround never darkens an edge.
function sumTable(read) {
  const table = new Float64Array((W + 1) * (H + 1));
  for (let y = 0; y < H; y++) {
    let row = 0;
    for (let x = 0; x < W; x++) {
      row += read((y * W + x) * 4);
      table[(y + 1) * (W + 1) + x + 1] = table[y * (W + 1) + x + 1] + row;
    }
  }
  return table;
}

const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

async function load() {
  const [photo, tone] = await Promise.all([loadImage("/abdi-portrait.webp"), loadImage("/abdi-portrait-tone.webp")]);
  const colour = pixels(photo, W, H);
  const grey = pixels(tone, W, H);

  const alpha = sumTable((i) => grey[i + 3] / 255);
  // Stretch the tones so hair and shirt keep some detail and the face reaches full brightness.
  const light = sumTable((i) => clamp((grey[i] / 255 - 0.03) / 0.82, 0, 1) ** 0.95 * (grey[i + 3] / 255));
  const rgb = [0, 1, 2].map((channel) => sumTable((i) => colour[i + channel] * (colour[i + 3] / 255)));

  /** Average of a patch, in portrait fractions (0–1). Returns alpha, lightness and, on request, colour. */
  function at(u0, v0, u1, v1, withColour = false) {
    const x0 = clamp(Math.floor(u0 * W), 0, W);
    const y0 = clamp(Math.floor(v0 * H), 0, H);
    const x1 = clamp(Math.max(x0 + 1, Math.round(u1 * W)), 0, W);
    const y1 = clamp(Math.max(y0 + 1, Math.round(v1 * H)), 0, H);
    const area = (x1 - x0) * (y1 - y0);
    if (area <= 0 || u1 <= 0 || v1 <= 0) return { a: 0, l: 0 };
    const sum = (t) => t[y1 * (W + 1) + x1] - t[y0 * (W + 1) + x1] - t[y1 * (W + 1) + x0] + t[y0 * (W + 1) + x0];
    const covered = sum(alpha);
    if (covered < 0.001) return { a: 0, l: 0 };
    // Clamped: rounding in the sums can land a hair outside 0–1, and a fractional power of that is NaN.
    const patch = { a: covered / area, l: clamp(sum(light) / covered, 0, 1) };
    if (withColour) patch.rgb = rgb.map((t) => sum(t) / covered);
    return patch;
  }

  return { photo, tone, at };
}

let source;
export function loadPortrait() {
  source ??= load();
  return source;
}

const projectShots = ["magazza-gift", "fpk-2026", "storx", "skilline", "dressly", "jadoo", "design-agency", "jadwalku", "storx-react", "skin-expert"];
let shots;
export function loadShots() {
  shots ??= Promise.all(projectShots.map((name) => loadImage(`/projects/${name}.webp`)));
  return shots;
}
