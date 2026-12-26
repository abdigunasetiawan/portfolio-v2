import { Suspense } from "react";
import { CertificateWall, FilteredCertificates } from "@/components/CertificateWall";
import Medal from "@/components/grains/Medal";
import { certificatesIn } from "@/data/certificates";
import { getLanguage, pageMetadata } from "@/text/server";

export async function generateMetadata() {
  const { meta } = (await getLanguage()).text;
  return pageMetadata("/certificates", { title: meta.certificates, description: meta.certificatesDescription });
}

export default async function CertificatesPage() {
  const { lang, text } = await getLanguage();
  // Only what the pictures need. The rest is on each certificate's own page.
  const certificates = certificatesIn(lang).map(({ slug, kind, name, issuer, year, image }) => ({ slug, kind, name, issuer, year, image }));

  return (
    <section suppressHydrationWarning className="overflow-x-clip">
      <div className="wrap pt-10 pb-28 text-center">
        <Medal className="mx-auto h-48 w-48" />
        <h1 className="title mt-4">{text.certificates.title}</h1>
        <Suspense fallback={<CertificateWall certificates={certificates} kind={null} />}>
          <FilteredCertificates certificates={certificates} />
        </Suspense>
      </div>
    </section>
  );
}
