"use client";

import { useState, ViewTransition } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import BrandIcon from "./BrandIcon";
import GrainIcon from "./grains/GrainIcon";
import Icon from "./Icon";
import { useLanguage } from "./Language";
import ProjectShot from "./ProjectShot";
import useTurns from "./useTurns";
import { projects, stackCounts } from "@/data/projects";
import { translate } from "@/text/helpers";

// The icon of "All", in Icon.jsx.
const everything = "grid";

export function FilteredProjects() {
  return <ProjectBrowser stack={useSearchParams().get("stack")} />;
}

/** Grains that form the logo of the chosen filter, or of the one being pointed at. */
export function ProjectBrowser({ stack }) {
  const { text, to } = useLanguage();
  const { ref: list, turn, setTurn } = useTurns(4);
  const [pointed, setPointed] = useState(null);
  const selected = stackCounts.some((s) => s.name === stack) ? stack : null;
  const shown = selected ? projects.filter((p) => p.stack.includes(selected)) : projects;
  const options = [{ name: null, count: projects.length }, ...stackCounts];
  const mark = pointed ?? selected ?? everything;

  return (
    <>
      <div>
        <GrainIcon name={mark} className="mx-auto h-48 w-full max-w-[26rem]" />
        <h1 className="title mt-4">{text.browser.title}</h1>
        <nav aria-label={text.browser.filter} className="mx-auto mt-7 max-w-[54rem]">
          <ul className="flex flex-wrap justify-center gap-1.5">
            {options.map(({ name, count }) => (
              <li key={name ?? "all"}>
                <Link
                  href={to(name ? `/projects?stack=${encodeURIComponent(name)}` : "/projects")}
                  scroll={false}
                  replace
                  aria-current={name === selected ? "true" : undefined}
                  onPointerEnter={(event) => event.pointerType === "mouse" && setPointed(name ?? everything)}
                  onPointerLeave={() => setPointed(null)}
                  className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm transition duration-300 active:scale-[0.97] ${
                    name === selected ? "border-text bg-text text-paper" : (name ?? everything) === mark ? "border-field text-text" : "border-line text-muted hover:text-text"
                  }`}
                >
                  {name ? <BrandIcon name={name} /> : <Icon name={everything} />}
                  {name ?? text.browser.all} <span className="tabular-nums">{count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <ul ref={list} className="shots">
        {shown.map((project, index) => (
          <ViewTransition key={project.slug} enter="card-in" exit="card-out" update="card-move" default="none">
            <li data-active={index === turn} style={{ "--card": index }} onPointerEnter={(event) => event.pointerType === "mouse" && setTurn(index)}>
              <ProjectShot project={translate(project, text)} loose={index === turn} eager={index < 2} />
            </li>
          </ViewTransition>
        ))}
      </ul>
    </>
  );
}
