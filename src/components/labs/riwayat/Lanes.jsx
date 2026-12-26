import Stream from "./Stream";

// The stretch of time shown, in years.
const START = 2024.75;
const END = 2027;
const place = (year) => Math.max(0, (year - START) / (END - START));

/** Every entry is a stream of grains on the same scale of time, so its length shows how long it lasted. */
export default function Lanes({ entries }) {
  return (
    <div className="mx-auto mt-12 max-w-[56rem]">
      <ol className="grid gap-9">
        {entries.map(({ id, role, place: where, period, note, span: [from, to] }) => (
          <li key={id}>
            <div className="rise">
              <h4 className="text-[clamp(1.25rem,2.6vw,1.75rem)] leading-tight tracking-[-0.03em] text-balance">{role}</h4>
              <p className="mt-1.5 text-[0.9375rem] text-muted">
                {where}
                <span className="max-sm:hidden"> · </span>
                <span className="max-sm:block">{period}</span>
              </p>
              <p className="mx-auto mt-1.5 max-w-[34rem] text-[0.9375rem] text-pretty text-muted">{note}</p>
            </div>
            <Stream from={from === null ? 0 : place(from)} to={to === null ? 1 : place(to)} className="mt-2 h-16 w-full" />
          </li>
        ))}
      </ol>
      <div aria-hidden="true" className="relative mt-1 h-6 border-t border-line text-sm text-muted tabular-nums">
        {[2025, 2026].map((year) => (
          <span key={year} className="absolute top-0 border-l border-field pt-1 pl-2 leading-none" style={{ left: `${place(year) * 100}%` }}>
            {year}
          </span>
        ))}
      </div>
    </div>
  );
}
