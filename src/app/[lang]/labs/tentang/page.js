import AboutStudies from "@/components/labs/tentang/AboutStudies";
import "./tentang.css";

// A private comparison page: reachable by address, not linked from the site and kept out of search results.
export const metadata = {
  title: "About studies, second round",
  robots: { index: false, follow: false },
};

export default function AboutLabPage() {
  return (
    <>
      <div lang="id" className="wrap pt-16 pb-6 text-center sm:pt-20">
        <h1 className="title">5 desain Tentang</h1>
        <p className="mx-auto mt-3 max-w-[34rem] text-pretty text-muted">Tanpa foto dan tanpa cerita belajar mandiri. Nomor 1 sampai 3 baru. Sebutkan nomor yang kamu suka.</p>
      </div>
      <AboutStudies />
    </>
  );
}
