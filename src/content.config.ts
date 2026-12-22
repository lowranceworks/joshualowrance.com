import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({ base: "./src/content/posts", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    // "professional" posts are engineering writing; "personal" is everything else.
    mode: z.enum(["professional", "personal"]).default("professional"),
    topics: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const work = defineCollection({
  loader: glob({ base: "./src/content/work", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    role: z.string(),
    period: z.string(),
    status: z.enum(["running", "building"]),
    order: z.number(),
    stack: z.array(z.string()),
    repo: z.url().optional(),
    // Private repositories get a case study instead of a link.
    private: z.boolean().default(false),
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

export const collections = { posts, work, notes };
