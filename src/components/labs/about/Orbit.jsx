import Link from "next/link";
import BrandIcon from "@/components/BrandIcon";
import Tools from "@/components/Tools";
import { projects, stackCounts } from "@/data/projects";

/** The tools circle the words. They stop while one is pointed at or focused, and it then says its name. */
export default function Orbit() {
  return (
    <>
      <div className="orbit">
        <p className="mx-auto max-w-[31rem] text-[clamp(1.25rem,2.1vw,1.625rem)] leading-[1.45] tracking-[-0.02em] text-pretty">
          I learned to program on my own, and I’m still studying: Information Systems, in Medan. I care most about the part people touch. Pages should load
          fast, respond to every tap and make sense on the first visit.
        </p>
        <ul aria-label="What I build with" className="max-[899px]:hidden">
          {stackCounts.map(({ name, count }, index) => (
            <li key={name} style={{ "--place": index / stackCounts.length }}>
              <Link href={`/projects?stack=${encodeURIComponent(name)}`} className="group">
                <BrandIcon name={name} className="size-5" />
                <span className="pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 text-sm whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {name}
                  <span className="block text-muted">
                    {count} of {projects.length} projects
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <Tools className="mt-12 min-[900px]:hidden" />
    </>
  );
}
