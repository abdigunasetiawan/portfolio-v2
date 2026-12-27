// Line icons on a 16 × 16 grid, 1.5 stroke, matching the theme button in the header.
export const lines = {
  "arrow-down": "M8 3v10M4 9l4 4 4-4",
  "arrow-left": "M13 8H3M7 4 3 8l4 4",
  "arrow-right": "M3 8h10M9 4l4 4-4 4",
  "arrow-up-right": "M4.5 11.5l7-7M5.5 4.5h6v6",
  alert: "M8 1.75a6.25 6.25 0 1 0 0 12.5a6.25 6.25 0 0 0 0-12.5zM8 5v3.5M8 11h.01",
  award: "M8 9.75a4 4 0 1 0 0-8a4 4 0 0 0 0 8zM5.5 9l-.75 5L8 12.25 11.25 14l-.75-5",
  check: "M8 1.75a6.25 6.25 0 1 0 0 12.5a6.25 6.25 0 0 0 0-12.5zM5.25 8.25l2 2 3.5-4",
  bolt: "M9 1.75 3.25 9H7.5L7 14.25 12.75 7H8.5z",
  briefcase: "M2.75 5h10.5a1 1 0 0 1 1 1v6.25a1 1 0 0 1-1 1H2.75a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM5.75 5V3.25a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V5M1.75 8.75h12.5",
  cap: "M8 3 1.5 6.25 8 9.5l6.5-3.25zM4.25 7.75v3.5c1 1 2.25 1.5 3.75 1.5s2.75-.5 3.75-1.5v-3.5M14.5 6.25V10",
  chevron: "m4 6 4 4 4-4",
  code: "M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5",
  eye: "M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8zM8 6a2 2 0 1 0 0 4a2 2 0 0 0 0-4z",
  grid: "M2.5 2.5h4v4h-4zM9.5 2.5h4v4h-4zM2.5 9.5h4v4h-4zM9.5 9.5h4v4h-4z",
  mail: "M3.25 3.25h9.5a1.5 1.5 0 0 1 1.5 1.5v6.5a1.5 1.5 0 0 1-1.5 1.5h-9.5a1.5 1.5 0 0 1-1.5-1.5v-6.5a1.5 1.5 0 0 1 1.5-1.5zM2.25 4.5 8 8.75l5.75-4.25",
  people: "M6 7.5a2.25 2.25 0 1 0 0-4.5a2.25 2.25 0 0 0 0 4.5zM1.75 13c0-2.25 1.75-3.5 4.25-3.5s4.25 1.25 4.25 3.5M10.75 3.25a2.25 2.25 0 0 1 0 4M12 9.75c1.5.5 2.25 1.6 2.25 3.25",
  send: "M14 2 7.25 8.75M14 2 9.75 14l-2.5-5.25L2 6.25z",
  tap: "M6.5 9.75V5.5a1.1 1.1 0 0 1 2.2 0v3l3 .7a1.5 1.5 0 0 1 1.1 1.7l-.35 1.9a1.75 1.75 0 0 1-1.7 1.45H8a2 2 0 0 1-1.6-.8L4 10.6a1 1 0 0 1 1.5-1.3zM4.25 5.75a3.4 3.4 0 1 1 6.7 0",
};

/** A small decorative line icon in the colour of the text beside it. */
export default function Icon({ name, className = "size-4" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d={lines[name]} pathLength="1" />
    </svg>
  );
}
