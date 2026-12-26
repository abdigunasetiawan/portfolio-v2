// How dates and numbers are written.
export const locales = { en: "en-GB", id: "id-ID" };

/** Remembers the language a visitor picked, for proxy.js. */
export const languageCookie = "language";

/** Puts values into a line: fill("{count} on {day}", { count: 3, day: "Monday" }). */
export const fill = (line, values) => line.replace(/\{(\w+)\}/g, (_, key) => values[key]);

/** English lives at the plain address and Indonesian under /id. */
export const localPath = (lang, path) => (lang === "en" ? path : `/${lang}${path}`.replace(/\/(?=#|\?|$)/, ""));

/** The address without its language. next.config rewrites "/" to "/en", so the server can see either. */
export const plainPath = (path) => path.replace(/^\/(en|id)(?=\/|$)/, "") || "/";

/** A project with its words translated where there is a translation. */
export const translate = (project, text) => ({ ...project, ...text.projects[project.slug] });
