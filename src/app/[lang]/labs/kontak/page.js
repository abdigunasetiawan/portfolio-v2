import ContactStudies from "@/components/labs/kontak/ContactStudies";
import "./kontak.css";

// A private comparison page: reachable by address, not linked from the site and kept out of search results.
export const metadata = {
  title: "Contact studies",
  robots: { index: false, follow: false },
};

export default function ContactLabPage() {
  return (
    <>
      <div lang="id" className="wrap pt-16 pb-6 text-center sm:pt-20">
        <h1 className="title">3 desain Kontak</h1>
        <p className="mx-auto mt-3 max-w-[34rem] text-pretty text-muted">Pengganti kalimat isian. Cara menghubunginya juga berbeda, jadi coba ketik dan kirim. Di halaman ini email hanya simulasi. Sebutkan nomor yang kamu suka.</p>
      </div>
      <ContactStudies />
    </>
  );
}
