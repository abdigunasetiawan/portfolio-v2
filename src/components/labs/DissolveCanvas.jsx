"use client";

import { useEffect, useRef } from "react";
import { clamp, noise } from "@/components/portrait/drawing";

const DURATION = 1000;
const COLUMNS = 64;

/** Draws one picture; when `index` changes, the old one breaks into grains that regroup as the new one. */
export default function DissolveCanvas({ sources, index, label, className }) {
  const ref = useRef(null);
  const show = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const images = [];
    let from = 0;
    let to = 0;
    let start = 0;
    let frame = 0;
    let stopped = false;

    // Same crop as object-fit: cover with object-position: top.
    const crop = (image, w, h) => {
      const scale = Math.max(w / image.naturalWidth, h / image.naturalHeight);
      return { scale, left: (image.naturalWidth - w / scale) / 2 };
    };

    const paint = (now) => {
      frame = 0;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!images[to] || !w) return;
      const density = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * density);
      canvas.height = Math.round(h * density);
      const ctx = canvas.getContext("2d");
      ctx.scale(density, density);

      const progress = start ? clamp((now - start) / DURATION, 0, 1) : 1;
      if (progress === 1) {
        const { scale, left } = crop(images[to], w, h);
        ctx.drawImage(images[to], left, 0, w / scale, h / scale, 0, 0, w, h);
        start = 0;
        return;
      }
      const cell = w / COLUMNS;
      const crops = [crop(images[from], w, h), crop(images[to], w, h)];
      for (let y = 0; y < h; y += cell) {
        for (let x = 0; x < w; x += cell) {
          // The change sweeps across in the direction of travel, with a ragged front.
          const along = to > from ? x / w : 1 - x / w;
          const local = clamp((progress * 1.55 - along * 0.6 - noise(x, y) * 0.4) / 0.55, 0, 1);
          const size = Math.abs(1 - 2 * local);
          if (size < 0.04) continue;
          const late = local >= 0.5 ? 1 : 0;
          const { scale, left } = crops[late];
          const drawn = size === 1 ? cell + 0.6 : cell * size;
          const inset = (cell - drawn) / 2;
          ctx.drawImage(images[late ? to : from], left + x / scale, y / scale, cell / scale, cell / scale, x + inset, y + inset, drawn, drawn);
        }
      }
      request();
    };
    const request = () => {
      frame ||= requestAnimationFrame(paint);
    };

    show.current = (next) => {
      if (next === to) return;
      from = to;
      to = next;
      start = calm.matches || !images[from] ? 0 : performance.now();
      request();
    };

    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        sources.forEach(async (source, i) => {
          const image = new Image();
          image.src = source;
          await image.decode();
          if (stopped) return;
          images[i] = image;
          if (i === to) request();
        });
      },
      { rootMargin: "400px" },
    );
    seen.observe(canvas);
    const resized = new ResizeObserver(request);
    resized.observe(canvas);

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      seen.disconnect();
      resized.disconnect();
    };
  }, [sources]);

  useEffect(() => show.current(index), [index]);

  return <canvas ref={ref} role="img" aria-label={label} className={`block ${className}`} />;
}
