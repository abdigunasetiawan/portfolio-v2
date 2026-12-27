"use client";

import Link from "next/link";
import BrandIcon from "@/components/BrandIcon";
import { useLanguage } from "@/components/Language";
import useAutoplay from "@/components/useAutoplay";
import { logos } from "@/data/logos";
import { stackCounts } from "@/data/projects";
import { fill } from "@/text/helpers";
import { words } from "./words";

/** His tools as the keys of a keyboard. They press themselves in turn, and each says in plain words what it is for. */
export default function Keys() {
  const { lang, to } = useLanguage();
  const { title, text, used, one, many, uses } = words[lang].keys;
  const { ref, index: active, setIndex, stop } = useAutoplay(stackCounts.length, 3);
  const { name, count } = stackCounts[active];

  return (
    <section suppressHydrationWarning className="wrap text-center">
      <h3 className="title rise">{title}</h3>
      <p className="rise mt-3 text-muted">{text}</p>
      <div ref={ref}>
        <ul className="keys">
          {stackCounts.map((tool, index) => (
            <li key={tool.name}>
              <button
                type="button"
                aria-label={tool.name}
                aria-pressed={index === active}
                onPointerEnter={(event) => event.pointerType === "mouse" && setIndex(index)}
                onFocus={() => setIndex(index)}
                onClick={() => {
                  setIndex(index);
                  stop();
                }}
              >
                {logos[tool.name] ? <BrandIcon name={tool.name} className="size-[38%]" /> : <span className="text-[0.75rem] font-medium">{tool.name}</span>}
              </button>
            </li>
          ))}
        </ul>
        <div className="mx-auto mt-9 min-h-[8rem] max-w-[27rem]">
          <p className="text-[1.375rem] font-medium tracking-[-0.03em]">{name}</p>
          <p className="mt-1.5 leading-relaxed text-pretty text-muted">{uses[name]}</p>
          <Link href={to(`/projects?stack=${encodeURIComponent(name)}`)} className="link mt-2 inline-block py-1 text-[0.9375rem]">
            {fill(used, { count: count === 1 ? one : fill(many, { count }) })}
          </Link>
        </div>
      </div>
    </section>
  );
}
