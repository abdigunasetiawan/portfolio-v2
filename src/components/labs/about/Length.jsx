"use client";

import { useState } from "react";
import Image from "next/image";
import Tools from "@/components/Tools";

const lengths = ["Short", "Medium", "Long"];
const parts = [
  "I learned to program on my own. I care most about the part people touch: pages that load fast, respond to every tap and make sense on the first visit.",
  "Coursework took me further back in the stack, to databases, expert systems and an Android app. My final project for Hacktiv8 and IBM SkillsBuild was Falling Words, a typing game. I’m always open to building something new with other people.",
];

/** The visitor decides how much to read. The photo grows along with the story. */
export default function Length() {
  const [length, setLength] = useState(1);

  return (
    <>
      <div
        className="relative mx-auto aspect-square overflow-hidden rounded-3xl transition-[width] duration-600 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none"
        style={{ width: `${[6, 9, 13][length]}rem` }}
      >
        <Image src="/abdi-outdoors.webp" alt="Abdi sitting outdoors in front of trees" fill sizes="13rem" className="object-cover" />
      </div>
      <div className="mx-auto mt-8 max-w-[40rem]">
        <p className="text-[clamp(1.375rem,2.6vw,1.875rem)] leading-[1.35] tracking-[-0.025em] text-balance">
          I’m Abdi, a front‑end developer and Information Systems student in Medan.
        </p>
        {parts.map((part, index) => {
          const shown = length > index;
          return (
            <div
              key={part}
              inert={!shown}
              className={`grid transition-[grid-template-rows,opacity] duration-600 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${shown ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"}`}
            >
              <p className="min-h-0 overflow-clip text-[1.0625rem] leading-relaxed text-pretty text-muted">
                <span className="block pt-5">{part}</span>
              </p>
            </div>
          );
        })}
      </div>
      <div role="group" aria-label="How much to read" className="relative mx-auto mt-9 grid w-fit grid-cols-3 rounded-full border border-line bg-card p-1">
        <span
          aria-hidden="true"
          className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full bg-raised transition-[translate] duration-400 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none"
          style={{ translate: `${length * 100}% 0` }}
        />
        {lengths.map((name, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={index === length}
            onClick={() => setLength(index)}
            className="relative min-h-10 rounded-full px-5 text-sm font-medium text-muted transition-colors hover:text-text aria-pressed:text-text"
          >
            {name}
          </button>
        ))}
      </div>
      <Tools className="mt-14" />
    </>
  );
}
