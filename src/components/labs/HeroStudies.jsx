import Link from "next/link";
import GrainPortrait from "@/components/portrait/GrainPortrait";
import PortraitCanvas from "./PortraitCanvas";
import StudyList from "./StudyList";

function Headline({ className = "" }) {
  return (
    <h3 className={`max-w-[17em] text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.12] tracking-[-0.04em] ${className}`}>
      I’m Abdi, a front‑end developer who makes fast, interactive websites
    </h3>
  );
}

function Intro({ className = "" }) {
  return (
    <p className={`max-w-[30rem] text-lg leading-relaxed text-pretty text-muted ${className}`}>
      Information Systems student in Medan, Indonesia, working mostly in React and Next.js.
    </p>
  );
}

function Actions({ className = "" }) {
  return (
    <p className={`flex gap-2.5 ${className}`}>
      <Link href="/#work" className="btn btn-solid">
        See my work
      </Link>
      <Link href="/#contact" className="btn btn-soft">
        Get in touch
      </Link>
    </p>
  );
}

function Copy({ className = "" }) {
  return (
    <div className={className}>
      <Headline />
      <Intro className="mt-5" />
      <Actions className="mt-8" />
    </div>
  );
}

const figure = "aspect-[750/870] w-full max-w-[19rem] mx-auto min-[820px]:max-w-none";

/** Text left, figure right, both standing on a hairline. */
function OnLine({ treatment }) {
  return (
    <div className="wrap">
      <div className="grid items-center gap-x-10 gap-y-12 border-b border-line min-[820px]:grid-cols-[1fr_27rem]">
        <Copy className="min-[820px]:pb-12" />
        <PortraitCanvas treatment={treatment} className={figure} />
      </div>
    </div>
  );
}

/** Figure in the middle, headline on one side and the details on the other. */
function Between({ treatment }) {
  return (
    <div className="wrap">
      <div className="grid items-end gap-x-8 gap-y-8 border-b border-line min-[1000px]:grid-cols-[1fr_27rem_1fr]">
        <Headline className="min-[1000px]:self-start min-[1000px]:pt-10 min-[1000px]:text-[2.125rem]" />
        <PortraitCanvas treatment={treatment} className="mx-auto aspect-[750/870] w-full max-w-[19rem] max-[999px]:order-last min-[1000px]:max-w-none" />
        <div className="min-[1000px]:pb-12 min-[1000px]:pl-4">
          <Intro className="min-[1000px]:text-base" />
          <Actions className="mt-6" />
        </div>
      </div>
    </div>
  );
}

/** Figure left, text right. */
function Mirrored({ treatment }) {
  return (
    <div className="wrap">
      <div className="grid items-center gap-x-16 gap-y-12 border-b border-line min-[820px]:grid-cols-[27rem_1fr]">
        <PortraitCanvas treatment={treatment} className={`${figure} max-[819px]:order-last`} />
        <Copy className="min-[820px]:pb-12" />
      </div>
    </div>
  );
}

/** An oversized figure that runs off the bottom and the side of the page. */
function Bleeding({ treatment }) {
  return (
    <div className="relative overflow-hidden min-[820px]:h-[39rem]">
      <div className="wrap relative z-10 flex h-full items-center">
        <Copy className="min-[820px]:max-w-[31rem]" />
      </div>
      <PortraitCanvas
        treatment={treatment}
        className="mt-10 -mr-10 -mb-24 ml-auto aspect-[750/870] w-[27rem] max-w-[110%] min-[820px]:absolute min-[820px]:top-4 min-[820px]:right-[max(-4rem,calc(50vw-41rem))] min-[820px]:m-0 min-[820px]:w-[43rem] min-[820px]:max-w-none"
      />
    </div>
  );
}

/** Text on top, a full-width drawing underneath. */
function Horizon({ treatment }) {
  return (
    <div>
      <div className="wrap grid items-end gap-x-16 gap-y-5 min-[820px]:grid-cols-[1fr_24rem]">
        <Headline />
        <div>
          <Intro className="min-[820px]:text-base" />
          <Actions className="mt-6" />
        </div>
      </div>
      <PortraitCanvas treatment={treatment} className="mt-6 h-[24rem] w-full min-[820px]:h-[30rem]" />
    </div>
  );
}

/** Figure and headline share the line; the details sit underneath it. */
function Shelf({ treatment }) {
  return (
    <div className="wrap">
      <div className="flex flex-col gap-x-12 gap-y-10 border-b border-line min-[820px]:flex-row min-[820px]:items-end">
        <PortraitCanvas treatment={treatment} className="aspect-[750/870] w-full max-w-[19rem] shrink-0 max-[819px]:order-last min-[820px]:w-[24rem] min-[820px]:max-w-none" />
        <Headline className="min-[820px]:pb-8" />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6 pt-7">
        <Intro className="min-[820px]:text-base" />
        <Actions />
      </div>
    </div>
  );
}

/** Text left; the drawing starts mid-page and drifts to the right edge. */
function Drifting() {
  return (
    <div className="relative overflow-hidden min-[820px]:h-[35rem]">
      <div className="wrap relative z-10 flex h-full items-center">
        <Copy className="min-[820px]:max-w-[31rem]" />
      </div>
      <GrainPortrait
        className="mt-10 ml-5 h-[23rem] w-full min-[820px]:absolute min-[820px]:inset-y-0 min-[820px]:right-0 min-[820px]:left-[53%] min-[820px]:m-0 min-[820px]:h-full min-[820px]:w-[47%]"
      />
    </div>
  );
}

const studies = [
  { name: "Batang", note: "Wajah tersusun dari batang tegak, bentuk yang sama dengan logomu.", Layout: OnLine, treatment: "bars" },
  { name: "Halftone", note: "Titik-titik cetak seperti foto di koran, dengan teks di kedua sisi.", Layout: Between, treatment: "halftone" },
  { name: "Karakter", note: "Digambar dengan tanda baca kode. Arahkan kursor untuk memunculkan warna aslinya.", Layout: Mirrored, treatment: "characters" },
  { name: "Dither", note: "Piksel satu warna ala komputer lama, dengan potret besar yang terpotong di bawah.", Layout: Bleeding, treatment: "dither" },
  { name: "Gelombang", note: "Garis mendatar selebar layar yang naik dan menebal di wajahmu.", Layout: Horizon, treatment: "waves" },
  { name: "Kaca bergaris", note: "Foto berwarna di balik kaca beralur. Biasannya bergeser mengikuti kursor.", Layout: OnLine, treatment: "glass" },
  { name: "Ubin", note: "Kotak warna: besar di bagian polos, kecil di bagian detail.", Layout: Shelf, treatment: "tiles" },
  { name: "Tinta", note: "Dua nada saja, seperti sablon atau cukil kayu.", Layout: Bleeding, treatment: "stencil" },
  { name: "Butiran", note: "Terpasang di halaman depan. Butir halus yang terus bergerak dan tertiup ke kanan; warnanya muncul di sekitar kursor.", Layout: Drifting },
  { name: "Kolase karya", note: "Potretmu tercetak di atas screenshot proyek-proyekmu.", Layout: OnLine, treatment: "collage" },
];

export default function HeroStudies() {
  return (
    <StudyList
      prefix="hero"
      label="Pilih desain hero"
      studies={studies.map(({ name, note, Layout, treatment }) => ({ name, note, content: <Layout treatment={treatment} /> }))}
    />
  );
}
