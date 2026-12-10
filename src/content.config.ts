import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

/** Disciplines offered by the studio (PLAN section 5: Estrategia, Identidad, Digital, Contenido & Motion). */
export const disciplines = ['estrategia', 'identidad', 'digital', 'contenido-motion', 'packaging', 'editorial'] as const;

/** Human-readable discipline names (Spanish UI copy). */
export const disciplineLabels: Record<(typeof disciplines)[number], string> = {
  estrategia: 'Estrategia',
  identidad: 'Identidad',
  digital: 'Digital',
  'contenido-motion': 'Contenido & Motion',
  packaging: 'Packaging',
  editorial: 'Editorial',
};

export const coverTypesets = ['wide', 'stacked', 'mono', 'condensed'] as const;
export const coverMarks = ['stripes', 'cut-circle', 'frame', 'wedge', 'cross', 'arch'] as const;

/**
 * Generated typographic cover (src/components/blocks/CaseCover.astro), used while a case
 * has no real photography. The accent color lives ONLY inside the cover: the UI stays
 * monochrome ("color comes from the work", PLAN 3.1).
 */
const coverArt = z.object({
  /** Brand name as set in the composition. */
  name: z.string(),
  ground: z.enum(['ink', 'paper', 'accent']),
  accent: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  /** Text color when ground is `accent`. */
  onAccent: z.enum(['ink', 'paper']).default('paper'),
  typeset: z.enum(coverTypesets),
  mark: z.enum(coverMarks),
  /** Small mono caption inside the cover, e.g. "Identidad visual / 2025". */
  caption: z.string(),
});

export type CoverArt = z.infer<typeof coverArt>;

const work = defineCollection({
  // Each case study is one MDX file in src/content/work/. The file name is the slug.
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        client: z.string(),
        year: z.number().int().min(2000).max(2100),
        sector: z.string(),
        disciplines: z.array(z.enum(disciplines)).min(1),
        /** Real cover image. Optional while `coverArt` stands in for it. */
        cover: image().optional(),
        coverArt: coverArt.optional(),
        coverAlt: z.string(),
        featured: z.boolean().default(false),
        /** Lower numbers appear first in listings. */
        order: z.number().int().default(100),
        summary: z.string().max(240),
        /** Measurable outcomes only — never invented figures (PLAN 3.4). */
        results: z
          .array(
            z.object({
              value: z.string(),
              label: z.string(),
            }),
          )
          .default([]),
        /** Marks example content that must not ship to production. */
        placeholder: z.boolean().default(false),
      })
      .refine((data) => data.cover !== undefined || data.coverArt !== undefined, {
        message: 'A case needs either `cover` (image) or `coverArt` (generated cover).',
      }),
});

export const collections = { work };
