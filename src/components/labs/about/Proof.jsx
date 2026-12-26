"use client";

import { useEffect, useState } from "react";
import Tools from "@/components/Tools";

const clock = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit" });

const Words = ({ children }) =>
  children.split(" ").map((word, index) => (
    <span key={index} className="light inline-block whitespace-pre">
      {word}{" "}
    </span>
  ));

/** A small live value inside the sentence. `after` is the punctuation that must stay attached to it. */
const Chip = ({ after = "", children }) => (
  <span className="enter inline-block whitespace-pre">
    <span className="inline-block rounded-full border border-line bg-card px-[0.7em] py-[0.15em] align-[0.12em] text-[0.55em] leading-normal tracking-normal text-muted tabular-nums">
      {children}
    </span>
    {after}{" "}
  </span>
);

/** The time in Medan, once the page is running. */
function useMedanTime() {
  const [time, setTime] = useState(null);
  useEffect(() => {
    const tick = () => setTime(clock.format(new Date()));
    const first = setTimeout(tick);
    const timer = setInterval(tick, 5000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);
  return time;
}

/** Seconds this visit took to load, as measured by the browser. */
function useLoadTime() {
  const [seconds, setSeconds] = useState(null);
  useEffect(() => {
    const timer = setInterval(() => {
      const end = performance.getEntriesByType("navigation")[0]?.loadEventEnd;
      if (!end) return;
      setSeconds(end / 1000);
      clearInterval(timer);
    }, 200);
    return () => clearInterval(timer);
  }, []);
  return seconds;
}

/** The paragraph backs up what it says: the local time, this visit's real load time, and words that answer a tap. */
export default function Proof() {
  const time = useMedanTime();
  const seconds = useLoadTime();
  const [taps, setTaps] = useState(0);
  // A slow connection says nothing about the page, so past three seconds the number is left out.
  const quick = seconds !== null && seconds < 3;

  return (
    <>
      <p className="mx-auto max-w-[46rem] text-[clamp(1.375rem,2.8vw,2.125rem)] leading-[1.5] tracking-[-0.025em] text-pretty">
        <Words>I learned to program on my own, and I’m still studying Information Systems in Medan,</Words>
        <Words>{time ? "where it’s now" : "Indonesia."}</Words>
        {time && <Chip after=".">{time}</Chip>}
        <Words>{`I care most about the part people touch. Pages should load fast${quick ? "" : ","}`}</Words>
        {quick && <Chip after=",">this one took {seconds.toFixed(1)} s</Chip>}
        <Words>respond to</Words>
        <button type="button" onClick={() => setTaps(taps + 1)} className="tap relative">
          <span key={taps} className={taps ? "tap-word" : ""}>
            every tap
          </span>
          {taps > 0 && <span key={`ring-${taps}`} aria-hidden="true" className="tap-ring" />}
        </button>{" "}
        {taps > 0 && <Chip>{taps === 1 ? "1 tap" : `${taps} taps`}</Chip>}
        <Words>and make sense on the first visit.</Words>
      </p>
      <p role="status" className="sr-only">
        {taps > 0 && `Tapped ${taps}`}
      </p>
      <Tools className="mt-14" />
    </>
  );
}
