"use client";

import { useState } from "react";

const symptoms = ["Itching", "Redness", "Blackheads", "Oily skin", "Dry patches", "Burning"];

// Example numbers for the demo, in the order of `symptoms`. They are not taken from the real app.
const conditions = [
  { name: "Acne", prior: 0.4, chance: [0.15, 0.5, 0.8, 0.75, 0.1, 0.1] },
  { name: "Eczema", prior: 0.35, chance: [0.9, 0.7, 0.05, 0.1, 0.85, 0.4] },
  { name: "Rosacea", prior: 0.25, chance: [0.3, 0.95, 0.05, 0.3, 0.35, 0.75] },
];

function classify(chosen) {
  const scores = conditions.map(({ prior, chance }) => chosen.reduce((score, index) => score * chance[index], prior));
  const total = scores.reduce((a, b) => a + b, 0);
  return scores.map((score) => Math.round((score / total) * 100));
}

/** Naive Bayes in miniature: pick symptoms and the likely conditions are weighed again. */
export default function SkinDemo() {
  const [chosen, setChosen] = useState([1, 2]);
  const result = classify(chosen);
  const top = result.indexOf(Math.max(...result));
  const toggle = (index) => setChosen(chosen.includes(index) ? chosen.filter((i) => i !== index) : [...chosen, index]);

  return (
    <div>
      <div role="group" aria-label="Symptoms" className="flex flex-wrap gap-2">
        {symptoms.map((symptom, index) => (
          <button
            key={symptom}
            type="button"
            aria-pressed={chosen.includes(index)}
            onClick={() => toggle(index)}
            className="min-h-9 rounded-full border border-line px-3.5 text-sm text-muted transition-[color,background-color,scale] duration-200 hover:text-text active:scale-95 aria-pressed:bg-text aria-pressed:text-paper"
          >
            {symptom}
          </button>
        ))}
      </div>
      <ul className="mt-7 grid gap-4">
        {conditions.map(({ name }, index) => (
          <li key={name} className={`text-[0.9375rem] transition-colors duration-300 ${index === top ? "" : "text-muted"}`}>
            <span className="flex justify-between">
              {name}
              <span className="tabular-nums">{result[index]}%</span>
            </span>
            <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-raised">
              <span
                className={`block h-full origin-left rounded-full transition-[scale,background-color] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${index === top ? "bg-text" : "bg-muted"}`}
                style={{ scale: `${result[index] / 100} 1` }}
              />
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted">Simplified, with example numbers. Not medical advice.</p>
      <p role="status" className="sr-only">
        Most likely: {conditions[top].name}, {result[top]}%
      </p>
    </div>
  );
}
