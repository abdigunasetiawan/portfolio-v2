import { Fragment } from "react";
import Icon from "./Icon";
import GrainPortrait from "./portrait/GrainPortrait";
import { getLanguage } from "@/text/server";

export default async function Hero() {
  const { hero } = (await getLanguage()).text;

  return (
    <section suppressHydrationWarning className="relative overflow-hidden pt-14 min-[820px]:h-[38rem] min-[820px]:pt-0">
      <div className="wrap relative z-10 flex h-full items-center">
        <div className="min-[820px]:max-w-[31rem]">
          <h1 className="max-w-[17em] text-[clamp(2.125rem,3.6vw,2.75rem)] leading-[1.12] tracking-[-0.04em]">
            {hero.headline.split(" ").map((word, index) => (
              <Fragment key={word}>
                <span className="enter inline-block" style={{ "--delay": `${index * 55}ms` }}>
                  {word}
                </span>{" "}
              </Fragment>
            ))}
          </h1>
          <p style={{ "--delay": "480ms" }} className="enter mt-5 max-w-[30rem] text-lg leading-relaxed text-pretty text-muted">
            {hero.text}
          </p>
          <p style={{ "--delay": "600ms" }} className="enter mt-8 flex gap-2.5">
            <a href="#work" className="btn btn-solid">
              {hero.work}
              <Icon name="arrow-down" className="nod nudge size-4 [--nudge:0_3px]" />
            </a>
            <a href="#contact" className="btn btn-soft">
              <Icon name="mail" className="nudge size-4 [--nudge:0_-2px]" />
              {hero.contact}
            </a>
          </p>
        </div>
      </div>
      <GrainPortrait label={hero.portrait} className="mt-10 ml-5 h-[24rem] w-full min-[820px]:absolute min-[820px]:right-0 min-[820px]:bottom-0 min-[820px]:left-[52%] min-[820px]:m-0 min-[820px]:h-[35.5rem] min-[820px]:w-[48%]" />
    </section>
  );
}
