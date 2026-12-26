"use client";

import Icon from "./Icon";
import { Problem, SendButton, Trap } from "./ContactParts";
import useContact from "./useContact";

const field = "mt-1.5 w-full rounded-[0.625rem] border border-field bg-paper px-3.5 py-2.5 text-base font-normal transition-colors hover:border-muted";

export default function ContactForm() {
  const { status, submit, reset } = useContact();

  if (status === "sent") {
    return (
      <div role="status" className="card enter self-start p-6">
        <p className="flex items-center gap-2 text-lg font-medium">
          <Icon name="check" className="draw size-5" />
          Message sent
        </p>
        <p className="mt-1.5 text-muted">Thanks for writing. I’ll reply to the email address you gave.</p>
        <button type="button" className="btn btn-soft mt-5" onClick={reset}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card rise grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
      <label className="text-sm font-medium">
        Name
        <input className={field} name="name" autoComplete="name" maxLength={100} required />
      </label>
      <label className="text-sm font-medium">
        Email
        <input className={field} name="email" type="email" autoComplete="email" maxLength={200} required />
      </label>
      <label className="text-sm font-medium sm:col-span-2">
        Message
        <textarea className={`${field} min-h-36 resize-y`} name="message" maxLength={5000} required />
      </label>
      <Trap />
      <SendButton status={status} className="justify-self-start sm:col-span-2" />
      <Problem status={status} className="sm:col-span-2" />
    </form>
  );
}
