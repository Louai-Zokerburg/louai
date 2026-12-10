import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/data/blog" }),
  schema: () =>
    z.object({
      pubDatetime: z.date(),
      series: z.string().optional(),
      image: z.string().optional(),
      title: z.string(),
      draft: z.boolean().optional(),
      tags: z.array(z.string()).default(["others"]),
      category: z.string(),
      description: z.string(),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/data/projects" }),
  schema: () =>
    z.object({
      name: z.string(),
      description: z.string(),
      kind: z.enum(["work", "personal"]),
      role: z.string(),
      period: z.string(),
      technologies: z.array(z.string()),
      points: z.array(z.string()).min(1),
      workedOn: z.array(z.string()).min(1),
      learned: z.array(z.string()).min(1),
      image: z.string().optional(),
      sourceCode: z.string().optional(),
      preview: z.string().optional(),
      type: z.union([z.literal("core"), z.literal("side")]),
    }),
});

export const collections = { blog, projects };
