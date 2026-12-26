"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import { otherProjects } from "@/data/projects";

/** Asking for the rest: the question is sent, dots appear for a moment, then the eight projects arrive. */
export default function MoreReply() {
  const [step, setStep] = useState("offer");
  const answer = useRef(null);

  useEffect(() => {
    if (step !== "typing") return;
    const timer = setTimeout(() => setStep("answered"), 900);
    return () => clearTimeout(timer);
  }, [step]);

  useEffect(() => {
    if (step === "answered") answer.current.focus({ preventScroll: true });
  }, [step]);

  if (step === "offer") {
    return (
      <button type="button" onClick={() => setStep("typing")} className="btn btn-soft self-end">
        Show me the other {otherProjects.length}
        <Icon name="send" className="nudge size-4 text-muted [--nudge:2px_-2px]" />
      </button>
    );
  }

  return (
    <>
      <p className="enter self-end rounded-3xl rounded-br-md bg-text px-5 py-3 text-paper">Show me the other {otherProjects.length}</p>
      {step === "typing" ? (
        <p role="status" className="dots enter flex w-fit gap-1.5 rounded-3xl rounded-bl-md bg-card px-5 py-4.5">
          <span className="sr-only">Loading the other projects</span>
          {[0, 1, 2].map((dot) => (
            <span key={dot} style={{ "--dot": dot }} className="size-1.5 rounded-full bg-muted" />
          ))}
        </p>
      ) : (
        <div ref={answer} tabIndex={-1} className="card enter rounded-3xl! rounded-bl-md! p-3 outline-none">
          <ul className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-4">
            {otherProjects.map((project) => {
              const href = project.demo ?? project.source;
              const Tag = href ? "a" : "div";
              return (
                <li key={project.slug}>
                  <Tag {...(href && { href, target: "_blank", rel: "noopener noreferrer" })} className="group block text-sm">
                    <span className="relative block aspect-video overflow-hidden rounded-xl bg-raised">
                      <Image src={project.image} alt="" fill sizes="(min-width: 640px) 11rem, 45vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
                    </span>
                    <span className="mt-2 block px-1">{project.name}</span>
                    {href && <span className="sr-only">(opens in a new tab)</span>}
                  </Tag>
                </li>
              );
            })}
          </ul>
          <Link href="/projects" className="link mt-4 mb-1 ml-1 inline-block text-sm font-medium">
            See the details of all of them
          </Link>
        </div>
      )}
    </>
  );
}
