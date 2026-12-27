"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import { useLanguage } from "@/components/Language";
import useAutoplay from "@/components/useAutoplay";
import { projects } from "@/data/projects";
import GrainWord from "./GrainWord";
import { words } from "./words";

const nameOf = (slug) => projects.find((project) => project.slug === slug).name;

/** One sentence whose ending keeps changing: the things he has worked on, written in grains. */
export default function Made() {
  const { lang, text: site, to } = useLanguage();
  const { lead, choose, items } = words[lang].made;
  const { ref, index: active, setIndex, stop } = useAutoplay(items.length, 4.5);
  const { slug, word, text } = items[active];

  return (
    <section suppressHydrationWarning className="wrap text-center">
      <div ref={ref}>
        <h3 className="title">
          {lead} <span className="sr-only">{word}</span>
        </h3>
        <GrainWord word={word} className="h-32 w-full sm:h-40" />
        <p className="mx-auto min-h-[3.25rem] max-w-[27rem] leading-relaxed text-pretty text-muted">{text}</p>
        <Link href={to(`/projects/${slug}`)} className="group mt-3 inline-flex items-center gap-1.5 py-1 text-[0.9375rem]">
          <span className="link group-hover:decoration-current">
            {site.links.details}: {nameOf(slug)}
          </span>
          <Icon name="arrow-right" className="nudge size-3.5 text-muted" />
        </Link>
        <div role="group" aria-label={choose} className="mt-10 flex flex-wrap justify-center gap-1">
          {items.map((item, index) => (
            <button
              key={item.slug}
              type="button"
              aria-pressed={index === active}
              onClick={() => {
                setIndex(index);
                stop();
              }}
              className="min-h-10 rounded-full px-4 text-[0.9375rem] text-muted transition-colors hover:text-text aria-pressed:bg-raised aria-pressed:text-text"
            >
              {nameOf(item.slug)}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
