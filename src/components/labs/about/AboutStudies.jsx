import StudyList from "@/components/labs/StudyList";
import Bars from "./Bars";
import Layers from "./Layers";
import Length from "./Length";
import NameCard from "./NameCard";
import Orbit from "./Orbit";
import Pile from "./Pile";
import Proof from "./Proof";
import Torch from "./Torch";

const Frame = ({ children }) => (
  <div className="wrap overflow-x-clip text-center">
    <h3 className="sr-only">About</h3>
    {children}
  </div>
);

const studies = [
  { name: "Bukti", note: "Kalimatnya membuktikan diri: jam Medan, waktu muat asli, dan kata yang bisa diketuk.", content: <Frame><Proof /></Frame> },
  { name: "Orbit", note: "Logo teknologi mengitari cerita singkatmu, dan berhenti saat disorot.", content: <Frame><Orbit /></Frame> },
  { name: "Panjang cerita", note: "Pengunjung memilih versi pendek, sedang, atau panjang. Fotonya ikut membesar.", content: <Frame><Length /></Frame> },
  { name: "Lapisan", note: "Halaman web dibongkar jadi tiga lembar. Pilih satu untuk melihat yang kamu kerjakan di sana.", content: <Frame><Layers /></Frame> },
  { name: "Kartu nama", note: "Kartu yang miring mengikuti kursor, dan berbalik saat ditekan.", content: <Frame><NameCard /></Frame> },
  { name: "Tumpukan", note: "Logo berjatuhan ke bawah cerita, dan bisa diambil lalu dilempar.", content: <Frame><Pile /></Frame> },
  { name: "Empat bilah", note: "Fotomu mulai sebagai empat garis logomu, lalu menyatu saat di-scroll.", content: <Frame><Bars /></Frame> },
  { name: "Senter", note: "Cahaya lembut berjalan di atas tulisan, dan mengikuti kursor.", content: <Frame><Torch /></Frame> },
];

export default function AboutStudies() {
  return <StudyList prefix="about" label="Pilihan About" studies={studies} />;
}
