"use client";

import { useLayoutEffect } from "react";
import InlineScript from "./InlineScript";

// Dark is the default. Runs before first paint so a saved light theme never flashes.
const themeScript = `(function(){try{if(localStorage.getItem("theme")==="light")document.documentElement.setAttribute("data-theme","light")}catch(e){}})()`;

export default function ThemeScript() {
  // The "not found" page is put together in the browser, where the script doesn't run.
  useLayoutEffect(() => {
    try {
      if (localStorage.getItem("theme") === "light") document.documentElement.dataset.theme = "light";
    } catch {}
  }, []);

  return <InlineScript code={themeScript} />;
}
