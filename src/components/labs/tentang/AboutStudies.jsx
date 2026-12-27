import StudyList from "@/components/labs/StudyList";
import Cares from "./Cares";
import Compare from "./Compare";
import Keys from "./Keys";
import Made from "./Made";
import Ripples from "./Ripples";

export default function AboutStudies() {
  return (
    <StudyList
      prefix="tentang"
      label="Pilihan Tentang"
      studies={[
        { name: "Kata butiran", note: "Baru. Satu kalimat yang ujungnya terus berganti: hal-hal yang pernah kamu kerjakan, ditulis dengan butiran.", content: <Made /> },
        { name: "Sebelum dan sesudah", note: "Baru. Situs buatanmu tanpa desain dan dengan desain, dipisah garis yang bisa digeser.", content: <Compare /> },
        { name: "Papan ketik", note: "Baru. Teknologimu jadi tombol yang menekan sendiri, masing-masing dengan penjelasan untuk orang awam.", content: <Keys /> },
        { name: "Tiga hal", note: "Dari sebelumnya, dengan teks baru.", content: <Cares /> },
        { name: "Riak", note: "Dari sebelumnya, dengan teks baru.", content: <Ripples /> },
      ]}
    />
  );
}
