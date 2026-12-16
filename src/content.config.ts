import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string().optional(),
    // Short line for the work card (about 25 words). The page hero and meta
    // description keep using `tagline`. Falls back to `tagline` when unset.
    cardSummary: z.string().optional(),
    role: z.string(),
    year: z.number(),
    client: z.string(),
    tag: z.string(),
    // Filter group on the Work page. Keep this list short.
    category: z.enum(['AI', 'Course development', 'Job aids', 'Research and evaluation', 'Tools and platforms', 'Talks', 'Methodology']),
    accent: z.enum(['vermillion', 'lime', 'plum']),
    // Exact phrase within `title` to highlight in the hero + work card.
    // Defaults to the last word of the title when omitted.
    highlight: z.string().optional(),
    stack: z.array(z.string()),
    // Named methods, models, and frameworks the page uses, shown in the
    // "Methods and tools" row under "My role". No tools here (those stay in `stack`,
    // which feeds the Work page search). List only what the page body names
    // or shows in use. Leave it out when there is nothing real to list.
    methods: z.array(z.string()).min(1).max(6).optional(),
    // Named software and platforms the page used, shown after the methods in the
    // same "Methods and tools" row. Real tools only, taken from `stack` or the body.
    // Leave it out when the page names none.
    tools: z.array(z.string()).min(1).max(8).optional(),
    summary: z.object({
      problem: z.string(),
      solution: z.string(),
      outcome: z.string(),
    }),
    // Up to 3 headline numbers shown large on the work card, above the problem.
    results: z.array(z.object({ value: z.string(), label: z.string() })).max(3).optional(),
    // One short line naming the Kirkpatrick levels the results cover, shown in the summary block.
    evaluation: z.string().optional(),
    order: z.number(),
    featured: z.boolean().default(false),
    // Shelved posts: `draft: true` keeps the file in the repo but leaves it out of
    // every page, list, link, and route. Delete the line to bring the post back.
    draft: z.boolean().default(false),
    cover: z.string().optional(),
    coverBg: z.string().optional(),
    coverCaption: z.string().optional(),
    // Optional video shown in the cover spot instead of the image. `cover` becomes its poster.
    coverVideo: z.string().optional(),
    coverVideoTrack: z.string().optional(),
    coverVideoLabel: z.string().optional(),
    coverQuote: z.object({
      lines: z.array(z.string()),
      coda: z.string().optional(),
      highlight: z.string().optional(),
    }).optional(),
    // Image on the work card. Falls back to `cover`. Use it when the page has
    // no cover, or when a chart or screenshot reads better at card size.
    thumb: z.string().optional(),
    thumbAlt: z.string().optional(),
    thumbFit: z.enum(['cover', 'contain']).default('cover'),
  }).refine((d) => Boolean(d.thumb ?? d.cover), {
    // Rule: every work sample shows an image, graphic, or chart on its card.
    message: 'Every case study needs an image for its work card. Set `thumb` or `cover`.',
    path: ['thumb'],
  }),
});

const hobbyCategories = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/hobby-categories' }),
  schema: z.object({
    name: z.string(),
    intro: z.string(),
    cover: z.string().optional(),
    coverPosition: z.string().optional(),  // CSS object-position override for the category tile crop
    accent: z.enum(['vermillion', 'lime', 'plum']),
    order: z.number(),
    // 'projects' (default) renders hobby-projects tiles; 'gallery' renders a simple image grid.
    layout: z.enum(['projects', 'gallery']).default('projects'),
    // Gallery items used when layout === 'gallery'.
    // An item is either a single image (src) or a carousel (images: [...]).
    gallery: z.array(z.object({
      src: z.string().optional(),
      caption: z.string().optional(),
      alt: z.string().optional(),
      // When present, the item renders as a carousel — user can cycle through the images
      images: z.array(z.object({
        src: z.string(),
        caption: z.string().optional(),
        alt: z.string().optional(),
      })).optional(),
    })).optional(),
  }),
});

const hobbyProjects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/hobby-projects' }),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    year: z.number(),
    cover: z.string(),
    coverCaption: z.string().optional(),
    coverPosition: z.string().optional(),  // CSS object-position override for the tile crop, e.g. "center" or "center bottom"
    medium: z.string().optional(),
    gallery: z.array(z.object({
      src: z.string(),
      caption: z.string().optional(),
    })).optional(),
    caption: z.string(),
    favorite: z.boolean().default(false),
    order: z.number().optional(),
  }),
});

export const collections = {
  'case-studies': caseStudies,
  'hobby-categories': hobbyCategories,
  'hobby-projects': hobbyProjects,
};
