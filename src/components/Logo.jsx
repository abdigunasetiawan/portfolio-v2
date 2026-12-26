// Left edge, top and height of each bar, as percentages of the square.
const bars = [
  [0, 0.64, 79.16],
  [27.66, 20.84, 79.16],
  [55.32, 0.64, 79.16],
  [82.98, 22.84, 77.16],
];

/** The four-bar mark, same shape as public/favicon.svg. Takes the colour of the text around it.
    Plain elements instead of an SVG, because browsers can move those without redrawing them. */
export default function Logo({ className }) {
  return (
    <span aria-hidden="true" className={`logo relative block ${className}`}>
      {bars.map(([left, top, height], index) => (
        <span key={left} className="absolute w-[17.02%] rounded-full bg-current" style={{ "--bar": index, left: `${left}%`, top: `${top}%`, height: `${height}%` }} />
      ))}
    </span>
  );
}
