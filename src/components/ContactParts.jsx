"use client";

import Icon from "./Icon";
import { useLanguage } from "./Language";
import { whatsappWith } from "@/data/site";

/** Hidden from people. Bots fill it in, and the contact route then drops the message. */
export function Trap() {
  return (
    <div className="hidden" aria-hidden="true">
      <label>
        Leave this empty
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function SendButton({ status, className = "" }) {
  const { contact } = useLanguage().text;
  return (
    <button type="submit" disabled={status === "sending"} className={`btn btn-solid disabled:opacity-60 ${className}`}>
      {status === "sending" ? contact.sending : contact.send}
      <Icon name="send" className={`size-4 ${status === "sending" ? "fly" : "nudge [--nudge:2px_-2px]"}`} />
    </button>
  );
}

export function Problem({ status, className = "" }) {
  const { contact } = useLanguage().text;
  return (
    <div role="alert" className={`flex gap-2 text-[0.9375rem] empty:hidden ${className}`}>
      {(status === "invalid" || status === "failed") && <Icon name="alert" className="enter mt-1 size-4" />}
      {status === "invalid" && <p>{contact.invalid}</p>}
      {status === "failed" && (
        <p>
          {contact.failed}
          <a className="link" href={whatsappWith(contact.greeting)} target="_blank" rel="noopener noreferrer">
            {contact.failedLink}
          </a>
          .
        </p>
      )}
    </div>
  );
}
