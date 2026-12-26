"use client";

import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Crumbs from "./grains/Crumbs";
import Icon from "./Icon";
import { useLanguage } from "./Language";
import useTurns from "./useTurns";
import { fill } from "@/text/helpers";

const icons = { role: "award", course: "cap", event: "people" };

export function FilteredCertificates({ certificates }) {
  return <CertificateWall certificates={certificates} kind={useSearchParams().get("kind")} />;
}

/** Every certificate as a floating picture that opens its own page, filtered by kind. They crumble at the edge in turn. */
export function CertificateWall({ certificates, kind }) {
  const { text, to } = useLanguage();
  const { ref, turn, setTurn } = useTurns(4);
  const selected = kind in icons ? kind : null;
  const shown = selected ? certificates.filter((certificate) => certificate.kind === selected) : certificates;
  const options = [null, ...Object.keys(icons)];

  return (
    <>
      <nav aria-label={text.certificates.filter} className="mt-7">
        <ul className="flex flex-wrap justify-center gap-1.5">
          {options.map((option) => (
            <li key={option ?? "all"}>
              <Link
                href={to(option ? `/certificates?kind=${option}` : "/certificates")}
                scroll={false}
                replace
                aria-current={option === selected ? "true" : undefined}
                className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm transition duration-300 active:scale-[0.97] ${option === selected ? "border-text bg-text text-paper" : "border-line text-muted hover:text-text"}`}
              >
                <Icon name={icons[option] ?? "grid"} />
                {option ? text.certificates.kinds[option] : text.certificates.every}{" "}
                <span className="tabular-nums">{option ? certificates.filter((certificate) => certificate.kind === option).length : certificates.length}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <ul ref={ref} className="papers">
        {shown.map(({ slug, name, issuer, year, image }, index) => (
          <ViewTransition key={slug} enter="card-in" exit="card-out" update="card-move" default="none">
            <li data-active={index === turn} style={{ "--card": index }} onPointerEnter={(event) => event.pointerType === "mouse" && setTurn(index)}>
              <article className="relative">
                <Link href={to(`/certificates/${slug}`)} prefetch className="block">
                  <ViewTransition name={`paper-${slug}`} share="card-move" default="none">
                    {/* Its own shape, so nothing at the edges of a wide one is cut off. */}
                    <span data-shot className="shot shot-paper block" style={{ aspectRatio: image.width / image.height }}>
                      <Image
                        src={image}
                        alt={fill(text.certificates.picture, { name })}
                        fill
                        sizes="(min-width: 48rem) 21rem, 46vw"
                        loading={index < 3 ? "eager" : "lazy"}
                        className="object-cover"
                      />
                    </span>
                  </ViewTransition>
                  <h2 className="mt-4 text-[0.9375rem] leading-snug text-balance">{name}</h2>
                </Link>
                <Crumbs active={slug} on={index === turn} className="-top-20 left-1/3 h-[24rem] w-[calc(67%+10rem)]" />
                <p className="mt-1 text-sm text-balance text-muted">{[issuer, year].filter(Boolean).join(", ")}</p>
              </article>
            </li>
          </ViewTransition>
        ))}
      </ul>
    </>
  );
}
