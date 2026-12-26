"use client";

import Icon from "./Icon";
import { useLanguage } from "./Language";

/** What a contact form shows once a message is on its way. */
export default function Sent({ onAgain, delay = 0, className = "" }) {
  const { contact } = useLanguage().text;
  return (
    <div role="status" style={{ "--delay": `${delay}ms` }} className={`enter ${className}`}>
      <p className="flex items-center gap-2 text-lg">
        <Icon name="check" className="draw size-5" />
        {contact.sent}
      </p>
      <p className="mt-1.5 text-pretty text-muted">{contact.thanks}</p>
      <button type="button" className="btn btn-soft mt-5" onClick={onAgain}>
        {contact.again}
      </button>
    </div>
  );
}
