import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { articleCategories, eventFormats } from './data/taxonomy';

const artigos = defineCollection({
  loader: glob({ base: './src/content/artigos', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string().min(3).max(140),
    description: z.string().min(10).max(220),
    pubDate: z.coerce.date(),
    category: z.enum(articleCategories),
    draft: z.boolean().default(true),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
  }),
});

const eventos = defineCollection({
  loader: glob({ base: './src/content/eventos', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string().min(3).max(140),
    description: z.string().min(10).max(300),
    summary: z.string().min(10).max(220),
    audience: z.string().max(180).optional(),
    format: z.enum(eventFormats),
    dateLabel: z.string().max(80).optional(),
    timeLabel: z.string().max(80).optional(),
    investment: z.string().max(80).optional(),
    extra: z.string().max(500).optional(),
    registrationUrl: z.string().optional(),
    draft: z.boolean().default(true),
  }),
});

export const collections = { artigos, eventos };
