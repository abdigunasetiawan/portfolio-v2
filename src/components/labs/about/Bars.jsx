import Image from "next/image";
import Tools from "@/components/Tools";

/** The photo starts as the four bars of the logo and closes into one picture on the way up the page. */
export default function Bars() {
  return (
    <>
      <div role="img" aria-label="Abdi sitting outdoors in front of trees" className="photo-bars">
        {[0, 1, 2, 3].map((bar) => (
          <span key={bar} style={{ "--bar": bar }}>
            <span>
              <Image src="/abdi-outdoors.webp" alt="" fill sizes="22rem" className="object-cover" />
            </span>
          </span>
        ))}
      </div>
      <p className="mx-auto mt-14 max-w-[40rem] text-[clamp(1.25rem,2.4vw,1.75rem)] leading-[1.45] tracking-[-0.02em] text-pretty">
        I learned to program on my own, and I’m still studying: Information Systems, in Medan. I care most about the part people touch. Pages should load fast, respond
        to every tap and make sense on the first visit.
      </p>
      <Tools className="mt-12" />
    </>
  );
}
