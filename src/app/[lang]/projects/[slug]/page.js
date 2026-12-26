import { ViewTransition } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import BrandIcon from "@/components/BrandIcon";
import { BackLink, Facts, NextUp } from "@/components/DetailParts";
import Crumbs from "@/components/grains/Crumbs";
import Icon from "@/components/Icon";
import ProjectPoints from "@/components/ProjectPoints";
import ProjectStack from "@/components/ProjectStack";
import { certificatesIn } from "@/data/certificates";
import { detailsIn } from "@/data/projectDetails";
import { projects } from "@/data/projects";
import { fill, translate } from "@/text/helpers";
import { getLanguage, pageMetadata } from "@/text/server";

// Every page is made at build time and its links fetch it ahead, so there is no waiting to cover with a placeholder.
export const instant = false;

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

async function findProject(params) {
  const { slug } = await params;
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) notFound();
  return { project: projects[index], next: projects[(index + 1) % projects.length] };
}

export async function generateMetadata({ params }) {
  const { project } = await findProject(params);
  const { text } = await getLanguage();
  const { slug, name, summary } = translate(project, text);
  return pageMetadata(`/projects/${slug}`, { title: name, description: summary });
}

export default async function ProjectPage({ params }) {
  const found = await findProject(params);
  const { lang, text, to } = await getLanguage();
  const project = translate(found.project, text);
  const { year, points } = detailsIn(project.slug, lang);
  const certificate = certificatesIn(lang).find((entry) => entry.project === project.slug);
  const links = [
    { href: project.demo, label: text.links.demo, icon: <Icon name="arrow-up-right" className="nudge size-4 [--nudge:2px_-2px]" /> },
    { href: project.download, label: text.links.download, icon: <Icon name="arrow-down" className="nudge size-4 [--nudge:0_2px]" /> },
    { href: project.source, label: text.links.source, icon: <BrandIcon name="GitHub" /> },
  ].filter(({ href }) => href);

  return (
    <article className="overflow-x-clip">
      <div className="wrap pt-14 pb-28 text-center sm:pt-20">
        <BackLink href={to("/projects")}>{text.browser.title}</BackLink>
        <h1 className="title enter mt-6">{project.name}</h1>
        <p className="mt-2 text-sm text-muted">{project.kind}</p>
        <p className="mx-auto mt-5 max-w-[36rem] leading-relaxed text-pretty">{project.summary}</p>
        {links.length > 0 && (
          <p className="mt-7 flex flex-wrap justify-center gap-2.5">
            {links.map(({ href, label, icon }, index) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={`btn ${index ? "btn-soft" : "btn-solid"}`}>
                {label}
                {icon}
                <span className="sr-only">{text.newTab}</span>
              </a>
            ))}
          </p>
        )}

        <div className="relative mx-auto mt-14 max-w-[56rem]">
          <ViewTransition name={`shot-${project.slug}`} share="card-move" default="none">
            <div data-shot className="shot">
              <Image
                src={project.image}
                alt={project.alt ?? fill(text.browser.picture, { name: project.name })}
                fill
                preload
                sizes="(min-width: 60rem) 56rem, 92vw"
                className="object-cover object-top"
              />
            </div>
          </ViewTransition>
          <Crumbs active={project.slug} className="-top-24 left-1/3 h-[calc(100%+12rem)] w-[calc(67%+14rem)]" />
        </div>

        <Facts
          className="mt-14"
          facts={[
            { label: text.project.year, value: year },
            { label: text.project.certificate, value: certificate?.name, href: certificate && to(`/certificates/${certificate.slug}`) },
          ]}
        />

        {points.length > 0 && (
          <section suppressHydrationWarning className="pt-28 sm:pt-36">
            <h2 className="title rise">{text.project.points}</h2>
            <ProjectPoints points={points} />
          </section>
        )}

        <section suppressHydrationWarning className="pt-28 sm:pt-36">
          <h2 className="title rise mb-4">{text.project.stack}</h2>
          <ProjectStack stack={project.stack} />
        </section>

        <NextUp href={to(`/projects/${found.next.slug}`)} label={text.project.next} name={found.next.name} image={found.next.image} />
      </div>
    </article>
  );
}
