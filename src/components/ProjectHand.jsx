"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Crumbs from "./grains/Crumbs";
import { useLanguage } from "./Language";
import ProjectLinks from "./ProjectLinks";
import useAutoplay from "./useAutoplay";

/** Project cards held like a hand. The chosen one stands up straight and its words show underneath.
    They take turns by themselves until the visitor picks one. Each card opens its project; on a touch screen the
    first tap on a card at the back only brings it forward. */
export default function ProjectHand({ projects }) {
  const { to } = useLanguage();
  const { ref, index: active, setIndex: setActive, stop } = useAutoplay(projects.length, 5, Math.floor((projects.length - 1) / 2));
  const [picked, setPicked] = useState(false);
  const [opened, setOpened] = useState(false);
  const hand = useRef(null);
  const touchStart = useRef(0);
  const tappedBehind = useRef(false);
  const hovered = useRef({ index: -1, timer: 0 });

  // The cards wait in a pile and open out the first time they are properly in view.
  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => entry.isIntersecting && setOpened(true), { threshold: 0.6 });
    seen.observe(hand.current);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    const waiting = hovered.current;
    return () => clearTimeout(waiting.timer);
  }, []);

  function forgetHover() {
    clearTimeout(hovered.current.timer);
    hovered.current.index = -1;
  }

  // The cards behind hang lower than the chosen one, so the way down to its words leads across them. Only the height
  // that the chosen card covers counts, and only after a short rest: passing over a card does not choose it.
  function hover(event, index) {
    if (event.pointerType !== "mouse") return;
    const card = event.currentTarget;
    const lift = 2.5 * parseFloat(getComputedStyle(document.documentElement).fontSize);
    const bottom = hand.current.getBoundingClientRect().top + card.offsetTop + card.offsetHeight - lift;
    if (index === active || event.clientY > bottom) return forgetHover();
    if (hovered.current.index === index) return;
    forgetHover();
    hovered.current.index = index;
    hovered.current.timer = setTimeout(() => {
      forgetHover();
      setActive(index);
    }, 100);
  }

  function open(event, index) {
    if (!tappedBehind.current) return;
    tappedBehind.current = false;
    event.preventDefault();
    pick(index);
  }

  function pick(index) {
    stop();
    setPicked(true);
    setActive(index);
  }

  // Cards overlap too much on a phone to rely on tapping, so a sideways swipe moves through them as well.
  function endSwipe(event) {
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) < 40) return;
    pick(Math.min(Math.max(active - Math.sign(distance), 0), projects.length - 1));
  }

  return (
    <div ref={ref} className="overflow-x-clip px-5 pb-12">
      <div className="relative">
        <ul
          ref={hand}
          className="hand"
          style={{ "--open": opened ? 1 : 0 }}
          onTouchStart={(event) => {
            touchStart.current = event.touches[0].clientX;
          }}
          onTouchEnd={endSwipe}
        >
          {projects.map((project, index) => (
            <li
              key={project.slug}
              data-active={index === active}
              style={{ "--card": index, "--from-middle": index - (projects.length - 1) / 2, "--side": Math.sign(index - active), zIndex: projects.length - Math.abs(index - active) }}
              onPointerMove={(event) => hover(event, index)}
              onPointerLeave={forgetHover}
            >
              <Link
                data-shot
                href={to(`/projects/${project.slug}`)}
                onPointerDown={(event) => {
                  tappedBehind.current = event.pointerType !== "mouse" && index !== active;
                }}
                onClick={(event) => open(event, index)}
                onFocus={(event) => event.currentTarget.matches(":focus-visible") && setActive(index)}
              >
                <Image src={project.image} alt="" fill sizes="(min-width: 640px) 26rem, 70vw" className="object-cover object-top" />
                <span className="sr-only">{project.name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Crumbs active={active} />
      </div>
      {/* The logo's bars count along on phones. The cards above already do this job for keyboards and screen readers. */}
      <div aria-hidden="true" className="-mt-4 mb-3 flex justify-center sm:hidden">
        {projects.map((project, index) => (
          <button key={project.slug} type="button" tabIndex={-1} onClick={() => pick(index)} className="grid size-11 place-items-center">
            <span className={`h-5 w-1 rounded-full transition-colors duration-300 ${index % 2 ? "translate-y-1" : ""} ${index === active ? "bg-text" : "bg-raised"}`} />
          </button>
        ))}
      </div>
      {/* Every text shares one cell, so the page never jumps when the choice changes. */}
      <div className="mx-auto grid max-w-[34rem]">
        {projects.map((project, index) => (
          <div key={project.slug} inert={index !== active} className={`col-start-1 row-start-1 ${index === active ? "enter" : "invisible"}`}>
            <h3 className="text-xl tracking-[-0.02em]">{project.name}</h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-pretty text-muted">{project.summary}</p>
            <ProjectLinks project={project} className="mt-3 justify-center" />
          </div>
        ))}
      </div>
      {/* Silent while the cards take turns by themselves. */}
      <p role="status" className="sr-only">
        {picked && projects[active].name}
      </p>
    </div>
  );
}
