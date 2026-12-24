import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;

/** Published projects, by `order`. The single source for every listing. */
export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection("projects", (p) => !p.data.draft);
  return projects.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

/** Featured projects for the home page, in `order`, at most `limit`. */
export async function getFeaturedProjects(limit = 3): Promise<Project[]> {
  return (await getProjects()).filter((p) => p.data.featured).slice(0, limit);
}

const monthYear = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
export const formatProjectDate = (d: Date) => monthYear.format(d);
