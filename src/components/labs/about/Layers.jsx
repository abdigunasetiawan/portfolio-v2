"use client";

import { useState } from "react";
import Link from "next/link";
import BrandIcon from "@/components/BrandIcon";

const layers = [
  {
    name: "What you see",
    text: "The part people touch, and the part I care about most. It should load fast and make sense on the first visit.",
    tools: ["HTML", "CSS", "Tailwind CSS", "Material Design 2", "Flowbite"],
  },
  {
    name: "How it works",
    text: "What answers every tap: pages, routes, accounts and the rules behind them.",
    tools: ["JavaScript", "React", "Next.js", "Clerk", "Java", "PHP"],
  },
  {
    name: "Where it’s kept",
    text: "Coursework took me down here, with databases for an expert system and an Android app.",
    tools: ["PostgreSQL", "Prisma", "Neon", "SQLite", "MySQL"],
  },
];

/** A page taken apart into three sheets. Choosing one lifts it out and says what I do there. */
export default function Layers() {
  const [active, setActive] = useState(0);

  return (
    <>
      <p className="mx-auto max-w-[36rem] text-[clamp(1.375rem,2.6vw,1.875rem)] leading-[1.35] tracking-[-0.025em] text-balance">
        I taught myself to program, and I’ve worked on every layer of a page.
      </p>
      <div aria-hidden="true" className="sheets">
        {layers.map(({ name, tools }, index) => (
          <div key={name} data-active={index === active} style={{ "--depth": 1 - index }} onPointerEnter={(event) => event.pointerType === "mouse" && setActive(index)} onClick={() => setActive(index)}>
            {tools.map((tool) => (
              <BrandIcon key={tool} name={tool} className="size-9" />
            ))}
          </div>
        ))}
      </div>
      <div role="group" aria-label="Layers" className="flex flex-wrap justify-center gap-1 max-sm:gap-0">
        {layers.map(({ name }, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            className="min-h-10 rounded-full px-4 text-sm font-medium text-muted transition-colors hover:text-text aria-pressed:bg-raised aria-pressed:text-text max-sm:px-2 max-sm:text-[0.8125rem]"
          >
            {name}
          </button>
        ))}
      </div>
      <div className="mx-auto mt-6 grid max-w-[34rem]">
        {layers.map(({ name, text, tools }, index) => (
          <div key={name} inert={index !== active} className={`col-start-1 row-start-1 ${index === active ? "enter" : "invisible"}`}>
            <p className="text-[1.0625rem] leading-relaxed text-pretty">{text}</p>
            <ul className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-1">
              {tools.map((tool) => (
                <li key={tool}>
                  <Link href={`/projects?stack=${encodeURIComponent(tool)}`} className="flex items-center gap-2 py-1.5 text-[0.9375rem] text-muted transition-colors hover:text-text">
                    <BrandIcon name={tool} className="size-4" />
                    {tool}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
