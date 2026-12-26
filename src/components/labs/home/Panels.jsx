import Image from "next/image";
import Link from "next/link";
import { Fan } from "@/components/AllProjects";
import BrandIcon from "@/components/BrandIcon";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";
import ProjectLinks from "@/components/ProjectLinks";
import { featuredProjects } from "@/components/labs/projects";
import { projects, stackCounts } from "@/data/projects";
import { whatsapp } from "@/data/site";
import MedanClock from "./MedanClock";
import SkinDemo from "./SkinDemo";

const [skin, forum, words, gift] = featuredProjects;

// [word, left, resting place without motion, time to fall, head start]. Words that share a column fall at one speed, so they never collide.
const falling = [
  ["function", "8%", "12%", "9s", "-1s"],
  ["focus", "60%", "26%", "7s", "-1.5s"],
  ["array", "32%", "44%", "8s", "-6.5s"],
  ["promise", "60%", "60%", "7s", "-5s"],
  ["const", "8%", "74%", "9s", "-5.5s"],
  ["render", "32%", "8%", "8s", "-2.5s"],
];

function Panel({ as: Tag = "div", className = "", children }) {
  return <Tag className={`rise card relative flex flex-col overflow-clip rounded-3xl! ${className}`}>{children}</Tag>;
}

function Words({ project }) {
  return (
    <div className="mt-auto p-6 sm:p-7">
      <h3 className="text-xl tracking-[-0.02em]">{project.name}</h3>
      <p className="mt-2 max-w-[54ch] text-[0.9375rem] leading-relaxed text-pretty text-muted">{project.summary}</p>
      <ProjectLinks project={project} className="mt-3" />
    </div>
  );
}

/** A screenshot that starts inside its panel and runs off the right edge. */
function Screen({ project, sizes, className = "" }) {
  return (
    <div className={`overflow-clip pt-6 pl-6 sm:pt-7 sm:pl-7 ${className}`}>
      <div className="relative h-full overflow-hidden rounded-tl-xl border-t border-l border-line">
        <Image src={project.image} alt={`Screenshot of ${project.name}`} fill sizes={sizes} className="settle object-cover object-top-left" />
      </div>
    </div>
  );
}

function Heading({ title, children }) {
  return (
    <div className="rise mx-auto mb-10 max-w-[34rem] text-center sm:mb-12">
      <h2 className="title">{title}</h2>
      <p className="mt-3 text-pretty text-muted">{children}</p>
    </div>
  );
}

/** Layout 1: uneven panels, each with something alive inside it. */
export default function Panels() {
  return (
    <>
      <section suppressHydrationWarning id="work" className="wrap scroll-mt-20 pt-28 sm:pt-36">
        <Heading title="Selected work">Four projects, from a skin condition predictor to a flower shop.</Heading>
        <ul className="grid grid-cols-1 gap-3 min-[900px]:grid-cols-12">
          <Panel as="li" className="min-[900px]:col-span-7">
            <div className="p-6 sm:p-7">
              <SkinDemo />
            </div>
            <Words project={skin} />
          </Panel>
          <Panel as="li" className="min-[900px]:col-span-5">
            <Screen project={gift} sizes="(min-width: 900px) 40rem, 100vw" className="min-h-64 flex-1" />
            <Words project={gift} />
          </Panel>
          <Panel as="li" className="min-[900px]:col-span-4">
            <div aria-hidden="true" className="@container-size relative min-h-56 flex-1 overflow-clip mask-[linear-gradient(transparent,black_15%,black_75%,transparent)]">
              {falling.map(([word, x, rest, time, wait]) => (
                <span key={word} style={{ "--x": x, "--rest": rest, "--time": time, "--wait": wait }} className="fall-word text-lg text-muted nth-[2]:text-text">
                  {word}
                </span>
              ))}
            </div>
            <Words project={words} />
          </Panel>
          <Panel as="li" className="min-[900px]:col-span-8">
            <Screen project={forum} sizes="(min-width: 900px) 46rem, 100vw" className="h-60 sm:h-80" />
            <Words project={forum} />
          </Panel>
          <Panel as="li" className="min-[900px]:col-span-12">
            <Link href="/projects" className="group flex flex-wrap items-center justify-between gap-x-10 gap-y-7 p-6 sm:p-7">
              <span className="inline-flex items-center gap-2 text-lg font-medium">
                Browse all {projects.length} projects
                <Icon name="arrow-right" className="nudge size-4 text-muted [--nudge:4px_0] group-hover:text-text" />
              </span>
              <Fan className="py-2 max-sm:mx-auto sm:pr-6" />
            </Link>
          </Panel>
        </ul>
      </section>

      <section suppressHydrationWarning id="about" className="wrap scroll-mt-20 pt-28 sm:pt-36">
        <Heading title="Self-taught, still studying">
          I’m an Information Systems student who learned to program on my own.
        </Heading>
        <div className="grid grid-cols-1 gap-3 min-[900px]:grid-cols-12">
          <Panel className="min-h-80 min-[900px]:col-span-5">
            <Image src="/abdi-outdoors.webp" alt="Abdi sitting outdoors in front of trees" fill sizes="(min-width: 900px) 29rem, 100vw" className="settle object-cover" />
          </Panel>
          <Panel className="justify-end gap-4 p-6 text-[1.0625rem] leading-relaxed text-pretty sm:p-7 min-[900px]:col-span-4">
            <p>I care most about the part people touch: pages that load fast, respond to every tap and make sense on the first visit.</p>
            <p className="text-muted">Coursework took me further back in the stack, to databases, expert systems and an Android app.</p>
          </Panel>
          <Panel className="p-6 text-center sm:p-7 min-[900px]:col-span-3">
            <MedanClock />
          </Panel>
          <Panel className="p-6 sm:p-7 min-[900px]:col-span-12">
            <h3 className="mb-5">What I build with</h3>
            <ul className="flex flex-wrap gap-2">
              {stackCounts.map(({ name }) => (
                <li key={name}>
                  <Link
                    href={`/projects?stack=${encodeURIComponent(name)}`}
                    className="flex min-h-11 items-center gap-2.5 rounded-xl border border-b-[3px] border-line bg-paper px-3.5 text-[0.9375rem] text-muted transition-[color,translate,border-width] hover:text-text active:translate-y-0.5 active:border-b"
                  >
                    <BrandIcon name={name} className="size-4" />
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </section>

      <section suppressHydrationWarning id="contact" className="wrap scroll-mt-20 py-28 sm:py-36">
        <Heading title="Have something to build?">
          Tell me what it is and when you need it, here or{" "}
          <a className="link text-text" href={whatsapp} target="_blank" rel="noopener noreferrer">
            on WhatsApp
          </a>
          .
        </Heading>
        <div className="mx-auto max-w-[40rem]">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
