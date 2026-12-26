"use client";

import { useState } from "react";
import GrainIcon from "@/components/grains/GrainIcon";
import Icon from "@/components/Icon";
import { Problem, SendButton, Trap } from "@/components/ContactParts";
import { useLanguage } from "@/components/Language";
import Sent from "@/components/Sent";
import useAutoplay from "@/components/useAutoplay";
import useContact from "./usePretendContact";
import { socials, whatsappWith } from "@/data/site";
import { words } from "./words";

const names = ["WhatsApp", "Email", "LinkedIn", "Instagram", "Discord"];
const field = "mt-1.5 w-full rounded-[0.625rem] border border-field bg-paper px-3.5 py-2.5 text-base transition-colors hover:border-muted";

function EmailForm() {
  const { contact } = useLanguage().text;
  const { status, submit, reset } = useContact();

  if (status === "sent") return <Sent onAgain={reset} className="px-1 pt-1 pb-6" />;
  return (
    <form onSubmit={submit} className="grid gap-4 px-1 pt-1 pb-6 sm:grid-cols-2">
      <label className="text-sm">
        {contact.labels.name}
        <input className={field} name="name" autoComplete="name" maxLength={100} required />
      </label>
      <label className="text-sm">
        {contact.labels.email}
        <input className={field} name="email" type="email" autoComplete="email" maxLength={200} required />
      </label>
      <label className="text-sm sm:col-span-2">
        {contact.labels.message}
        <textarea className={`${field} field-sizing-content max-h-72 min-h-28 resize-none`} name="message" maxLength={5000} required />
      </label>
      <Trap />
      <SendButton status={status} className="justify-self-start sm:col-span-2" />
      <Problem status={status} className="sm:col-span-2" />
    </form>
  );
}

/** Places to talk, one under another, with the mark of the current one in grains beside them. The page ends the way the hero begins. */
export default function Channels() {
  const { lang, text } = useLanguage();
  const notes = words[lang].channels;
  const { ref, index, setIndex, stop } = useAutoplay(names.length, 3.5);
  const [open, setOpen] = useState(false);

  function toggle() {
    stop();
    setIndex(names.indexOf("Email"));
    setOpen(!open);
  }

  return (
    <section suppressHydrationWarning className="wrap overflow-x-clip">
      <div ref={ref} className="grid items-center gap-x-16 gap-y-8 min-[820px]:grid-cols-[1.25fr_1fr]">
        <GrainIcon name={names[index] === "Email" ? "mail" : names[index]} className="h-56 w-full min-[820px]:order-2 min-[820px]:h-[26rem]" />
        <div>
          <h3 className="title rise mb-6">{text.contact.title}</h3>
          <ul className="border-t border-line">
            {names.map((name, i) => {
              const words = (
                <>
                  <span className="text-xl tracking-[-0.02em]">{name}</span>
                  <span className="text-[0.9375rem] max-sm:col-start-1 max-sm:row-start-2">{notes[name]}</span>
                </>
              );
              const point = { onPointerEnter: () => !open && setIndex(i), onFocus: () => !open && setIndex(i) };
              return (
                <li key={name} data-active={index === i} className="border-b border-line">
                  {name === "Email" ? (
                    <>
                      <button type="button" aria-expanded={open} aria-controls="email-form" onClick={toggle} className="channel" {...point}>
                        {words}
                        <Icon name="chevron" className={`size-4 transition-[rotate] duration-300 max-sm:row-span-2 max-sm:row-start-1 max-sm:col-start-2 ${open ? "rotate-180" : ""}`} />
                      </button>
                      <div id="email-form" className="unfold" data-open={open}>
                        <div>
                          <EmailForm />
                        </div>
                      </div>
                    </>
                  ) : (
                    <a className="channel" href={name === "WhatsApp" ? whatsappWith(text.contact.greeting) : socials.find(({ label }) => label === name).href} target="_blank" rel="noopener noreferrer" {...point}>
                      {words}
                      <Icon name="arrow-up-right" className="nudge size-4 [--nudge:2px_-2px] max-sm:col-start-2 max-sm:row-span-2 max-sm:row-start-1" />
                      <span className="sr-only">{text.newTab}</span>
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
