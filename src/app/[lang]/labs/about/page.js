import AboutStudies from "@/components/labs/about/AboutStudies";
import "./about.css";

// A private comparison page: reachable by address, not linked from the site and kept out of search results.
export const metadata = {
  title: "About studies",
  robots: { index: false, follow: false },
};

export default function AboutLabPage() {
  return (
    <>
      <div lang="id" className="wrap pt-16 pb-6 text-center sm:pt-20">
        <h1 className="title">8 desain About</h1>
        <p className="mx-auto mt-3 max-w-[34rem] text-pretty text-muted">Semuanya rata tengah, mengikuti Kipas dan form kontak. Nomor 4 sampai 8 baru. Sebutkan nomor yang kamu suka.</p>
      </div>
      <AboutStudies />
    </>
  );
}
