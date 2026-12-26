import HeroStudies from "@/components/labs/HeroStudies";

// A private comparison page: reachable by address, not linked from the site and kept out of search results.
export const metadata = {
  title: "Hero studies",
  robots: { index: false, follow: false },
};

export default function HeroLabPage() {
  return (
    <>
      <div lang="id" className="wrap pt-16 pb-6 sm:pt-20">
        <h1 className="title">10 desain hero</h1>
        <p className="mt-3 max-w-[34rem] text-pretty text-muted">
          Isinya sama, cara menggambar potret dan susunannya berbeda. Sebutkan nomor yang kamu suka.
        </p>
      </div>
      <HeroStudies />
    </>
  );
}
