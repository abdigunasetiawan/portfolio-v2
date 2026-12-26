"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import BrandIcon from "@/components/BrandIcon";
import Icon from "@/components/Icon";
import { Problem, SendButton, Trap } from "@/components/ContactParts";
import { useLanguage } from "@/components/Language";
import Sent from "@/components/Sent";
import useContact from "./usePretendContact";
import { whatsappWith } from "@/data/site";
import Outline from "./Outline";
import { words } from "./words";

const small = "w-full min-w-0 rounded-[0.625rem] border border-field bg-paper px-3.5 py-2.5 text-base transition-colors placeholder:text-muted hover:border-muted";

/** Types one example after another into the empty box, and holds still while the visitor is in it. */
function useExamples(ref, examples) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let which = 0;
    let letters = examples[0].length;
    let hold = 40;
    let step = -1;
    const timer = setInterval(() => {
      const box = ref.current;
      if (!box || document.hidden) return;
      if (box.value || document.activeElement === box) {
        if (letters !== examples[which].length) {
          letters = examples[which].length;
          box.placeholder = examples[which];
        }
        step = -1;
        hold = 40;
        return;
      }
      if (hold-- > 0) return;
      letters += step * (step < 0 ? 2 : 1);
      if (letters <= 0) {
        which = (which + 1) % examples.length;
        [letters, step, hold] = [0, 1, 4];
      } else if (letters >= examples[which].length) {
        [letters, step, hold] = [examples[which].length, -1, 45];
      }
      // Never quite empty, so the box keeps its height.
      box.placeholder = examples[which].slice(0, letters) || " ";
    }, 55);
    return () => clearInterval(timer);
  }, [ref, examples]);
}

/** One box to write in. The message goes to WhatsApp as it is, or by email with a name and an address. */
export default function Composer() {
  const { lang, text } = useLanguage();
  const { contact } = text;
  const { box } = words[lang];
  const { status, submit, reset } = useContact();
  const [message, setMessage] = useState("");
  const [via, setVia] = useState("whatsapp");
  const [focused, setFocused] = useState(false);
  const area = useRef(null);
  const byEmail = via === "email";
  const live = useMemo(() => ({ letters: message.length, focused, busy: status === "sending" }), [message.length, focused, status]);
  useExamples(area, box.examples);

  function send(event) {
    if (byEmail) return submit(event);
    event.preventDefault();
    window.open(whatsappWith(`${contact.greeting}, ${message.trim()}`), "_blank", "noopener,noreferrer");
  }

  return (
    <section suppressHydrationWarning className="wrap overflow-x-clip pb-14 text-center">
      <h3 className="title rise mb-12">{contact.title}</h3>
      <div className="relative mx-auto max-w-[42rem]">
        <Outline live={live} />
        <div className="relative rounded-3xl bg-card p-3 text-left">
          {status === "sent" ? (
            <Sent
              className="p-4"
              onAgain={() => {
                setMessage("");
                reset();
              }}
            />
          ) : (
            <form onSubmit={send}>
              <textarea
                ref={area}
                name="message"
                aria-label={contact.labels.message}
                placeholder={box.examples[0]}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                maxLength={5000}
                required
                className="field-sizing-content block max-h-80 min-h-32 w-full resize-none rounded-2xl bg-transparent px-3 py-2.5 text-lg leading-relaxed placeholder:text-muted focus:outline-none"
              />
              <div className="unfold" data-open={byEmail}>
                <div>
                  {/* Only asked for by email. Disabled fields are neither checked nor sent. */}
                  <fieldset disabled={!byEmail} className="grid gap-2 p-1 pt-3 sm:grid-cols-2">
                    <input className={small} name="name" aria-label={contact.labels.name} placeholder={contact.labels.name} autoComplete="name" maxLength={100} required />
                    <input className={small} name="email" type="email" aria-label={contact.labels.email} placeholder={contact.labels.email} autoComplete="email" maxLength={200} required />
                  </fieldset>
                </div>
              </div>
              <Trap />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 p-1">
                <fieldset className="flex items-center">
                  <legend className="sr-only">{box.via}</legend>
                  {["whatsapp", "email"].map((way) => (
                    <label key={way} className="flex min-h-10.5 cursor-pointer items-center gap-2 rounded-full px-3.5 text-[0.9375rem] text-muted transition-colors hover:text-text has-checked:bg-raised has-checked:text-text has-focus-visible:outline-2 has-focus-visible:outline-text">
                      <input type="radio" name="via" value={way} checked={via === way} onChange={() => setVia(way)} className="sr-only" />
                      {way === "whatsapp" ? <BrandIcon name="WhatsApp" className="size-4" /> : <Icon name="mail" />}
                      {box[way]}
                    </label>
                  ))}
                </fieldset>
                {byEmail ? (
                  <SendButton status={status} className="max-sm:w-full" />
                ) : (
                  <button type="submit" className="btn btn-solid max-sm:w-full">
                    {box.open}
                    <Icon name="arrow-up-right" className="nudge size-4 [--nudge:2px_-2px]" />
                    <span className="sr-only">{text.newTab}</span>
                  </button>
                )}
              </div>
              <Problem status={byEmail ? status : "idle"} className="px-3 pt-2 pb-2" />
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
