import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';


const blog = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "src/content/blog" }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    desc: z.string(),
    draft: z.boolean().optional(),
  }),
});

const misc = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "src/content/misc" }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    desc: z.string(),
    draft: z.boolean().optional(),
  }),
});

const about = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "src/content/about" }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    desc: z.string(),
  }),
});

export const collections = { blog, misc, about };