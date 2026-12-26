import HistoryStudies from "@/components/labs/riwayat/HistoryStudies";
import "./riwayat.css";

// A private comparison page: reachable by address, not linked from the site and kept out of search results.
export const metadata = {
  title: "History studies",
  robots: { index: false, follow: false },
};

export default function HistoryLabPage() {
  return (
    <>
      <div lang="id" className="wrap pt-16 pb-6 text-center sm:pt-20">
        <h1 className="title">3 desain Riwayat</h1>
        <p className="mx-auto mt-3 max-w-[34rem] text-pretty text-muted">Pengganti “Apa yang membawa Anda ke sini?”. Isinya sama, susunannya berbeda. Sebutkan nomor yang kamu suka.</p>
      </div>
      <HistoryStudies />
    </>
  );
}
