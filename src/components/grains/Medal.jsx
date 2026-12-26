"use client";

import { mix, noise } from "../portrait/drawing";
import { usePortraitCanvas } from "../portrait/usePortraitCanvas";
import { placesOn } from "./shapes";

const star = `M${Array.from({ length: 10 }, (_, i) => {
  const reach = i % 2 ? 1.7 : 4;
  const angle = (i * Math.PI) / 5 - Math.PI / 2;
  return `${(8 + Math.cos(angle) * reach).toFixed(2)} ${(8 + Math.sin(angle) * reach).toFixed(2)}`;
}).join("L")}z`;

/** Places on a coin of radius 1 with a star, and on the two ribbons it hangs in front of. */
function strike() {
  const coin = Array.from({ length: 1150 }, (_, i) => {
    const angle = noise(i, 1) * Math.PI * 2;
    const kind = noise(i, 2);
    const reach = kind < 0.68 ? mix(0.87, 1, noise(i, 3)) : kind < 0.85 ? mix(0.73, 0.76, noise(i, 3)) : Math.sqrt(noise(i, 3)) * 0.85;
    return { x: Math.cos(angle) * reach, y: Math.sin(angle) * reach, z: (noise(i, 4) - 0.5) * 0.2 };
  });
  const face = placesOn(star, 620, 0.55).map(([x, y], i) => ({ x: (x - 0.5) * 2, y: (y - 0.5) * 2, z: i % 2 ? 0.09 : -0.09 }));
  const ribbons = Array.from({ length: 460 }, (_, i) => {
    const side = i % 2 ? 1 : -1;
    const down = noise(i, 5);
    // A notch cut out of the end.
    const across = noise(i, 6) - 0.5;
    return { x: side * mix(0.28, 0.62, down) + across * 0.42, y: mix(0.8, 1.95 - (0.5 - Math.abs(across)) * 0.35, down), ribbon: down };
  });
  return [...ribbons, ...coin, ...face].map((grain, i) => ({ ...grain, size: mix(1, 1.8, noise(i, 7)) }));
}

function draw(ctx, { w, h, ink, seconds, calm, state }) {
  state.grains ??= strike();
  if (!calm) state.time = (state.time ?? 0) + seconds;
  const time = state.time ?? 0;
  const radius = h * 0.32;
  const middleX = w / 2;
  const middleY = h * 0.35 + Math.sin(time * 0.8) * 3;
  const turn = 0.5 + time * 0.75;
  const cos = Math.cos(turn);
  const sin = Math.sin(turn);

  ctx.fillStyle = ink;
  for (const { x, y, z, ribbon, size } of state.grains) {
    if (ribbon === undefined) {
      const depth = z * cos - x * sin;
      // The side that comes forward is lit.
      const grown = size * mix(0.65, 1.15, (depth + 1) / 2);
      ctx.fillRect(middleX + (x * cos + z * sin) * radius, middleY + (y - depth * 0.1) * radius, grown, grown);
    } else {
      const wave = Math.sin(time * 1.6 - ribbon * 3) * 0.09 * ribbon;
      ctx.fillRect(middleX + (x + wave) * radius, middleY + y * radius, size * 0.85, size * 0.85);
    }
  }
  return !calm;
}

const medal = { draw, portrait: false };

/** A medal of grains, slowly turning. */
export default function Medal({ className = "" }) {
  const ref = usePortraitCanvas(medal);
  return <canvas ref={ref} aria-hidden="true" className={`block ${className}`} />;
}
