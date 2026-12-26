import BrandIcon from "./BrandIcon";
import { socials, whatsappWith } from "@/data/site";
import { getLanguage } from "@/text/server";

export default async function Footer() {
  const { text } = await getLanguage();

  return (
    <footer className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 pb-8 text-sm text-muted">
      <p>{text.footer}</p>
      <ul className="flex flex-wrap gap-x-5 gap-y-1">
        {socials.map((social) => (
          <li key={social.label}>
            <a className="inline-flex items-center gap-1.5 py-1 transition-colors hover:text-text" href={social.label === "WhatsApp" ? whatsappWith(text.contact.greeting) : social.href} target="_blank" rel="noopener noreferrer">
              <BrandIcon name={social.label} className="nudge size-3.5 [--nudge:0_-2px]" />
              {social.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
