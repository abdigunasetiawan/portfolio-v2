"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import BrandIcon from "@/components/BrandIcon";
import Icon from "@/components/Icon";
import ProjectLinks from "@/components/ProjectLinks";
import WorkScroll from "@/components/WorkScroll";
import { clamp } from "@/components/portrait/drawing";
import { featuredProjects as projects } from "@/components/labs/projects";
import DissolveCanvas from "./DissolveCanvas";
import { ease, Shot, Title } from "./workParts";

const sources = projects.map((project) => project.image);

/** 6. One picture at a time; changing it scatters the picture into grains, like the portrait in the hero. */
export function Dissolve() {
  const [active, setActive] = useState(0);
  const project = projects[active];
  const step = (by) => setActive((active + by + projects.length) % projects.length);
  const round = "btn btn-soft size-10 min-h-0 p-0";

  return (
    <div className="wrap">
      <Title />
      <div className="mt-8 grid gap-x-10 gap-y-6 min-[900px]:grid-cols-[1fr_17rem]">
        <button type="button" onClick={() => step(1)} aria-label="Show the next project" className="relative block aspect-video overflow-hidden rounded-xl">
          <DissolveCanvas sources={sources} index={active} label={`Screenshot of ${project.name}`} className="size-full" />
          <span className="pointer-events-none absolute inset-0 rounded-xl border border-line" />
        </button>
        <div className="flex flex-col">
          <div key={project.slug} aria-live="polite" className="enter max-[899px]:min-h-[15rem]">
            <h4 className="text-xl tracking-[-0.02em]">{project.name}</h4>
            <p className="mt-1 text-sm text-muted">{project.kind}</p>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-pretty">{project.summary}</p>
            <ProjectLinks project={project} className="mt-4" />
          </div>
          <div className="mt-auto flex items-center gap-2 pt-6">
            <button type="button" onClick={() => step(-1)} aria-label="Previous project" className={round}>
              <Icon name="arrow-left" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next project" className={round}>
              <Icon name="arrow-right" />
            </button>
            <span className="ml-2 text-sm text-muted tabular-nums">
              {active + 1} of {projects.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 7. Only names on the page; the picture turns up beside the pointer and trails after it. */
export function Follow() {
  const [active, setActive] = useState(null);
  const [reel, setReel] = useState(0);
  const box = useRef(null);
  const motion = useRef({ x: 0, y: 0, toX: 0, toY: 0, frame: 0 });

  useEffect(() => {
    const state = motion.current;
    return () => cancelAnimationFrame(state.frame);
  }, []);

  function trail() {
    const m = motion.current;
    const dx = m.toX - m.x;
    m.x += dx * 0.16;
    m.y += (m.toY - m.y) * 0.16;
    box.current.style.transform = `translate(${m.x}px, ${m.y}px) rotate(${clamp(dx * 0.03, -5, 5)}deg)`;
    m.frame = Math.abs(dx) + Math.abs(m.toY - m.y) > 0.4 ? requestAnimationFrame(trail) : 0;
  }

  function aim(x, y) {
    const { offsetWidth: w, offsetHeight: h } = box.current;
    const m = motion.current;
    const right = x + 32;
    m.toX = right + w > window.innerWidth - 16 ? x - w - 32 : right;
    m.toY = clamp(y - h / 2, 80, Math.max(80, window.innerHeight - h - 16));
    if (active === null || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      m.x = m.toX;
      m.y = m.toY;
    }
    m.frame ||= requestAnimationFrame(trail);
  }

  function pick(index) {
    setActive(index);
    setReel(index);
  }

  return (
    <div className="wrap">
      <Title />
      <ul className="mt-8 border-t border-line" onPointerLeave={() => setActive(null)}>
        {projects.map((project, index) => (
          <li
            key={project.slug}
            onPointerMove={(event) => {
              if (event.pointerType !== "mouse") return;
              aim(event.clientX, event.clientY);
              if (active !== index) pick(index);
            }}
            className={`border-b border-line transition-opacity duration-300 ${active === null || active === index ? "" : "opacity-40"}`}
          >
            <div className="flex items-center gap-5">
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                onFocus={(event) => {
                  if (!event.currentTarget.matches(":focus-visible")) return;
                  const row = event.currentTarget.getBoundingClientRect();
                  aim(row.left + row.width * 0.45, row.top + row.height / 2);
                  pick(index);
                }}
                onBlur={() => setActive(null)}
                className="group flex grow flex-wrap items-baseline gap-x-6 gap-y-1 py-7"
              >
                <h4 className={`text-[clamp(1.375rem,2.6vw,1.875rem)] leading-tight tracking-[-0.03em] transition-transform duration-500 ${ease} group-hover:translate-x-2`}>{project.name}</h4>
                <span className="text-sm text-muted min-[820px]:ml-auto">{project.kind}</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              {project.source ? (
                <a href={project.source} target="_blank" rel="noopener noreferrer" className="p-2 text-muted transition-colors hover:text-text">
                  <BrandIcon name="GitHub" className="size-[1.125rem]" />
                  <span className="sr-only">Code for {project.name} (opens in a new tab)</span>
                </a>
              ) : (
                <span className="w-[2.125rem]" />
              )}
            </div>
            <Shot project={project} sizes="100vw" className="relative mb-7 aspect-video min-[820px]:[@media(hover:hover)]:hidden" />
          </li>
        ))}
      </ul>
      <div ref={box} aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-30 w-[25rem] max-[819px]:hidden">
        <div className={`relative aspect-video overflow-hidden rounded-xl shadow-2xl transition-[opacity,scale] duration-300 ${ease} ${active === null ? "scale-90 opacity-0" : ""}`}>
          {/* One tall reel: moving down the list rolls it to the next picture. */}
          <div className={`absolute inset-0 transition-transform duration-500 ${ease}`} style={{ transform: `translateY(${-reel * 100}%)` }}>
            {projects.map((project, index) => (
              <div key={project.slug} className="absolute inset-x-0 h-full" style={{ top: `${index * 100}%` }}>
                <Image src={project.image} alt="" fill sizes="25rem" className="object-cover object-top" />
              </div>
            ))}
          </div>
          <span className="absolute inset-0 rounded-xl border border-line" />
        </div>
      </div>
    </div>
  );
}

const tidy = [
  { x: 0.03, y: 0.02 },
  { x: 0.49, y: 0.11 },
  { x: 0.07, y: 0.32 },
  { x: 0.46, y: 0.42 },
];

/** 8. The projects as windows on a desk: drag them about, press one to bring it to the front. */
export function Desk() {
  const desk = useRef(null);
  const drag = useRef(null);
  const [places, setPlaces] = useState(tidy);
  const [order, setOrder] = useState([0, 1, 2, 3]);
  const [held, setHeld] = useState(null);
  const moved = places !== tidy;

  const raise = (index) => setOrder((now) => (now.at(-1) === index ? now : [...now.filter((i) => i !== index), index]));

  function place(index, x, y, element) {
    const area = desk.current;
    const next = {
      x: clamp(x, 0, 1 - element.offsetWidth / area.clientWidth),
      y: clamp(y, 0, 1 - element.offsetHeight / area.clientHeight),
    };
    setPlaces((now) => now.map((old, i) => (i === index ? next : old)));
  }

  function nudge(event, index) {
    const [dx, dy] = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key] ?? [];
    if (dx === undefined) return;
    event.preventDefault();
    place(index, places[index].x + dx * 0.03, places[index].y + dy * 0.04, event.currentTarget.closest("li"));
  }

  return (
    <div className="wrap">
      <div className="flex min-h-10 items-end justify-between gap-6">
        <Title />
        <button type="button" onClick={() => setPlaces(tidy)} disabled={!moved} className="btn btn-soft min-h-9 text-sm transition-opacity disabled:opacity-0">
          Tidy up
        </button>
      </div>
      <ul
        ref={desk}
        className="relative mt-8 h-[33rem] select-none overflow-hidden rounded-2xl border border-line bg-[radial-gradient(var(--line)_1px,transparent_1px)] bg-size-[1.25rem_1.25rem] min-[820px]:h-[37rem]"
      >
        {projects.map((project, index) => (
          <li
            key={project.slug}
            onPointerDown={() => raise(index)}
            style={{ left: `${places[index].x * 100}%`, top: `${places[index].y * 100}%`, zIndex: order.indexOf(index) }}
            className={`card absolute w-[78%] p-1.5 min-[820px]:w-[49%] ${
              held === index ? "scale-[1.015] shadow-2xl" : `shadow-lg transition-[left,top,scale,box-shadow] duration-500 ${ease}`
            } max-[819px]:nth-[2]:ml-[-32%] max-[819px]:nth-[3]:ml-[4%] max-[819px]:nth-[4]:ml-[-27%]`}
          >
            <div className="flex items-center justify-between gap-3 pr-2.5">
              <h4 className="min-w-0 grow">
                <button
                  type="button"
                  aria-label={`${project.name}. Drag, or use the arrow keys, to move this window`}
                  onKeyDown={(event) => nudge(event, index)}
                  onFocus={() => raise(index)}
                  onPointerDown={(event) => {
                    event.currentTarget.setPointerCapture(event.pointerId);
                    drag.current = { startX: event.clientX, startY: event.clientY, from: places[index] };
                    setHeld(index);
                  }}
                  onPointerMove={(event) => {
                    if (held !== index) return;
                    const { startX, startY, from } = drag.current;
                    const area = desk.current;
                    place(index, from.x + (event.clientX - startX) / area.clientWidth, from.y + (event.clientY - startY) / area.clientHeight, event.currentTarget.closest("li"));
                  }}
                  onPointerUp={() => setHeld(null)}
                  onPointerCancel={() => setHeld(null)}
                  className="block w-full cursor-grab touch-none truncate rounded-lg px-2.5 pt-1.5 pb-2.5 text-left text-sm font-medium active:cursor-grabbing"
                >
                  {project.name}
                </button>
              </h4>
              <ProjectLinks project={project} className="shrink-0 pb-1 max-[819px]:[&>a:nth-child(2)]:hidden" />
            </div>
            <Shot project={project} sizes="(min-width: 820px) 33rem, 80vw" className="relative aspect-video" />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 9. The one on the homepage: the words stand still while the pictures scroll past. */
export function Scroll() {
  return (
    <div className="wrap">
      <WorkScroll title={<Title />} projects={projects} />
    </div>
  );
}

/** 10. Quiet grey tiles with the pictures peeking in; pointing at one lets its colours spill out. */
export function Peek() {
  return (
    <div className="wrap">
      <Title />
      <ul className="mt-8 grid gap-3 min-[820px]:grid-cols-5">
        {projects.map((project, index) => {
          const wide = index === 0 || index === 3;
          return (
            <li key={project.slug} className={`card group/tile relative h-[23rem] overflow-hidden min-[820px]:h-[25rem] ${wide ? "min-[820px]:col-span-3" : "min-[820px]:col-span-2"}`}>
              <div aria-hidden="true" className={`absolute inset-0 opacity-0 blur-3xl saturate-150 transition-opacity duration-700 ${ease} mask-[linear-gradient(transparent,black_60%)] group-focus-within/tile:opacity-80 group-hover/tile:opacity-80`}>
                <Image src={project.image} alt="" fill sizes="10rem" className="object-cover" />
              </div>
              <div className="relative p-6">
                <h4 className="text-lg tracking-[-0.02em]">{project.name}</h4>
                <p className="mt-0.5 text-sm text-muted">{project.kind}</p>
              </div>
              <Shot
                project={project}
                sizes="(min-width: 820px) 40rem, 90vw"
                className={`absolute top-32 left-6 aspect-video w-[130%] shadow-xl transition-[translate] duration-700 ${ease} group-hover/tile:-translate-y-3 min-[820px]:top-28 ${wide ? "min-[820px]:w-[38rem]" : "min-[820px]:w-[34rem]"}`}
              />
              <ProjectLinks project={project} className="card absolute bottom-3 left-3 rounded-full px-4 py-1" />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
