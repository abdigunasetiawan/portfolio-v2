"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import ProjectLinks from "./ProjectLinks";

const ease = "ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none";

function Words({ project }) {
  return (
    <>
      <h3 className="text-xl tracking-[-0.02em]">{project.name}</h3>
      <p className="mt-1 text-sm text-muted">{project.kind}</p>
      <p className="mt-4 text-[0.9375rem] leading-relaxed text-pretty">{project.summary}</p>
      <p className="mt-2 text-sm text-muted">{project.stack.join(", ")}</p>
    </>
  );
}

/**
 * On wide screens the words stand still and change with whichever picture crosses the middle of
 * the window; the four bars of the logo count along. Narrow screens get each text under its picture.
 */
export default function WorkScroll({ title, projects }) {
  const [active, setActive] = useState(0);
  const list = useRef(null);

  useEffect(() => {
    const middle = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((e) => e.isIntersecting);
        if (entry) setActive(Number(entry.target.dataset.index));
      },
      { rootMargin: "-50% 0px -49% 0px" },
    );
    for (const item of list.current.children) middle.observe(item);
    return () => middle.disconnect();
  }, []);

  const current = projects[active];

  return (
    <div className="grid gap-x-14 min-[900px]:grid-cols-[19rem_1fr]">
      <div className="max-[899px]:mb-8">
        <div className="min-[900px]:sticky min-[900px]:top-28">
          {title}
          <div className="max-[899px]:hidden">
            <div aria-hidden="true" className="mt-10 flex h-8 gap-1.5">
              {projects.map((project, index) => (
                <span
                  key={project.slug}
                  className={`h-6 w-[0.3125rem] rounded-full transition-[background-color] duration-500 ${ease} ${index % 2 ? "translate-y-1.5" : ""} ${index === active ? "bg-text" : "bg-raised"}`}
                />
              ))}
            </div>
            <div key={current.slug} className="enter mt-6">
              {/* Screen readers get every text in the list instead, so nothing depends on scrolling. */}
              <div aria-hidden="true">
                <Words project={current} />
              </div>
              <ProjectLinks project={current} className="mt-4" />
            </div>
          </div>
        </div>
      </div>
      <ol ref={list}>
        {projects.map((project, index) => (
          <li key={project.slug} data-index={index} className="rise relative pb-14 last:pb-0 min-[900px]:pb-24">
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              onFocus={() => setActive(index)}
              className={`group/shot relative block aspect-video overflow-hidden rounded-xl bg-raised transition-opacity duration-500 after:absolute after:inset-0 after:rounded-xl after:border after:border-line motion-reduce:transition-none ${
                index === active ? "" : "min-[900px]:opacity-30 min-[900px]:hover:opacity-100"
              }`}
            >
              <Image
                src={project.image}
                alt={`Screenshot of ${project.name}`}
                fill
                sizes="(min-width: 900px) 44rem, 100vw"
                className={`object-cover object-top transition-transform duration-700 ${ease} group-hover/shot:scale-[1.02]`}
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <div className="mt-5 min-[900px]:sr-only">
              <Words project={project} />
              <ProjectLinks project={project} className="mt-4 min-[900px]:hidden" />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
