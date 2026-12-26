import Tools from "@/components/Tools";
import Light from "@/components/Torch";

/** The one that was picked: the same component as on the homepage. */
export default function Torch() {
  return (
    <>
      <Light className="mx-auto max-w-[50rem] py-6 text-[clamp(1.5rem,3.2vw,2.375rem)] leading-[1.4] tracking-[-0.03em] text-pretty">
        I learned to program on my own, and I’m still studying: Information Systems, in Medan. I care most about the part people touch. Pages should load fast, respond
        to every tap and make sense on the first visit. I’m always open to building something new with other people.
      </Light>
      <Tools className="mt-8" />
    </>
  );
}
