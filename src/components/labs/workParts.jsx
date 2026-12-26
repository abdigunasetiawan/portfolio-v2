import Image from "next/image";

export const ease = "ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none";

export const Title = ({ className = "" }) => <h3 className={`title ${className}`}>Selected work</h3>;

export function Shot({ project, sizes, className = "", imageClassName = "" }) {
  return (
    <div className={`overflow-hidden rounded-xl bg-raised after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-line ${className}`}>
      <Image src={project.image} alt={`Screenshot of ${project.name}`} fill sizes={sizes} draggable={false} className={`object-cover object-top ${imageClassName}`} />
    </div>
  );
}
