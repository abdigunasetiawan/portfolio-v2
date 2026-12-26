import Image from "next/image";
import Link from "next/link";
import BrandIcon from "@/components/BrandIcon";
import Logo from "@/components/Logo";
import ProjectLinks from "@/components/ProjectLinks";
import { featuredProjects } from "@/components/labs/projects";
import { stackCounts } from "@/data/projects";
import { whatsapp } from "@/data/site";
import ChatForm from "./ChatForm";
import MoreReply from "./MoreReply";

const Question = ({ children }) => (
  <h2 className="say-right mb-5 max-w-[85%] self-end rounded-3xl rounded-br-md bg-text px-5 py-3 text-lg tracking-[-0.01em] text-paper sm:text-xl">{children}</h2>
);

const Reply = ({ className = "", children }) => (
  <div className={`say-left card w-fit max-w-[92%] rounded-3xl! rounded-bl-md! px-5 py-3.5 leading-relaxed text-pretty sm:max-w-[80%] ${className}`}>{children}</div>
);

/** One question and its answers. The logo sits beside the last answer, the way a chat shows who is talking. */
function Exchange({ id, question, children }) {
  return (
    <section suppressHydrationWarning id={id} className="flex scroll-mt-28 flex-col">
      <Question>{question}</Question>
      <div className="grid grid-cols-[1fr] gap-x-3 sm:grid-cols-[2.25rem_1fr]">
        <span aria-hidden="true" className="sticky bottom-20 grid size-9 place-items-center self-end rounded-full border border-line bg-card max-sm:hidden">
          <Logo className="size-4" />
        </span>
        <div className="flex min-w-0 flex-col gap-2.5">{children}</div>
      </div>
    </section>
  );
}

/** Layout 3: the page after the hero is a conversation, and the contact form is its reply box. */
export default function Conversation() {
  return (
    <div className="mx-auto grid w-full max-w-[56rem] gap-24 px-5 py-28 sm:gap-32 sm:py-36">
      <Exchange id="work" question="What have you built?">
        <Reply>Twelve projects so far. These four say the most about how I work.</Reply>
        {featuredProjects.map((project, index) => (
          <article
            key={project.slug}
            className={`say-left card w-full overflow-clip rounded-3xl! rounded-bl-md! p-2 ${index % 3 === 0 ? "sm:max-w-[46rem]" : "sm:max-w-[34rem]"}`}
          >
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="group relative block aspect-video overflow-hidden rounded-[1.125rem] bg-raised">
              <Image
                src={project.image}
                alt={`Screenshot of ${project.name}`}
                fill
                sizes="(min-width: 640px) 45rem, 100vw"
                className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <div className="px-3 pt-4 pb-3">
              <h3 className="text-lg tracking-[-0.01em]">{project.name}</h3>
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-pretty text-muted">{project.summary}</p>
              <ProjectLinks project={project} className="mt-2" />
            </div>
          </article>
        ))}
        <MoreReply />
      </Exchange>

      <Exchange id="about" question="Who am I talking to?">
        <div className="say-left relative aspect-square w-56 overflow-hidden rounded-3xl rounded-bl-md sm:w-72">
          <Image src="/abdi-outdoors.webp" alt="Abdi sitting outdoors in front of trees" fill sizes="18rem" className="object-cover" />
        </div>
        <Reply>I’m Abdi. I study Information Systems in Medan, and I learned to program on my own.</Reply>
        <Reply>I care most about the part people touch: pages that load fast, respond to every tap and make sense on the first visit.</Reply>
      </Exchange>

      <Exchange question="What do you build with?">
        <Reply>Mostly React and Next.js. Pick one to see where I used it.</Reply>
        <Reply className="sm:max-w-[40rem]!">
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {stackCounts.map(({ name }) => (
              <li key={name}>
                <Link href={`/projects?stack=${encodeURIComponent(name)}`} className="flex items-center gap-2 py-1.5 text-[0.9375rem] text-muted transition-colors hover:text-text">
                  <BrandIcon name={name} className="size-4" />
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </Reply>
      </Exchange>

      <Exchange id="contact" question="Can you build something for me?">
        <Reply>
          Tell me what it is and when you need it. If you’d rather talk on WhatsApp,{" "}
          <a className="link" href={whatsapp} target="_blank" rel="noopener noreferrer">
            I’m there too
          </a>
          .
        </Reply>
        <ChatForm />
      </Exchange>
    </div>
  );
}
