import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { categoryIds } from "./data/writing";
import { iconNames } from "./data/icons";
import { projectStatusIds } from "./data/projects";
import { normalizeTags } from "./lib/tags";

const posts = defineCollection({
  loader: glob({ base: "./src/content/posts", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    // One of the categories in src/data/writing.ts.
    category: z.enum(categoryIds),
    // Tags. Normalized here so listings, filters, and URLs agree on one form.
    topics: z.array(z.string()).default([]).transform(normalizeTags),
    draft: z.boolean().default(false),
  }),
});

const notes = defineCollection({
  loader: glob({ base: "./src/content/notes", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    url: z.url(),
    topics: z.array(z.string()).default([]),
  }),
});

// Independent engineering projects. The filename is the slug
// (campaign-helm.md → /projects/campaign-helm). Only title, summary, category,
// and order are required: leave out anything that isn't known rather than
// guessing it. Professional work for employers belongs on /experience, not here.
const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/*.md" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string().optional(),
      // One or two sentences: card text and the page's meta description.
      summary: z.string().max(300),
      category: z.string(),
      // Position on /projects and among featured projects (1 = first).
      order: z.number().int().positive(),
      featured: z.boolean().default(false),
      status: z.enum(projectStatusIds).optional(),
      icon: z.enum(iconNames).optional(),
      // What the project is actually built with, not aspirations.
      technologies: z.array(z.string()).default([]),
      links: z
        .object({
          website: z.url().optional(),
          repository: z.url().optional(),
          documentation: z.url().optional(),
        })
        .default({}),
      // Shown on the website link while the site isn't serving the project yet.
      websiteNote: z.string().optional(),
      // True when the source exists but can't be linked.
      privateSource: z.boolean().default(false),
      // "minimal" hides the details sidebar (status, focus, dates, technologies,
      // links) on the project's own page; the status badge beside the title
      // stays. The data is still used by cards and SEO metadata.
      details: z.enum(["full", "minimal"]).default("full"),
      startDate: z.coerce.date().optional(),
      completedDate: z.coerce.date().optional(),
      updatedDate: z.coerce.date().optional(),
      // Real screenshots or diagrams only; never mock-ups of unbuilt features.
      cover: z.object({ src: image(), alt: z.string() }).optional(),
      diagram: z.object({ src: image(), alt: z.string(), caption: z.string().optional() }).optional(),
      relatedPosts: z.array(reference("posts")).default([]),
      draft: z.boolean().default(false),
    }),
});

export const collections = { posts, notes, projects };
