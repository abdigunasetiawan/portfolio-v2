"use client";

import { useSyncExternalStore } from "react";
import SwarmCursor from "./SwarmCursor";

// No swarm on touch screens, with reduced motion or in high-contrast modes.
const wanted = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)";

function watchWanted(changed) {
  const query = window.matchMedia(wanted);
  query.addEventListener("change", changed);
  return () => query.removeEventListener("change", changed);
}

function watchTheme(changed) {
  const themed = new MutationObserver(changed);
  themed.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => themed.disconnect();
}

/** A liquid swarm that follows the system's own cursor, behind the page, and pours around links. */
export default function Cursor() {
  const on = useSyncExternalStore(watchWanted, () => window.matchMedia(wanted).matches, () => false);
  const light = useSyncExternalStore(watchTheme, () => document.documentElement.dataset.theme === "light", () => false);
  if (!on) return null;

  return <SwarmCursor className="pointer-events-none fixed inset-0 -z-10" count={650} idle="hide" lightMode={light} color={light ? "#181818" : "#f3f3f3"} />;
}
