"use client";

import Link from "next/link";
import BrandIcon from "@/components/BrandIcon";
import GrainIcon from "@/components/grains/GrainIcon";
import { useLanguage } from "@/components/Language";
import useAutoplay from "@/components/useAutoplay";
import { stackCounts } from "@/data/projects";
import { words } from "./words";

const data = ["Laravel", "PHP", "MySQL", "PostgreSQL", "SQLite", "Prisma", "Neon", "Clerk"];
const apps = ["Rust", "Java", "Material Design 2"];
const groupOf = (name) => (data.includes(name) ? "data" : apps.includes(name) ? "apps" : "look");

/** Three things he looks after. One set of grains draws each in turn, or the one that is pointed at or pressed. */
export default function Cares() {
  const { lang, to } = useLanguage();
  const { title, intro, items, groups } = words[lang].cares;
  const { ref, index: active, setIndex, stop } = useAutoplay(items.length, 4);

  return (
    <section suppressHydrationWarning className="wrap text-center">
      <h3 className="title rise">{title}</h3>
      <p className="rise mx-auto mt-3 max-w-[32rem] text-pretty text-muted">{intro}</p>
      <div ref={ref}>
        <GrainIcon name={items[active].icon} className="mx-auto mt-8 h-52 w-full max-w-[26rem] sm:h-60" />
        <ul className="mx-auto mt-6 grid max-w-[60rem] gap-2 md:grid-cols-3 md:gap-6">
          {items.map(({ name, text }, index) => (
            <li key={name}>
              <button
                type="button"
                aria-pressed={index === active}
                onPointerEnter={(event) => event.pointerType === "mouse" && setIndex(index)}
                onFocus={() => setIndex(index)}
                onClick={() => {
                  setIndex(index);
                  stop();
                }}
                className="group w-full rounded-2xl px-3 py-3 text-muted transition-colors duration-500 aria-pressed:text-text"
              >
                <span className="block text-[1.1875rem] font-medium tracking-[-0.025em]">{name}</span>
                <span className="mx-auto mt-1.5 block max-w-[19rem] text-[0.9375rem] leading-relaxed text-pretty text-muted">{text}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <dl className="mx-auto mt-14 grid max-w-[60rem] gap-8 md:grid-cols-3 md:gap-6">
        {Object.entries(groups).map(([group, label]) => (
          <div key={group} className="rise">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="mt-2">
              <ul className="mx-auto flex max-w-[20rem] flex-wrap justify-center gap-x-4">
                {stackCounts
                  .filter(({ name }) => groupOf(name) === group)
                  .map(({ name }) => (
                    <li key={name}>
                      <Link href={to(`/projects?stack=${encodeURIComponent(name)}`)} className="flex items-center gap-1.5 py-1.5 text-[0.9375rem] transition-colors hover:text-muted">
                        <BrandIcon name={name} className="size-3.5 text-muted" />
                        {name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
