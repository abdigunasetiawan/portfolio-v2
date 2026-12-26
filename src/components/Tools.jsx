"use client";

import Link from "next/link";
import BrandIcon from "./BrandIcon";
import { useLanguage } from "./Language";
import { stackCounts } from "@/data/projects";

/** Everything the projects are built with, in centred rows. Each one opens the projects that use it. */
export default function Tools({ className = "" }) {
  const { text, to } = useLanguage();

  return (
    <ul aria-label={text.about.tools} className={`mx-auto flex max-w-[44rem] flex-wrap justify-center gap-x-6 gap-y-2 ${className}`}>
      {stackCounts.map(({ name }, index) => (
        <li key={name} className="rise">
          <Link href={to(`/projects?stack=${encodeURIComponent(name)}`)} className="flex items-center gap-2 py-1.5 text-[0.9375rem] text-muted transition-colors hover:text-text">
            <span style={{ "--turn": index }} className="glint">
              <BrandIcon name={name} className="size-4" />
            </span>
            {name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
