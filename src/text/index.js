import en from "./en";
import id from "./id";

/** All texts by language. For the server only: Client Components get theirs from useLanguage(). */
export const texts = { en, id };
export const languages = Object.keys(texts);
