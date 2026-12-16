import { getCollection, type CollectionEntry } from 'astro:content';

type CaseEntry = CollectionEntry<'case-studies'>;

// The one order for case studies: newest year first, then `order` (lower
// first). The Work page and the previous/next links both use it, so the
// links always match the list.
export function byWorkOrder(a: CaseEntry, b: CaseEntry): number {
  return b.data.year - a.data.year || a.data.order - b.data.order;
}

// Every published case study. Use this instead of getCollection('case-studies')
// so shelved posts (`draft: true` in frontmatter) never show up or build.
export async function getPublishedCaseStudies(): Promise<CaseEntry[]> {
  return getCollection('case-studies', ({ data }) => !data.draft);
}
