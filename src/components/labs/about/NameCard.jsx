"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import Logo from "@/components/Logo";
import Tools from "@/components/Tools";

/** A business card that leans towards the pointer and turns over when pressed. */
export default function NameCard() {
  const [turned, setTurned] = useState(false);

  function lean(event) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--lean-x", `${((event.clientX - box.left) / box.width - 0.5) * 22}deg`);
    event.currentTarget.style.setProperty("--lean-y", `${((event.clientY - box.top) / box.height - 0.5) * -22}deg`);
  }
  function rest(event) {
    event.currentTarget.style.removeProperty("--lean-x");
    event.currentTarget.style.removeProperty("--lean-y");
  }

  return (
    <>
      <button type="button" onClick={() => setTurned(!turned)} onPointerMove={lean} onPointerLeave={rest} aria-label={turned ? "Turn the card back" : "Turn the card over"} className="name-card">
        <span className="name-card-body" data-turned={turned}>
          <span className="name-card-side flex flex-col justify-between" aria-hidden={turned}>
            <span className="flex items-start justify-between">
              <Logo className="size-8" />
              <Icon name="arrow-right" className="size-4 text-muted" />
            </span>
            <span className="block">
              <span className="block text-[1.375rem] font-medium tracking-[-0.025em]">Abdi Guna Setiawan</span>
              <span className="mt-1 flex flex-wrap justify-between gap-x-4 text-[0.9375rem] text-muted">
                <span>Front‑end developer</span>
                <span>Medan, Indonesia</span>
              </span>
            </span>
          </span>
          <span className="name-card-side name-card-back flex items-center" aria-hidden={!turned}>
            <span className="text-[1.0625rem] leading-[1.55] text-pretty max-sm:text-[0.9375rem]">
              I learned to program on my own, and I’m still studying Information Systems. I care most about the part people touch: pages that load fast, respond to
              every tap and make sense on the first visit.
            </span>
          </span>
        </span>
      </button>
      <p role="status" className="sr-only">
        {turned &&
          "I learned to program on my own, and I’m still studying Information Systems. I care most about the part people touch: pages that load fast, respond to every tap and make sense on the first visit."}
      </p>
      <p className="mt-8 text-sm text-muted">Press the card to turn it over</p>
      <Tools className="mt-12" />
    </>
  );
}
