import BrandIcon from "./BrandIcon";
import ContributionGrid from "./ContributionGrid";
import { getGitHub } from "@/data/github";
import { fill, locales } from "@/text/helpers";
import { getLanguage } from "@/text/server";

const profile = "https://github.com/abdigunasetiawan";

export default async function GitHub() {
  const { lang, text } = await getLanguage();
  const github = await getGitHub();
  if (!github) return null;
  const { start, counts, levels, total, latest } = github;
  const pushed = latest && new Intl.DateTimeFormat(locales[lang], { day: "numeric", month: "long", timeZone: "Asia/Jakarta" }).format(new Date(latest.pushed));

  return (
    <section suppressHydrationWarning className="wrap pt-36 text-center sm:pt-48">
      <h2 className="title rise">{fill(text.github.title, { count: total.toLocaleString(locales[lang]) })}</h2>
      <ContributionGrid start={start} counts={counts} levels={levels} />
      <p className="mt-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[0.9375rem] text-muted">
        <BrandIcon name="GitHub" className="size-4" />
        {latest ? (
          <span className="text-balance">
            {fill(text.github.push, { date: pushed })}
            <a className="link text-text" href={latest.href} target="_blank" rel="noopener noreferrer">
              {latest.name}
              <span className="sr-only">{text.newTab}</span>
            </a>
            {latest.language && fill(text.github.language, { language: latest.language })}
          </span>
        ) : (
          <a className="link text-text" href={profile} target="_blank" rel="noopener noreferrer">
            {text.github.profile}
            <span className="sr-only">{text.newTab}</span>
          </a>
        )}
      </p>
    </section>
  );
}
