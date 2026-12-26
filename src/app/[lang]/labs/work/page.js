import WorkStudies from "@/components/labs/WorkStudies";

// A private comparison page: reachable by address, not linked from the site and kept out of search results.
export const metadata = {
  title: "Selected work studies",
  robots: { index: false, follow: false },
};

export default function WorkLabPage() {
  return (
    <>
      <div lang="id" className="wrap pt-16 pb-6 sm:pt-20">
        <h1 className="title">10 desain Selected work</h1>
        <p className="mt-3 max-w-[34rem] text-pretty text-muted">
          Proyeknya sama, cara menampilkannya berbeda. Nomor 6 sampai 10 baru dan lebih interaktif. Sebutkan nomor yang kamu suka.
        </p>
      </div>
      <WorkStudies />
    </>
  );
}
