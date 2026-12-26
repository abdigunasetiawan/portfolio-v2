import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";

// What the pages of a single project and a single certificate share.

export function BackLink({ href, children }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-1.5 py-1 text-sm text-muted transition-colors hover:text-text">
      <Icon name="arrow-left" className="nudge size-3.5 [--nudge:-3px_0]" />
      {children}
    </Link>
  );
}

/** Small labelled facts in a centred row. Facts without a value are left out. */
export function Facts({ facts, className = "" }) {
  const known = facts.filter(({ value }) => value);
  if (!known.length) return null;
  return (
    <dl className={`flex flex-wrap justify-center gap-x-12 gap-y-6 text-[0.9375rem] ${className}`}>
      {known.map(({ label, value, href }) => (
        <div key={label} className="max-w-[20rem]">
          <dt className="text-sm text-muted">{label}</dt>
          <dd className="mt-1 text-balance">
            {href ? (
              <Link href={href} className="link">
                {value}
              </Link>
            ) : (
              value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** The way on at the end of a page: a small picture of the next one and its name. */
export function NextUp({ href, label, name, image, paper = false }) {
  return (
    <Link href={href} prefetch className="group mx-auto mt-32 block w-fit px-5 sm:mt-40">
      <span className={`shot mx-auto block w-56 ${paper ? "shot-paper" : ""}`}>
        <Image src={image} alt="" fill sizes="14rem" className="object-cover object-top" />
      </span>
      <span className="mt-6 block text-sm text-muted">{label}</span>
      {/* The arrow is part of the line, so it stays beside the last word of a long name. */}
      <span className="mt-1 block max-w-[24rem] text-xl tracking-[-0.02em] text-balance">
        {name}
        {"\u00a0"}
        <Icon name="arrow-right" className="nudge inline size-4 text-muted [--nudge:4px_0] group-hover:text-text" />
      </span>
    </Link>
  );
}
