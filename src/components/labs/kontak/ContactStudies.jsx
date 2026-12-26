import StudyList from "@/components/labs/StudyList";
import Channels from "./Channels";
import Composer from "./Composer";
import LetterStudy from "./LetterStudy";

export default function ContactStudies() {
  return (
    <StudyList
      prefix="kontak"
      label="Pilihan Kontak"
      studies={[
        { name: "Amplop", note: "Formulirnya selembar surat. Saat dikirim, surat masuk ke amplop dan terbang jadi butiran.", content: <LetterStudy /> },
        { name: "Kotak tulis", note: "Tulis dulu, lalu pilih WhatsApp atau email. Lewat WhatsApp tidak perlu mengisi nama dan email.", content: <Composer /> },
        { name: "Saluran", note: "Pilih tempat mengobrol. Butiran di sebelahnya menyusun logonya, dan formulir hanya muncul di Email.", content: <Channels /> },
      ]}
    />
  );
}
