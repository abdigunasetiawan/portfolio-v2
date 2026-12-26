"use client";

import Link from "next/link";
import BrandIcon from "./BrandIcon";
import Icon from "./Icon";
import { useLanguage } from "./Language";

export default function ProjectLinks({ project, className = "" }) {
  const { text, to } = useLanguage();
  return (
    <p className={`flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium ${className}`}>
      <Link className="group inline-flex items-center gap-1.5 py-1" href={to(`/projects/${project.slug}`)}>
        <span className="link group-hover:decoration-current">{text.links.details}</span>
        <Icon name="arrow-right" className="nudge size-3.5 text-muted group-hover:text-text" />
        <span className="sr-only">: {project.name}</span>
      </Link>
      {project.demo && (
        <a className="group inline-flex items-center gap-1.5 py-1" href={project.demo} target="_blank" rel="noopener noreferrer">
          <span className="link group-hover:decoration-current">{text.links.demo}</span>
          <Icon name="arrow-up-right" className="nudge size-3.5 [--nudge:2px_-2px] text-muted group-hover:text-text" />
          <span className="sr-only">: {project.name}{text.newTab}</span>
        </a>
      )}
      {project.download && (
        <a className="group inline-flex items-center gap-1.5 py-1" href={project.download} target="_blank" rel="noopener noreferrer">
          <Icon name="arrow-down" className="nudge size-3.5 [--nudge:0_2px] text-muted group-hover:text-text" />
          <span className="link group-hover:decoration-current">{text.links.download}</span>
          <span className="sr-only">: {project.name}{text.newTab}</span>
        </a>
      )}
      {project.source && (
        <a className="group inline-flex items-center gap-1.5 py-1" href={project.source} target="_blank" rel="noopener noreferrer">
          <BrandIcon name="GitHub" className="size-3.5 text-muted transition-colors group-hover:text-text" />
          <span className="link group-hover:decoration-current">{text.links.source}</span>
          <span className="sr-only">: {project.name}{text.newTab}</span>
        </a>
      )}
    </p>
  );
}
