import CentredWork from "@/components/labs/tengah/CentredWork";
import "./tengah.css";

// A private comparison page: reachable by address, not linked from the site and kept out of search results.
export const metadata = {
  title: "Centred selected work",
  robots: { index: false, follow: false },
};

export default function CentredWorkPage() {
  return (
    <>
      <div lang="id" className="wrap pt-16 pb-6 text-center sm:pt-20">
        <h1 className="title">3 Selected work rata tengah</h1>
        <p className="mx-auto mt-3 max-w-[34rem] text-pretty text-muted">Dibuat untuk susunan Tengah. Sebutkan nomor yang kamu suka.</p>
      </div>
      <CentredWork />
    </>
  );
}
