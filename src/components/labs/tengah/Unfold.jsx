"use client";

import { useId, useState } from "react";
import Image from "next/image";
import ProjectLinks from "@/components/ProjectLinks";

/** Project names stacked down the middle. One is open at a time, and its picture unfolds between the names. */
export default function Unfold({ projects }) {
  const [open, setOpen] = useState(0);
  const id = useId();

  return (
    <ul className="wrap mt-10 mb-14">
      {projects.map((project, index) => {
        const isOpen = index === open;
        return (
          <li key={project.slug}>
            <h4>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-${index}`}
                onClick={() => setOpen(isOpen ? -1 : index)}
                className={`px-4 py-2 text-[clamp(1.375rem,2.8vw,2.125rem)] font-medium tracking-[-0.03em] transition-colors duration-300 ${isOpen ? "" : "text-muted hover:text-text"}`}
              >
                {project.name}
              </button>
            </h4>
            <div
              id={`${id}-${index}`}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-600 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="min-h-0 overflow-clip">
                <div className="mx-auto max-w-[34rem] pt-3 pb-8">
                  <div className="relative aspect-video overflow-hidden rounded-2xl bg-raised after:absolute after:inset-0 after:rounded-2xl after:border after:border-line">
                    <Image
                      src={project.image}
                      alt={`Screenshot of ${project.name}`}
                      fill
                      sizes="(min-width: 640px) 34rem, 100vw"
                      className={`object-cover object-top transition-transform duration-900 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${isOpen ? "" : "scale-115"}`}
                    />
                  </div>
                  <p className="mt-5 text-[0.9375rem] leading-relaxed text-pretty text-muted">{project.summary}</p>
                  <ProjectLinks project={project} className="mt-3 justify-center" />
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
