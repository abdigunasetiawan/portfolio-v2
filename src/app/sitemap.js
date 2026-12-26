import { certificates } from "@/data/certificates";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { languages } from "@/text";
import { localPath } from "@/text/helpers";

export default function sitemap() {
  const address = (lang, path) => `${site.url}${localPath(lang, path)}`;
  return [
    { path: "/", priority: 1 },
    { path: "/projects", priority: 0.8 },
    ...projects.map(({ slug }) => ({ path: `/projects/${slug}`, priority: 0.6 })),
    { path: "/certificates", priority: 0.6 },
    ...certificates.map(({ slug }) => ({ path: `/certificates/${slug}`, priority: 0.4 })),
  ].flatMap(({ path, priority }) =>
    languages.map((lang) => ({
      url: address(lang, path),
      changeFrequency: "monthly",
      priority,
      alternates: { languages: Object.fromEntries(languages.map((other) => [other, address(other, path)])) },
    })),
  );
}
