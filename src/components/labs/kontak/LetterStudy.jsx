"use client";

import { useLanguage } from "@/components/Language";
import { Letter } from "@/components/LetterForm";
import usePretendContact from "./usePretendContact";

/** The letter from the homepage, without sending anything. */
export default function LetterStudy() {
  const { contact } = useLanguage().text;
  return (
    <section suppressHydrationWarning className="overflow-x-clip text-center">
      <h3 className="title rise mb-10 px-5">{contact.title}</h3>
      <Letter {...usePretendContact()} />
    </section>
  );
}
