import HistoryThread from "./HistoryThread";
import { historyIn } from "@/data/history";
import { getLanguage } from "@/text/server";

export default async function History() {
  const { lang, text } = await getLanguage();

  return (
    // The loose end of the thread hangs into the space above the next section.
    <section suppressHydrationWarning id="history" className="wrap -mb-16 overflow-x-clip pt-36 text-center sm:-mb-24 sm:pt-48">
      <h2 className="title rise">{text.history.title}</h2>
      <HistoryThread entries={historyIn(lang)} />
    </section>
  );
}
