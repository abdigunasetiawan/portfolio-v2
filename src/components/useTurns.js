import { useEffect, useRef, useState } from "react";

/**
 * Gives the items of a long list a turn, one at a time, but only those on screen. Pointing at one gives it the turn.
 * Returns the index, or null when it is nobody's turn. Visitors who ask for less motion only get what they point at.
 */
export default function useTurns(seconds) {
  const ref = useRef(null);
  const [turn, setTurn] = useState(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let waited = seconds;
    const timer = setInterval(() => {
      const list = ref.current;
      if (!list || document.hidden || list.querySelector("li:hover")) return;
      const visible = [...list.children].flatMap((item, index) => {
        const box = (item.querySelector("[data-shot]") ?? item).getBoundingClientRect();
        const middle = (box.top + box.bottom) / 2;
        return middle > 80 && middle < window.innerHeight ? [index] : [];
      });
      const current = [...list.children].findIndex((item) => item.dataset.active === "true");
      waited += 0.25;
      if (visible.length && visible.includes(current) && waited < seconds) return;
      waited = 0;
      setTurn(visible.find((index) => index > current) ?? visible[0] ?? null);
    }, 250);
    return () => clearInterval(timer);
  }, [seconds]);

  return { ref, turn, setTurn };
}
