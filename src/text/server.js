import { lang } from "next/root-params";
import { languages, texts } from ".";
import { localPath } from "./helpers";
import { site } from "@/data/site";

/** The language of the page being rendered, for Server Components. Client Components use useLanguage(). */
export async function getLanguage() {
  const asked = await lang();
  const current = asked in texts ? asked : "en";
  return { lang: current, text: texts[current], to: (path) => localPath(current, path) };
}

/** Everything search engines and link previews need to know about a page, with its twin in the other language. */
export async function pageMetadata(path, words) {
  const { lang, to } = await getLanguage();
  const { title, description } = words;
  return {
    title,
    description,
    alternates: {
      canonical: to(path),
      languages: { ...Object.fromEntries(languages.map((other) => [other, localPath(other, path)])), "x-default": path },
    },
    openGraph: {
      type: "website",
      url: to(path),
      siteName: site.name,
      title: title.absolute ?? title,
      description,
      locale: { en: "en_US", id: "id_ID" }[lang],
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}, front-end web developer in Medan` }],
    },
  };
}
