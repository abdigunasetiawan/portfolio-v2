"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/Language";
import { words } from "./words";

/** One of his sites, with and without its design, on either side of a line that sways until it is dragged. */
export default function Compare() {
  const { lang, to } = useLanguage();
  const { title, text, slider, picture, caption } = words[lang].compare;
  const [cut, setCut] = useState(null);

  return (
    <section suppressHydrationWarning className="wrap text-center">
      <h3 className="title rise">{title}</h3>
      <p className="rise mx-auto mt-3 max-w-[32rem] leading-relaxed text-pretty text-muted">{text}</p>
      <div className="compare" data-held={cut !== null} style={cut === null ? undefined : { "--cut": `${cut}%` }}>
        <Image src="/projects/fpk-2026.webp" alt={picture} fill sizes="(min-width: 56rem) 52rem, 95vw" className="object-cover object-top" />
        {/* The same page as a browser shows it without any styles. */}
        <div lang="id" aria-hidden="true" className="compare-plain">
          <b>FPK</b>
          <ul>
            {["Beranda", "Tentang Kami", "Program", "Karya", "Acara", "Kontak"].map((name) => (
              <li key={name}>
                <u>{name}</u>
              </li>
            ))}
          </ul>
          <strong>Langkah Demi Langkah Menuju Sukses Digital</strong>
          <p>#fromzerotohero bersama Forum Programmer Kaputama. Ayo tingkatkan skill, pengalaman, dan karir impian kamu.</p>
          <p>
            <u>Gabung Sekarang</u> <u>Pelajari Lebih Lanjut</u>
          </p>
          <p>Lebih dari 200+ Orang bergabung di FPK</p>
        </div>
        <span aria-hidden="true" className="compare-line" />
        <input type="range" min="0" max="100" value={cut ?? 50} onChange={(event) => setCut(Number(event.target.value))} aria-label={slider} />
      </div>
      <p className="mt-5 text-sm text-muted">
        {caption}
        <Link href={to("/projects/forum-programmer-kaputama")} className="link text-text">
          Forum Programmer Kaputama
        </Link>
      </p>
    </section>
  );
}
