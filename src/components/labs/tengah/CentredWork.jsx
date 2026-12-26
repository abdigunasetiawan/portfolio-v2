import AllProjects from "@/components/AllProjects";
import ProjectHand from "@/components/ProjectHand";
import StudyList from "@/components/labs/StudyList";
import { featuredProjects } from "@/components/labs/projects";
import Sentence from "./Sentence";
import Unfold from "./Unfold";

const Frame = ({ title = true, children }) => (
  <div className="text-center">
    <h3 className={title ? "title rise" : "sr-only"}>Selected work</h3>
    {children}
  </div>
);

const studies = [
  {
    name: "Kalimat",
    note: "Proyek jadi bagian dari cerita. Arahkan kursor ke gambar kecilnya.",
    content: (
      <Frame title={false}>
        <Sentence projects={featuredProjects} />
        <AllProjects fan={false} />
      </Frame>
    ),
  },
  {
    name: "Kipas",
    note: "Empat kartu dibuka seperti kartu di tangan. Arahkan kursor atau ketuk satu kartu.",
    content: (
      <Frame>
        <ProjectHand projects={featuredProjects} />
        <AllProjects fan={false} />
      </Frame>
    ),
  },
  {
    name: "Buka",
    note: "Nama proyek bersusun di tengah. Klik satu nama, gambarnya terbuka di antaranya.",
    content: (
      <Frame>
        <Unfold projects={featuredProjects} />
        <AllProjects fan={false} />
      </Frame>
    ),
  },
];

export default function CentredWork() {
  return <StudyList prefix="tengah" label="Pilihan Selected work" studies={studies} />;
}
