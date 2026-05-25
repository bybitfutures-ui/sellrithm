import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const tools = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tools' }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    categories: z.array(z.string()),
    platforms: z.array(z.string()).default([]),
    pricing: z.object({
      model: z.enum(['free', 'freemium', 'paid', 'enterprise']),
      from: z.string().optional(), // e.g. "$29/mo"
      note: z.string().optional(),
    }),
    affiliateUrl: z.string().url(),
    homepageUrl: z.string().url(),
    score: z.number().min(0).max(10),
    featured: z.boolean().default(false),
    bestFor: z.string(),
    pros: z.array(z.string()),
    cons: z.array(z.string()),
    alternatives: z.array(z.string()).default([]),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    logo: z.string().optional(), // emoji or short ID for now
    color: z.string().optional(), // brand color hex
  }),
});

export const collections = { tools };
