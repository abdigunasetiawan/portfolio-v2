"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Marks sections that are out of view, so their endless animations can pause (see "Idle" in globals.css).
 * It can reach a section before React does, so every section carries suppressHydrationWarning.
 */
export default function RestOffscreen() {
  const path = usePathname();

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach(({ target, isIntersecting }) => target.toggleAttribute("data-away", !isIntersecting)),
      { rootMargin: "0px" },
    );
    document.querySelectorAll("main section").forEach((section) => seen.observe(section));
    return () => seen.disconnect();
  }, [path]);

  return null;
}
