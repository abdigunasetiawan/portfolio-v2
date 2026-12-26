"use client";

import { useEffect, useState } from "react";

const format = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", second: "2-digit" });
const ticks = Array.from({ length: 12 }, (_, index) => index * 30);

/** The time where Abdi is. Hands appear once the page is running, since the server can't know the moment of the visit. */
export default function MedanClock() {
  const [time, setTime] = useState(null);

  useEffect(() => {
    const tick = () => setTime(format.format(new Date()));
    const first = setTimeout(tick);
    const timer = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);

  const [hours, minutes, seconds] = (time ?? "10:09:00").split(":").map(Number);
  const hands = [
    { angle: (hours % 12) * 30 + minutes / 2, y: 26, width: 3.5 },
    { angle: minutes * 6, y: 15, width: 2.5 },
    { angle: seconds * 6, y: 12, width: 1, className: "text-muted" },
  ];

  return (
    <>
      <svg viewBox="0 0 100 100" aria-hidden="true" className="mx-auto size-40">
        <circle cx="50" cy="50" r="48" className="fill-paper stroke-line" />
        {ticks.map((angle) => (
          <path key={angle} d="M50 6v4" transform={`rotate(${angle} 50 50)`} className="stroke-muted" strokeWidth="1.25" strokeLinecap="round" />
        ))}
        {time &&
          hands.map(({ angle, y, width, className = "" }) => (
            <path key={width} d={`M50 50V${y}`} transform={`rotate(${angle} 50 50)`} stroke="currentColor" strokeWidth={width} strokeLinecap="round" className={className} />
          ))}
        <circle cx="50" cy="50" r="2.5" fill="currentColor" />
      </svg>
      <p className="mt-auto pt-6">
        {time ? <span className="tabular-nums">{time.slice(0, 5)}</span> : "The time"} in Medan
        <span className="mt-1 block text-sm text-muted">Western Indonesia Time, GMT+7</span>
      </p>
    </>
  );
}
