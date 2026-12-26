import { ViewTransition } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BackLink, Facts, NextUp } from "@/components/DetailParts";
import Crumbs from "@/components/grains/Crumbs";
import Icon from "@/components/Icon";
import { certificates, certificatesIn } from "@/data/certificates";
import { projects } from "@/data/projects";
import { fill, locales } from "@/text/helpers";
import { getLanguage, pageMetadata } from "@/text/server";

// Every page is made at build time and its links fetch it ahead, so there is no waiting to cover with a placeholder.
export const instant = false;

export const generateStaticParams = () => certificates.map(({ slug }) => ({ slug }));

async function findCertificate(params) {
  const { slug } = await params;
  const { lang } = await getLanguage();
  const all = certificatesIn(lang);
  const index = all.findIndex((certificate) => certificate.slug === slug);
  if (index < 0) notFound();
  return { certificate: all[index], next: all[(index + 1) % all.length] };
}

export async function generateMetadata({ params }) {
  const { certificate } = await findCertificate(params);
  return pageMetadata(`/certificates/${certificate.slug}`, { title: certificate.name, description: certificate.note });
}

export default async function CertificatePage({ params }) {
  const { certificate, next } = await findCertificate(params);
  const { lang, text, to } = await getLanguage();
  const { slug, name, issuer, year, note, image, check } = certificate;
  const project = projects.find((entry) => entry.slug === certificate.project);
  const words = text.certificate;
  const day = (date) => date && new Date(date).toLocaleDateString(locales[lang], { dateStyle: "long", timeZone: "UTC" });

  return (
    <article className="overflow-x-clip">
      <div className="wrap pt-14 pb-28 text-center sm:pt-20">
        <BackLink href={to("/certificates")}>{words.back}</BackLink>
        <h1 className="title enter mx-auto mt-6 max-w-[40rem]">{name}</h1>
        <p className="mt-2 text-sm text-muted">
          {[issuer, year].filter(Boolean).join(", ")}
        </p>
        <p className="mx-auto mt-5 max-w-[36rem] leading-relaxed text-pretty">{note}</p>

        <div className="relative mx-auto mt-14 max-w-[48rem]">
          <ViewTransition name={`paper-${slug}`} share="card-move" default="none">
            {/* The whole paper, in its own proportions. */}
            <div data-shot className="shot" style={{ aspectRatio: `${image.width} / ${image.height}` }}>
              <Image src={image} alt={fill(text.certificates.picture, { name })} fill preload sizes="(min-width: 52rem) 48rem, 92vw" />
            </div>
          </ViewTransition>
          <Crumbs active={slug} className="-top-24 left-1/3 h-[calc(100%+12rem)] w-[calc(67%+14rem)]" />
        </div>

        <Facts
          className="mt-14"
          facts={[
            { label: words.date, value: day(certificate.date) },
            { label: words.until, value: day(certificate.until) },
            { label: words.number, value: certificate.number },
            { label: words.score, value: certificate.score },
            { label: words.project, value: project?.name, href: project && to(`/projects/${project.slug}`) },
          ]}
        />
        {check && (
          <a href={check} target="_blank" rel="noopener noreferrer" className="btn btn-solid mt-10">
            {text.certificates.check}
            <Icon name="arrow-up-right" className="nudge size-4 [--nudge:2px_-2px]" />
            <span className="sr-only">{text.newTab}</span>
          </a>
        )}

        <NextUp href={to(`/certificates/${next.slug}`)} label={words.next} name={next.name} image={next.image} paper />
      </div>
    </article>
  );
}
