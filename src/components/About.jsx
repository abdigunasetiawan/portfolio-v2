import Tools from "./Tools";
import Torch from "./Torch";
import { getLanguage } from "@/text/server";

export default async function About() {
  const { about } = (await getLanguage()).text;

  return (
    <section suppressHydrationWarning id="about" className="wrap scroll-mt-28 pt-36 text-center sm:pt-48">
      <h2 className="sr-only">{about.title}</h2>
      <Torch className="mx-auto max-w-[50rem] py-6 text-[clamp(1.5rem,3.2vw,2.375rem)] leading-[1.4] tracking-[-0.03em] text-pretty">
        {about.text}
      </Torch>
      <Tools className="mt-8" />
    </section>
  );
}
