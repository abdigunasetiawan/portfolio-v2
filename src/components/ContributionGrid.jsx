"use client";

import { useState } from "react";
import { useLanguage } from "./Language";
import Year from "./Year";
import { fill, locales } from "@/text/helpers";

function dayName(start, index, lang) {
  const date = new Date(`${start}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + index);
  return new Intl.DateTimeFormat(locales[lang], { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(date);
}

/** A year of days, a column for each week. The squares swell under the pointer and the line below names the day. */
export default function ContributionGrid({ start, counts, levels }) {
  const { lang, text } = useLanguage();
  const [picked, setPicked] = useState(null);
  const top = counts.indexOf(Math.max(...counts));
  const busiest = fill(text.github.busiest, { count: counts[top], day: dayName(start, top, lang) });
  const weeks = Math.ceil(levels.length / 7);

  function feel(event) {
    const box = event.currentTarget.getBoundingClientRect();
    const cell = box.width / weeks;
    const week = Math.floor((event.clientX - box.left) / cell);
    // The drawing has one empty row above the days and one below.
    const weekday = Math.floor((event.clientY - box.top) / cell) - 1;
    const day = week * 7 + weekday;
    setPicked(weekday >= 0 && weekday < 7 && week >= 0 && day < levels.length ? day : null);
  }

  return (
    <>
      <div
        role="img"
        aria-label={fill(text.github.calendar, { busiest })}
        onPointerDown={feel}
        onPointerMove={feel}
        onPointerLeave={() => setPicked(null)}
        style={{ aspectRatio: `${weeks} / 9` }}
        className="relative mx-auto mt-8 max-w-[58rem] touch-pan-y"
      >
        <Year levels={levels} picked={picked} />
      </div>
      <p aria-hidden="true" className="mt-3 text-[0.9375rem] tabular-nums">
        {picked === null ? (
          <span className="text-muted">{busiest}</span>
        ) : (
          fill(counts[picked] ? text.github.day : text.github.empty, { count: counts[picked], day: dayName(start, picked, lang) })
        )}
      </p>
    </>
  );
}
