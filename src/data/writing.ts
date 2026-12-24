// The one list of writing categories, in display order. The schema, the
// /writing listing, article metadata, and structured data all read it.
// Add a category only once there is enough writing to fill it.
export const categories = [
  {
    id: "engineering",
    label: "Engineering",
    description:
      "Articles exploring platform engineering, DevOps, GitOps, cloud-native infrastructure, software architecture, and automation.",
  },
  {
    id: "tools-workflows",
    label: "Tools & Workflows",
    description:
      "Notes on developer tooling, keyboards, development environments, productivity, and personal engineering workflows.",
  },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export const categoryIds = categories.map((c) => c.id) as [CategoryId, ...CategoryId[]];

export const categoryLabel = (id: CategoryId) => categories.find((c) => c.id === id)!.label;

export const writingDescription =
  "Thoughts, experiments, and lessons learned in platform engineering, infrastructure automation, and the tools and workflows I use every day.";
