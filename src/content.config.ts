import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Blog posts live in src/content/blog/*.md.
 * Each file becomes /blog/<filename>. Set `draft: true` to keep a post out of the build.
 *
 * AEO/GEO fields (answer engines and AI search quote these directly):
 * - `answer`: 40–80 word direct answer to the question in the title. Rendered first on the page.
 * - `takeaways`: 3–5 one-sentence key points.
 * - `faqs`: question/answer pairs, rendered as a section and as FAQPage JSON-LD.
 * - `sources`: statutes, court rules or official pages the post relies on.
 * - `reviewedBy`: attorney id from src/data/attorneys.ts.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().max(90),
    description: z.string().min(70).max(170),
    category: z.enum(['Child Custody', 'Custody Modification', 'Divorce', 'Asset Division', 'Spousal Support', 'High Net Worth Divorce', 'Business Divorce', 'Divorce for Professionals']),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Child Custody with a Plan'),
    reviewedBy: z.enum(['steve-lincoln', 'michael-barrett', 'lauren-walker']).optional(),
    answer: z.string().min(120).max(600).optional(),
    takeaways: z.array(z.string()).max(6).default([]),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
    /** Set by the agent pipeline; lets humans find machine-written posts. */
    generatedBy: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
