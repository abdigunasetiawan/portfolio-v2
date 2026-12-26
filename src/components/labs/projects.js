import { projects } from "@/data/projects";

const slugs = ["skin-expert", "forum-programmer-kaputama", "falling-words", "magazza-gift"];

/** The four projects the studies were drawn for, whatever the home page shows now. */
export const featuredProjects = slugs.map((slug) => projects.find((project) => project.slug === slug));
