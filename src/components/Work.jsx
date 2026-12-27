import AllProjects from "./AllProjects";
import ProjectHand from "./ProjectHand";
import { featuredProjects } from "@/data/projects";
import { translate } from "@/text/helpers";
import { getLanguage } from "@/text/server";

// The newest project goes in the middle of the hand, which is where it opens. The next ones sit closest to it,
// so on the left each card lies on top of the one after it in the list.
const [newest, ...rest] = featuredProjects;
const half = rest.length / 2;
const hand = [...rest.slice(0, half).reverse(), newest, ...rest.slice(half)];

export default async function Work() {
  const { text } = await getLanguage();

  return (
    <section suppressHydrationWarning id="work" className="scroll-mt-20 pt-28 text-center sm:pt-36">
      <h2 className="title rise">{text.work.title}</h2>
      <ProjectHand projects={hand.map((project) => translate(project, text))} />
      <AllProjects fan={false} />
    </section>
  );
}
