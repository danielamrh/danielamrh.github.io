import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    period: z.coerce.string(),
    tags: z.array(z.string()),
    // Public GitHub repo; leave out for private work.
    repo: z.string().url().optional(),
    // Image in /public, e.g. "/images/arm.gif".
    image: z.string().optional(),
    highlights: z.array(z.string()).default([]),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
