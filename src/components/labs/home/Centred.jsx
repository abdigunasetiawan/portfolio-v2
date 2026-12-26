import About from "@/components/About";
import AllProjects from "@/components/AllProjects";
import Contact from "@/components/Contact";
import { featuredProjects } from "@/components/labs/projects";
import Approach from "./Approach";

/** Layout 2: one centred axis, one thing at a time. */
export default function Centred() {
  return (
    <>
      <section suppressHydrationWarning id="work" className="scroll-mt-20 pt-28 text-center sm:pt-36">
        <h2 className="title rise wrap max-[899px]:mb-8">Selected work</h2>
        <Approach projects={featuredProjects} />
        <div className="pt-10">
          <AllProjects />
        </div>
      </section>
      <About />
      <Contact />
    </>
  );
}
