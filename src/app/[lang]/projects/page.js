import { Suspense } from "react";
import { FilteredProjects, ProjectBrowser } from "@/components/ProjectBrowser";
import { getLanguage, pageMetadata } from "@/text/server";

export async function generateMetadata() {
  const { meta } = (await getLanguage()).text;
  return pageMetadata("/projects", { title: meta.projects, description: meta.projectsDescription });
}

export default function ProjectsPage() {
  return (
    <section suppressHydrationWarning className="overflow-x-clip">
      <div className="wrap pt-10 pb-28 text-center">
        <Suspense fallback={<ProjectBrowser stack={null} />}>
          <FilteredProjects />
        </Suspense>
      </div>
    </section>
  );
}
