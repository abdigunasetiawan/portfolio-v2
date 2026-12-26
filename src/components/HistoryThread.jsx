import Falling from "./grains/Falling";
import Icon from "./Icon";
import { getLanguage } from "@/text/server";

/** A thread of falling grains with a stop for every entry. On wide screens the entries take turns left and right of it. */
export default async function HistoryThread({ entries }) {
  const { text } = await getLanguage();

  return (
    <div className="relative mx-auto mt-10 max-w-[60rem] pt-14 pb-28">
      <Falling />
      <ol className="grid gap-14 md:gap-10">
        {entries.map(({ id, icon, role, place, period, note, site }, index) => (
          <li key={id} className="thread-stop">
            <span data-knot className="grid size-14 place-items-center self-start text-text">
              <Icon name={icon} className="size-5" />
            </span>
            <div className={`rise pt-1.5 text-left ${index % 2 ? "" : "md:text-right"}`}>
              <p className="text-sm text-muted tabular-nums">{period}</p>
              <h3 className="mt-1 text-[clamp(1.25rem,2.4vw,1.625rem)] leading-tight tracking-[-0.03em] text-balance">{role}</h3>
              <p className="mt-1 text-[0.9375rem]">{place}</p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-pretty text-muted">{note}</p>
              {site && (
                <a className="group mt-2 inline-flex items-center gap-1.5 py-1 text-[0.9375rem]" href={site.href} target="_blank" rel="noopener noreferrer">
                  <span className="link group-hover:decoration-current">{text.links.demo}</span>
                  <Icon name="arrow-up-right" className="nudge size-3.5 [--nudge:2px_-2px] text-muted group-hover:text-text" />
                  <span className="sr-only">
                    : {site.name}
                    {text.newTab}
                  </span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
