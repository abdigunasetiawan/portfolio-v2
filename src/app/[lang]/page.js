import Hero from "@/components/Hero";
import Work from "@/components/Work";
import About from "@/components/About";
import History from "@/components/History";
import Certificates from "@/components/Certificates";
import GitHub from "@/components/GitHub";
import Contact from "@/components/Contact";
import { certificates, featuredCertificates } from "@/data/certificates";
import { getLanguage, pageMetadata } from "@/text/server";

export async function generateMetadata() {
  const { meta } = (await getLanguage()).text;
  return pageMetadata("/", { title: { absolute: meta.title }, description: meta.description });
}

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <About />
      <History />
      <Certificates certificates={featuredCertificates} total={certificates.length} />
      <GitHub />
      <Contact />
    </>
  );
}
