import { useEffect, useRef } from "react";
import { loadPortrait } from "./portraitSource";

/**
 * Keeps a canvas drawn: waits until it nears the viewport, then redraws on resize, on theme change and, for
 * treatments with `pointer`, as the pointer moves. A treatment's `draw` returns true while it is still moving.
 * With `portrait: false` it draws without loading the photo. `live` is a value that may change, handed to `draw`.
 * `fps` is roughly how often it redraws; faster screens gain nothing here but a warm processor.
 */
export function usePortraitCanvas({ draw, place, load, pointer: followsPointer, portrait = true, sharp = 2, fps = 60 }, live) {
  const ref = useRef(null);
  const kept = useRef({});

  useEffect(() => {
    kept.current.live = live;
    kept.current.request?.();
  }, [live]);

  useEffect(() => {
    const canvas = ref.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const state = {};
    let assets;
    let pointer = null;
    let frame = 0;
    let last = 0;
    let stopped = false;
    let onScreen = false;
    let colours = null;
    let size = null;
    let timer = 0;

    const paint = (now) => {
      frame = 0;
      const { w, h } = size ?? { w: 0, h: 0 };
      if (!assets || !w || !h) return;
      const scale = Math.min(window.devicePixelRatio || 1, sharp);
      if (canvas.width !== Math.round(w * scale) || canvas.height !== Math.round(h * scale)) {
        canvas.width = Math.round(w * scale);
        canvas.height = Math.round(h * scale);
      }
      const ctx = canvas.getContext("2d");
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, w, h);
      // Asking the browser for styles is slow, so only after a theme change.
      colours ??= { ink: getComputedStyle(canvas).color, paper: getComputedStyle(document.body).backgroundColor };
      const { ink, paper } = colours;
      ctx.fillStyle = ink;
      const box = place ? place(w, h) : { x: 0, y: 0, w, h };
      const dark = document.documentElement.dataset.theme !== "light";
      // Seconds since the last frame, capped so a long pause never makes things jump.
      const seconds = last ? Math.min(now - last, 100) / 1000 : 1 / 60;
      const moving = draw(ctx, { w, h, box, scale, ink, paper, dark, pointer, state, seconds, calm: calm.matches, live: kept.current.live, canvas, src: assets[0], extra: assets[1] });
      last = moving ? now : 0;
      if (!moving || !onScreen) return;
      // Waits in a timer: asking for every frame of a fast screen costs work even when nothing is drawn.
      clearTimeout(timer);
      timer = setTimeout(request, Math.max(0, 1000 / fps - 6 - (performance.now() - now)));
    };
    const request = () => {
      frame ||= requestAnimationFrame(paint);
    };
    const shared = kept.current;
    shared.request = request;

    const seen = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        const loaded = await Promise.all([portrait && loadPortrait(), load?.()]);
        if (stopped) return;
        assets = loaded;
        request();
      },
      { rootMargin: "400px" },
    );
    seen.observe(canvas);

    // Endless motion rests while the drawing is scrolled out of view.
    const watched = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) request();
    });
    watched.observe(canvas);

    const resized = new ResizeObserver(() => {
      size = { w: canvas.clientWidth, h: canvas.clientHeight };
      request();
    });
    resized.observe(canvas);
    const themed = new MutationObserver(() => {
      colours = null;
      request();
    });
    themed.observe(document.documentElement, { attributeFilter: ["data-theme"] });

    // Followed on the window, so text laid over the drawing does not interrupt it.
    const release = () => {
      if (!pointer) return;
      pointer = null;
      request();
    };
    const move = (event) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const margin = 80;
      if (x < -margin || y < -margin || x > rect.width + margin || y > rect.height + margin) return release();
      pointer = { x, y };
      request();
    };
    const lift = (event) => {
      if (event.pointerType !== "mouse") release();
    };
    if (followsPointer) {
      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("pointerdown", move, { passive: true });
      window.addEventListener("pointerup", lift);
      window.addEventListener("pointercancel", release);
      document.documentElement.addEventListener("pointerleave", release);
    }

    return () => {
      stopped = true;
      shared.request = null;
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      seen.disconnect();
      watched.disconnect();
      resized.disconnect();
      themed.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
      window.removeEventListener("pointerup", lift);
      window.removeEventListener("pointercancel", release);
      document.documentElement.removeEventListener("pointerleave", release);
    };
  }, [draw, place, load, followsPointer, portrait, sharp, fps]);

  return ref;
}
