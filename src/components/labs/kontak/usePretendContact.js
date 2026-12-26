"use client";

import { useState } from "react";

/** Stands in for useContact on the comparison page: nothing is sent, so the designs can be tried without email keys. */
export default function usePretendContact() {
  const [status, setStatus] = useState("idle");

  function submit(event) {
    event.preventDefault();
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 900);
  }

  return { status, submit, reset: () => setStatus("idle") };
}
