import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Moves through `count` items by itself while the element is on screen. It waits while the visitor points at it or has
 * focus in it, and with `stop()` it ends for good. Visitors who ask for less motion choose for themselves.
 */
export default function useAutoplay(count, seconds, start = 0) {
  const ref = useRef(null);
  const stopped = useRef(false);
  const [index, setIndex] = useState(start);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const element = ref.current;
    if (!element) return;
    let visible = false;
    let waited = 0;
    const seen = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0.35 });
    seen.observe(element);
    const timer = setInterval(() => {
      const busy = !visible || document.hidden || stopped.current || element.matches(":hover, :focus-within");
      waited = busy ? 0 : waited + 0.25;
      if (waited < seconds) return;
      waited = 0;
      setIndex((current) => (current + 1) % count);
    }, 250);
    return () => {
      seen.disconnect();
      clearInterval(timer);
    };
  }, [count, seconds]);

  const stop = useCallback(() => {
    stopped.current = true;
  }, []);
  return { ref, index, setIndex, stop };
}
