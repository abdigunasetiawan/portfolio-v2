"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import { Problem, SendButton, Trap } from "@/components/ContactParts";
import useContact from "@/components/useContact";

const small = "min-w-0 flex-1 basis-40 rounded-full border border-field bg-paper px-4 py-2.5 text-[0.9375rem] transition-colors placeholder:text-muted hover:border-muted";

/** The contact form as the reply box at the end of the conversation. */
export default function ChatForm() {
  const { status, submit, reset } = useContact();
  const [message, setMessage] = useState("");

  if (status === "sent") {
    return (
      <>
        <p className="enter max-w-[85%] self-end rounded-3xl rounded-br-md bg-text px-5 py-3 break-words whitespace-pre-wrap text-paper">{message}</p>
        <div role="status" className="card enter w-fit rounded-3xl! rounded-bl-md! px-5 py-4" style={{ "--delay": "500ms" }}>
          <p className="flex items-center gap-2">
            <Icon name="check" className="draw size-4" />
            Got it, thanks. I’ll reply to the email address you gave.
          </p>
          <button
            type="button"
            className="link mt-2 text-sm font-medium"
            onClick={() => {
              setMessage("");
              reset();
            }}
          >
            Send another message
          </button>
        </div>
      </>
    );
  }

  return (
    <form onSubmit={submit} className="card mt-4 grid gap-3 rounded-3xl! p-3">
      <textarea
        name="message"
        aria-label="Your message"
        placeholder="Tell me what you’d like to build"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        maxLength={5000}
        required
        className="field-sizing-content max-h-80 min-h-24 w-full resize-none rounded-2xl bg-transparent px-3 py-2 text-base placeholder:text-muted"
      />
      <Trap />
      <div className="flex flex-wrap gap-2">
        <input className={small} name="name" aria-label="Your name" placeholder="Your name" autoComplete="name" maxLength={100} required />
        <input className={small} name="email" type="email" aria-label="Your email address" placeholder="Your email" autoComplete="email" maxLength={200} required />
        <SendButton status={status} className="max-sm:w-full" />
      </div>
      <Problem status={status} className="px-3 pb-2" />
    </form>
  );
}
