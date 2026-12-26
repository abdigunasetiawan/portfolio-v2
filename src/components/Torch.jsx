"use client";

import { useEffect, useRef } from "react";

/** Text lit by a soft light that wanders on its own, and goes to the pointer while it is there. */
export default function Torch({ className = "", children }) {
  const ref = useRef(null);

  // Moved from here 30 times a second. As a CSS animation the text was redrawn on every frame, even out of view.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const text = ref.current;
    let timer = 0;
    let time = 0;
    const wander = () => {
      time += 1 / 30;
      text.style.setProperty("--light-x", `${(50 - 38 * Math.cos(time * 0.8)).toFixed(2)}%`);
      text.style.setProperty("--light-y", `${(52 - 40 * Math.cos(time * 0.29)).toFixed(2)}%`);
    };
    const seen = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) timer = setInterval(wander, 1000 / 30);
    });
    seen.observe(text);
    return () => {
      seen.disconnect();
      clearInterval(timer);
    };
  }, []);

  function follow(event) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--point-x", `${((event.clientX - box.left) / box.width) * 100}%`);
    event.currentTarget.style.setProperty("--point-y", `${((event.clientY - box.top) / box.height) * 100}%`);
    event.currentTarget.style.setProperty("--follow", 1);
  }

  return (
    <p ref={ref} onPointerMove={follow} onPointerLeave={(event) => event.currentTarget.style.removeProperty("--follow")} className={`torch ${className}`}>
      {children}
    </p>
  );
}
