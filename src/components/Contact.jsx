import LetterForm from "./LetterForm";
import { whatsappWith } from "@/data/site";
import { getLanguage } from "@/text/server";

export default async function Contact() {
  const { contact } = (await getLanguage()).text;

  return (
    <section suppressHydrationWarning id="contact" className="scroll-mt-28 overflow-x-clip pt-36 pb-24 text-center sm:pt-48 sm:pb-32">
      <h2 className="title rise mb-10 px-5">{contact.title}</h2>
      <LetterForm />
      <p className="mt-4 px-5 text-[0.9375rem] text-muted">
        {contact.or}
        <a className="link text-text" href={whatsappWith(contact.greeting)} target="_blank" rel="noopener noreferrer">
          {contact.chat}
        </a>
        .
      </p>
    </section>
  );
}
