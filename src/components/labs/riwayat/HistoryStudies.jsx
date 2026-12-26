import HistoryThread from "@/components/HistoryThread";
import StudyList from "@/components/labs/StudyList";
import { historyIn } from "@/data/history";
import { getLanguage } from "@/text/server";
import Badges from "./Badges";
import Lanes from "./Lanes";

export default async function HistoryStudies() {
  const { lang, text } = await getLanguage();
  const entries = historyIn(lang);
  const frame = (content) => (
    // RestOffscreen may mark a section before React gets to it, which is harmless.
    <section suppressHydrationWarning className="wrap overflow-x-clip text-center">
      <h3 className="title rise">{text.history.title}</h3>
      {content}
    </section>
  );

  return (
    <StudyList
      prefix="riwayat"
      label="Pilihan Riwayat"
      studies={[
        { name: "Aliran waktu", note: "Setiap riwayat adalah aliran butiran. Panjangnya mengikuti lamanya.", content: frame(<Lanes entries={entries} />) },
        { name: "Benang", note: "Butiran turun dari yang terbaru ke yang terlama, dan berputar di setiap perhentian.", content: frame(<HistoryThread entries={entries} />) },
        { name: "Tanda pengenal", note: "Kartu kampus, magang, dan organisasi yang tergantung dan berayun pelan.", content: frame(<Badges entries={entries} />) },
      ]}
    />
  );
}
