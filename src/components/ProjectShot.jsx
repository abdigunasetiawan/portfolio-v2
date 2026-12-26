import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import Crumbs from "./grains/Crumbs";
import { useLanguage } from "./Language";
import ProjectLinks from "./ProjectLinks";
import { fill } from "@/text/helpers";

/** A project as a floating picture with its words centred underneath. While it is `loose` it crumbles at the edge. */
export default function ProjectShot({ project, loose, eager = false }) {
  const { text, to } = useLanguage();

  return (
    <article className="relative">
      {/* Out of the Tab order: the link under the words goes to the same page. */}
      <Link href={to(`/projects/${project.slug}`)} prefetch tabIndex={-1} className="block">
        <ViewTransition name={`shot-${project.slug}`} share="card-move" default="none">
          <div data-shot className="shot">
            <Image
              src={project.image}
              alt={project.alt ?? fill(text.browser.picture, { name: project.name })}
              fill
              sizes="(min-width: 48rem) 32rem, 92vw"
              loading={eager ? "eager" : "lazy"}
              className="object-cover object-top"
            />
          </div>
        </ViewTransition>
      </Link>
      {/* Reaches past the picture, where the grains fly to. */}
      <Crumbs active={project.slug} on={loose} className="-top-24 left-1/3 h-[34rem] w-[calc(67%+14rem)]" />
      <h2 className="mt-7 text-xl tracking-[-0.02em]">{project.name}</h2>
      <p className="mt-1 text-sm text-muted">{project.kind}</p>
      <p className="mx-auto mt-3 max-w-[27rem] text-[0.9375rem] leading-relaxed text-pretty">{project.summary}</p>
      <p className="mx-auto mt-3 max-w-[27rem] text-sm text-balance text-muted">{project.stack.join(", ")}</p>
      <ProjectLinks project={project} className="mt-3 justify-center" />
    </article>
  );
}
