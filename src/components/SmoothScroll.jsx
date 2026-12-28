"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/**
 * Gives the mouse wheel and links to a section a soft glide. Touch screens keep their own scrolling,
 * and with reduced motion Lenis does not smooth anything. Leave scroll-behavior: smooth out of the CSS: the two
 * fight over the position, and links stop short of their section.
 */
export default function SmoothScroll() {
  const path = usePathname();
  const lenis = useRef(null);

  useEffect(() => {
    // Nested scroll: a long message in the contact form scrolls inside its own box.
    const scroller = new Lenis({ autoRaf: true, stopInertiaOnNavigate: true, allowNestedScroll: true });
    lenis.current = scroller;

    // Lenis has an option for this, but it lets the page jump to the section for a frame before the glide starts.
    // This runs before next/link, which leaves a prevented click alone.
    function glide(event) {
      const link = event.target.closest?.("a[href]");
      if (!link?.hash || link.target || link.origin !== location.origin || link.pathname !== location.pathname || link.search !== location.search) return;
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const section = document.getElementById(link.hash.slice(1));
      if (!section) return;
      // From the keyboard the browser jumps by itself, which also moves the focus along.
      if (!event.detail) {
        scroller.reset();
        return;
      }
      event.preventDefault();
      if (link.hash !== location.hash) history.pushState(null, "", link.hash);
      scroller.scrollTo(section);
    }

    // Going back restores the old position; a glide that is still running would pull away from it.
    const settle = () => scroller.reset();
    document.addEventListener("click", glide, { capture: true });
    window.addEventListener("popstate", settle);
    return () => {
      document.removeEventListener("click", glide, { capture: true });
      window.removeEventListener("popstate", settle);
      scroller.destroy();
    };
  }, []);

  // A new page starts where Next.js puts it, not where the last glide was heading.
  useEffect(() => lenis.current.reset(), [path]);

  return null;
}
