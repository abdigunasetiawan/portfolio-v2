"use client";

import { useState } from "react";

/** Sends a form's name, email and message to the contact route and reports how it went. */
export default function useContact() {
  const [status, setStatus] = useState("idle");

  async function submit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(response.ok ? "sent" : response.status === 400 ? "invalid" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  return { status, submit, reset: () => setStatus("idle") };
}
