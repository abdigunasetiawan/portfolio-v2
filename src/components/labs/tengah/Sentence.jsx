import Image from "next/image";

/** A project named in running text, with a small picture that grows out of the line while the name is hovered or focused. */
function Named({ project }) {
  return (
    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="named whitespace-nowrap">
      <span className="named-slot">
        <span className="named-shot">
          <Image src={project.image} alt="" fill sizes="24rem" className="object-cover object-top" />
        </span>
      </span>
      <span className="named-text">{project.name}</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function Sentence({ projects }) {
  const [skin, forum, words, gift] = projects;
  return (
    <p className="story wrap mb-14 text-[clamp(1.375rem,2.8vw,2.125rem)] leading-[1.75] tracking-[-0.025em]">
      <span className="mx-auto block max-w-[50rem]">
        <span>With classmates I built </span>
        <Named project={skin} />
        <span>, which predicts skin conditions from symptoms, and </span>
        <Named project={gift} />
        <span>, a site for a local flower shop. I also made </span>
        <Named project={words} />
        <span>, a typing game, and </span>
        <Named project={forum} />
        <span>, the public face of a campus programming community.</span>
      </span>
    </p>
  );
}
