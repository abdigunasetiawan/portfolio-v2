"use client";

/** A script that runs while the page is being read, before it is first shown. React warns about scripts it renders in the browser, where they never run, unless they are plain text. */
export default function InlineScript({ code }) {
  return <script type={typeof window === "undefined" ? "text/javascript" : "text/plain"} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: code }} />;
}
