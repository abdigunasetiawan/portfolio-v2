"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Medal from "./grains/Medal";
import Icon from "./Icon";
import { useLanguage } from "./Language";
import useAutoplay from "./useAutoplay";
import { fill } from "@/text/helpers";

/** Names in a centred list. A mouse makes the certificate peek out beside its name, and a click unfolds it underneath.
    While nobody points at them they peek out in turn. */
export default function Certificates({ certificates, total }) {
  const { lang, text, to } = useLanguage();
  const [open, setOpen] = useState(null);
  const { ref, index: peeking } = useAutoplay(certificates.length || 1, 3.5, -1);
  if (!certificates.length) return null;

  // The peeking certificate leans a little towards the pointer.
  function lean(event) {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--lean-x", ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
    event.currentTarget.style.setProperty("--lean-y", ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
  }

  return (
    <section suppressHydrationWarning id="certificates" className="overflow-x-clip pt-36 text-center sm:pt-48">
      <div className="wrap">
        <Medal className="mx-auto mb-6 h-48 w-48" />
        <h2 className="title rise">{text.certificates.title}</h2>
        <ul ref={ref} className="certificates">
          {certificates.map(({ slug, name: names, issuer, year, image, check }, index) => {
            const name = names[lang] ?? names;
            return (
              <li key={name} data-open={index === open} data-peek={open === null && index === peeking} className="rise">
                <button type="button" aria-expanded={index === open} aria-controls={`certificate-${index}`} onClick={() => setOpen(index === open ? null : index)} onPointerMove={lean}>
                  <span className="block text-[clamp(1.25rem,2.6vw,1.875rem)] leading-[1.25] tracking-[-0.03em] text-balance">{name}</span>
                  <span className="mt-1.5 inline-flex items-center gap-2 text-[0.9375rem] text-muted">
                    <Icon name="award" />
                    {issuer}, {year}
                    <Icon name="chevron" className="certificate-chevron size-3.5" />
                  </span>
                  <span aria-hidden="true" className="certificate-peek">
                    <Image src={image} alt="" fill sizes="17rem" className="object-cover" />
                  </span>
                </button>
                <div id={`certificate-${index}`} inert={index !== open} className="certificate-sheet">
                  <div>
                    <div className="certificate-paper">
                      <Image src={image} alt={fill(text.certificates.picture, { name })} sizes="(min-width: 640px) 34rem, 90vw" className="h-auto w-full" />
                    </div>
                    <Link className="group mx-3 mb-3 inline-flex items-center gap-1.5 py-1 text-[0.9375rem]" href={to(`/certificates/${slug}`)}>
                      <span className="link group-hover:decoration-current">{text.links.details}</span>
                      <Icon name="arrow-right" className="nudge size-3.5 text-muted group-hover:text-text" />
                      <span className="sr-only">: {name}</span>
                    </Link>
                    {check && (
                      <a className="group mx-3 mb-3 inline-flex items-center gap-1.5 py-1 text-[0.9375rem]" href={check} target="_blank" rel="noopener noreferrer">
                        <span className="link group-hover:decoration-current">{text.certificates.check}</span>
                        <Icon name="arrow-up-right" className="nudge size-3.5 [--nudge:2px_-2px] text-muted group-hover:text-text" />
                        <span className="sr-only">
                          : {name}
                          {text.newTab}
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <Link href={to("/certificates")} className="group mt-10 inline-flex items-center gap-2 px-5 font-medium">
          {fill(text.certificates.all, { count: total })}
          <Icon name="arrow-right" className="nudge size-4 text-muted [--nudge:4px_0] group-hover:text-text" />
        </Link>
      </div>
    </section>
  );
}
