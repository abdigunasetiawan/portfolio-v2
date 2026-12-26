import GrainIcon from "@/components/grains/GrainIcon";

/** Name badges on straps, one for each entry. Side by side on wide screens, one below another on smaller ones. */
export default function Badges({ entries }) {
  return (
    <ol className="badges">
      {entries.map(({ id, icon, role, place, period, note }, index) => (
        <li key={id} style={{ "--badge": index }}>
          <div className="badge">
            <span aria-hidden="true" className="badge-strap" />
            <div className="badge-card card">
              <span aria-hidden="true" className="badge-slot" />
              <GrainIcon name={icon} className="mx-auto mt-3 h-28 w-full" />
              <h4 className="mt-3 text-xl leading-tight tracking-[-0.025em] text-balance">{role}</h4>
              <p className="mt-1.5 text-[0.9375rem] text-balance">{place}</p>
              <p className="mt-3 text-sm leading-relaxed text-pretty text-muted">{note}</p>
              <p className="mt-auto pt-5 text-sm text-muted tabular-nums">{period}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
