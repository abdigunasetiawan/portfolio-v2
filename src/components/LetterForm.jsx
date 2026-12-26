"use client";

import { useState } from "react";
import { Problem, SendButton, Trap } from "./ContactParts";
import Envelope from "./grains/Envelope";
import { useLanguage } from "./Language";
import Sent from "./Sent";
import useContact from "./useContact";

const field = "w-full min-w-0 bg-transparent py-2.5 text-base focus:outline-none";

/** A letter standing in an envelope of grains. Sending it closes the envelope and lets the wind take it. */
export function Letter({ status, submit, reset }) {
  const { contact } = useLanguage().text;
  const [sheet, setSheet] = useState(0);
  const stage = { sending: "closed", sent: "gone" }[status] ?? "open";

  return (
    <form key={sheet} onSubmit={submit}>
      <div className="letter-scene" data-stage={stage}>
        <div className="letter-window">
          <div className="letter" inert={stage !== "open"}>
            <label className="letter-line">
              <span className="text-sm text-muted">{contact.sheet.from}</span>
              <input className={field} name="name" aria-label={contact.labels.name} autoComplete="name" maxLength={100} required />
            </label>
            <label className="letter-line">
              <span className="text-sm text-muted">{contact.sheet.reply}</span>
              <input className={field} name="email" type="email" aria-label={contact.labels.email} autoComplete="email" maxLength={200} required />
            </label>
            <label className="mt-5 block">
              <span>{contact.sheet.hello}</span>
              <textarea className="letter-body field-sizing-content mt-1 block w-full resize-none text-base focus:outline-none" name="message" aria-label={contact.labels.message} maxLength={5000} required />
            </label>
            <Trap />
          </div>
        </div>
        <Envelope stage={stage} />
        <div data-pocket className="letter-pocket">
          <SendButton status={status} className="letter-seal disabled:opacity-100!" />
        </div>
        {status === "sent" && (
          <div className="absolute inset-0 grid place-items-center px-5">
            <Sent
              delay={2200}
              className="grid max-w-[24rem] justify-items-center"
              onAgain={() => {
                setSheet(sheet + 1);
                reset();
              }}
            />
          </div>
        )}
      </div>
      <Problem status={status} className="mx-auto w-fit max-w-[34rem] px-5 text-left" />
    </form>
  );
}

/** The contact form. */
export default function LetterForm() {
  return <Letter {...useContact()} />;
}
