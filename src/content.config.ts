import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
    category: z.enum(['buying-guide', 'comparison', 'how-to', 'checklist']),
    tags: z.array(z.string()).default([]),
    whoFor: z.string(),
    whoSkip: z.string(),
  }),
});

export const collections = { articles };
