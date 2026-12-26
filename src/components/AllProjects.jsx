import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import { otherProjects, projects } from "@/data/projects";
import { fill } from "@/text/helpers";
import { getLanguage } from "@/text/server";

/** Small screenshots of the other projects, overlapped like cards in a hand. They spread while the link around them is hovered. */
export function Fan({ count = otherProjects.length, className = "" }) {
  return (
    <span aria-hidden="true" className={`fan flex justify-center ${className}`}>
      {otherProjects.slice(0, count).map((project, index) => (
        <span
          key={project.slug}
          style={{ "--from-middle": index - (count - 1) / 2 }}
          className="relative -ml-10 aspect-video w-28 shrink-0 overflow-hidden rounded-lg border border-line bg-raised max-sm:-ml-[4.6rem] max-sm:w-24 first:ml-0!"
        >
          <Image src={project.image} alt="" fill sizes="7rem" className="object-cover object-top" />
        </span>
      ))}
    </span>
  );
}

/** The centred way out of Selected work. */
export default async function AllProjects({ fan = true }) {
  const { text, to } = await getLanguage();

  return (
    <Link href={to("/projects")} className="group mx-auto grid w-fit justify-items-center gap-7 px-5">
      {fan && <Fan count={5} className="py-2" />}
      <span className="inline-flex items-center gap-2 font-medium">
        {fill(text.work.all, { count: projects.length })}
        <Icon name="arrow-right" className="nudge size-4 text-muted [--nudge:4px_0] group-hover:text-text" />
      </span>
    </Link>
  );
}
