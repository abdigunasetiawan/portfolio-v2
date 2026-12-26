"use client";

import useTurns from "./useTurns";

/** What a project does, one centred line after another. They light up in turn, or when pointed at. */
export default function ProjectPoints({ points }) {
  const { ref, turn, setTurn } = useTurns(3.5);

  return (
    <ul ref={ref} className="points">
      {points.map(([heading, sentence], index) => (
        <li key={heading} data-active={index === turn} onPointerEnter={(event) => event.pointerType === "mouse" && setTurn(index)}>
          <h3 className="text-[clamp(1.25rem,2.4vw,1.625rem)] leading-tight tracking-[-0.03em]">{heading}</h3>
          <p className="mx-auto mt-2 max-w-[32rem] text-[0.9375rem] leading-relaxed text-pretty">{sentence}</p>
        </li>
      ))}
    </ul>
  );
}
