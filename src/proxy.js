import { NextResponse } from "next/server";
import { languageCookie, localPath } from "@/text/helpers";

/** The first language in the browser's list that the site has: "ja, id;q=0.8, en;q=0.5" gives "id". */
function browserLanguage(header) {
  const wanted = (header ?? "")
    .split(",")
    .map((entry) => {
      const [tag, ...options] = entry.trim().toLowerCase().split(";");
      const quality = options.map((option) => option.trim()).find((option) => option.startsWith("q="));
      return { language: tag.split("-")[0], quality: quality ? Number(quality.slice(2)) : 1 };
    })
    .filter(({ language, quality }) => (language === "id" || language === "en") && quality > 0)
    .sort((a, b) => b.quality - a.quality);
  return wanted[0]?.language ?? "en";
}

/**
 * The addresses without a language open in the visitor's own: the one they chose before, or else their browser's.
 * Addresses under /id are never redirected, so a link someone shares opens in the language it was shared in.
 */
export function proxy(request) {
  const chosen = request.cookies.get(languageCookie)?.value;
  const language = chosen === "id" || chosen === "en" ? chosen : browserLanguage(request.headers.get("accept-language"));
  if (language === "en") return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = localPath(language, url.pathname);
  return NextResponse.redirect(url);
}

// Only whole page loads. Links inside the site already know their language, and a prefetched redirect would send
// someone who picks English straight back to Indonesian.
export const config = {
  matcher: [
    { source: "/", missing: [{ type: "header", key: "rsc" }] },
    { source: "/projects", missing: [{ type: "header", key: "rsc" }] },
    // No dots: the screenshots in public/projects have addresses like these too.
    { source: "/projects/:slug([^/.]+)", missing: [{ type: "header", key: "rsc" }] },
    { source: "/certificates", missing: [{ type: "header", key: "rsc" }] },
    { source: "/certificates/:slug([^/.]+)", missing: [{ type: "header", key: "rsc" }] },
  ],
};
