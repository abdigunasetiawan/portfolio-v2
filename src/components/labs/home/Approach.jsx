"use client";

import { useRef } from "react";
import Image from "next/image";
import ProjectLinks from "@/components/ProjectLinks";

/** One screen at a time comes forward as you scroll. Without scroll timelines it is a plain centred list. */
export default function Approach({ projects }) {
  const track = useRef(null);

  // Tabbing to a project that is still far away scrolls to it, so focus is never on something unseen.
  function bringForward(event, index) {
    const moving = CSS.supports("animation-timeline: view()") && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!moving || !event.target.matches(":focus-visible")) return;
    const box = track.current.getBoundingClientRect();
    const pinned = box.height - window.innerHeight;
    window.scrollTo({ top: window.scrollY + box.top + (pinned * (index + 0.5)) / projects.length });
  }

  return (
    <div ref={track} className="approach relative" style={{ "--count": projects.length }}>
      <ol className="approach-stage">
        {projects.map((project, index) => (
          <li
            key={project.slug}
            style={{ "--index": index }}
            onFocus={(event) => bringForward(event, index)}
            className="approach-item grid justify-items-center px-5 pb-20 text-center"
          >
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-video w-[min(54rem,100vw-2.5rem,(100svh-21rem)*16/9)] min-w-[min(20rem,100vw-2.5rem)] overflow-hidden rounded-2xl bg-raised after:absolute after:inset-0 after:rounded-2xl after:border after:border-line"
            >
              <Image
                src={project.image}
                alt={`Screenshot of ${project.name}`}
                fill
                sizes="(min-width: 900px) 54rem, 100vw"
                className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.02] motion-reduce:transition-none"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <h3 className="mt-6 text-xl tracking-[-0.02em]">{project.name}</h3>
            <p className="mt-2 max-w-[52ch] px-5 text-[0.9375rem] leading-relaxed text-pretty text-muted">{project.summary}</p>
            <ProjectLinks project={project} className="mt-3 justify-center" />
          </li>
        ))}
      </ol>
    </div>
  );
}
