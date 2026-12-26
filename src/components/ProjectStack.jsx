"use client";

import { useState } from "react";
import Link from "next/link";
import BrandIcon from "./BrandIcon";
import GrainIcon from "./grains/GrainIcon";
import { useLanguage } from "./Language";
import useAutoplay from "./useAutoplay";

/** The technologies behind one project. Grains form their logos in turn, and each name leads to the other projects made with it. */
export default function ProjectStack({ stack }) {
  const { to } = useLanguage();
  const { ref, index } = useAutoplay(stack.length, 3.5);
  const [pointed, setPointed] = useState(null);
  const mark = pointed ?? stack[index];

  return (
    <div ref={ref}>
      <GrainIcon name={mark} className="mx-auto h-44 w-full max-w-[24rem]" />
      <ul className="mx-auto mt-5 flex max-w-[40rem] flex-wrap justify-center gap-1.5">
        {stack.map((name) => (
          <li key={name}>
            <Link
              href={to(`/projects?stack=${encodeURIComponent(name)}`)}
              onPointerEnter={(event) => event.pointerType === "mouse" && setPointed(name)}
              onPointerLeave={() => setPointed(null)}
              className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm transition duration-300 active:scale-[0.97] ${name === mark ? "border-field text-text" : "border-line text-muted hover:text-text"}`}
            >
              <BrandIcon name={name} />
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
