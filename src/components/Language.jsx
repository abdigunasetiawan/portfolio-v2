"use client";

import { createContext, useContext } from "react";
import { localPath } from "@/text/helpers";

const Language = createContext(null);

/** Hands the page's language and its texts to Client Components, so only one language is sent to the browser. */
export function LanguageProvider({ lang, text, children }) {
  return <Language value={{ lang, text, to: (path) => localPath(lang, path) }}>{children}</Language>;
}

export const useLanguage = () => useContext(Language);
