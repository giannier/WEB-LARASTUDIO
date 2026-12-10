import { getCollection, type CollectionEntry } from 'astro:content';

/**
 * TODO (before launch, PLAN F8): set to false so placeholder cases never ship.
 * Kept true while the six example cases stand in for real client work.
 */
const INCLUDE_PLACEHOLDERS = true;

/** Published work entries, sorted by `order` then most recent year. */
export async function getWork(): Promise<CollectionEntry<'work'>[]> {
  const entries = await getCollection('work', ({ data }) => INCLUDE_PLACEHOLDERS || !data.placeholder);
  return entries.sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}

/** Featured cases for the home page (PLAN 5.1: 4–6 flagship cases). */
export async function getFeaturedWork(limit = 6): Promise<CollectionEntry<'work'>[]> {
  const entries = await getWork();
  return entries.filter((entry) => entry.data.featured).slice(0, limit);
}
