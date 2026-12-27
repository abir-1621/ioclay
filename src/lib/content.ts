import 'server-only';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { cache } from 'react';
import { locales, type Locale } from '@/i18n/locales';

/**
 * File-based content (MDX) for insights and case studies:
 *   content/<collection>/<slug>/<locale>.mdx
 * A document exists in a locale only if that file exists, so hreflang lists only real translations.
 * Drafts (frontmatter `draft: true`) are visible in development or with SHOW_DRAFTS=true, never in a
 * production build otherwise. To move to a headless CMS, reimplement these functions with the same
 * return types.
 */

const ROOT = path.join(process.cwd(), 'content');
export const showDrafts = process.env.SHOW_DRAFTS === 'true' || process.env.NODE_ENV === 'development';

export type ArticleMeta = {
  slug: string;
  locale: Locale;
  title: string;
  description: string;
  date: string;
  updated?: string;
  author: string;
  category: 'ai' | 'automation' | 'startups' | 'engineering';
  readingMinutes: number;
  draft: boolean;
  cluster?: string;
};

export type CaseStudyMeta = {
  slug: string;
  locale: Locale;
  title: string;
  description: string;
  client: string | null;
  sector: string;
  services: string[];
  stack: string[];
  problem: string;
  approach: string;
  result: string;
  metrics: { value: string; label: string }[];
  quote: { text: string; name: string; role: string } | null;
  featured: boolean;
  order: number;
  draft: boolean;
};

type Doc<T> = { meta: T; body: string };

async function readDir(dir: string) {
  try {
    return await fs.readdir(dir);
  } catch {
    return [];
  }
}

async function load<T extends { slug: string; locale: Locale; draft: boolean }>(
  collection: string,
  slug: string,
  locale: Locale,
): Promise<Doc<T> | null> {
  const file = path.join(ROOT, collection, slug, `${locale}.mdx`);
  let raw: string;
  try {
    raw = await fs.readFile(file, 'utf8');
  } catch {
    return null;
  }
  const { data, content } = matter(raw);
  const meta = { ...(data as Omit<T, 'slug' | 'locale'>), slug, locale, draft: Boolean(data.draft) } as T;
  if (meta.draft && !showDrafts) return null;
  return { meta, body: content };
}

async function list<T extends { slug: string; locale: Locale; draft: boolean }>(collection: string, locale: Locale) {
  const slugs = await readDir(path.join(ROOT, collection));
  const docs = await Promise.all(slugs.map((s) => load<T>(collection, s, locale)));
  return docs.filter((d): d is Doc<T> => d !== null).map((d) => d.meta);
}

async function localesFor(collection: string, slug: string) {
  const files = await readDir(path.join(ROOT, collection, slug));
  const available = files.map((f) => f.replace(/\.mdx$/, '')).filter((l): l is Locale => (locales as readonly string[]).includes(l));
  const result: Locale[] = [];
  for (const l of available) if (await load(collection, slug, l)) result.push(l);
  return result;
}

/* ── Insights ── */
export const getArticles = cache(async (locale: Locale) =>
  (await list<ArticleMeta>('insights', locale)).sort((a, b) => b.date.localeCompare(a.date)),
);
export const getArticle = cache((slug: string, locale: Locale) => load<ArticleMeta>('insights', slug, locale));
export const getArticleLocales = cache((slug: string) => localesFor('insights', slug));
export async function getAllArticleSlugs() {
  const slugs = await readDir(path.join(ROOT, 'insights'));
  const out: { slug: string; locale: Locale }[] = [];
  for (const slug of slugs) for (const locale of await localesFor('insights', slug)) out.push({ slug, locale });
  return out;
}

/* ── Case studies ── */
export const getCaseStudies = cache(async (locale: Locale) =>
  (await list<CaseStudyMeta>('work', locale)).sort((a, b) => a.order - b.order),
);
export const getCaseStudy = cache((slug: string, locale: Locale) => load<CaseStudyMeta>('work', slug, locale));
export const getCaseStudyLocales = cache((slug: string) => localesFor('work', slug));
export async function getAllCaseStudySlugs() {
  const slugs = await readDir(path.join(ROOT, 'work'));
  const out: { slug: string; locale: Locale }[] = [];
  for (const slug of slugs) for (const locale of await localesFor('work', slug)) out.push({ slug, locale });
  return out;
}

/* ── Careers ── */
export type Role = {
  slug: string;
  title: string;
  location: string;
  type: 'FULL_TIME' | 'PART_TIME' | 'CONTRACTOR';
  remote: boolean;
  datePosted: string;
  validThrough?: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  draft: boolean;
};

export const getRoles = cache(async (locale: Locale) => {
  const files = await readDir(path.join(ROOT, 'careers'));
  const roles: Role[] = [];
  for (const file of files) {
    if (!file.endsWith('.json')) continue;
    const data = JSON.parse(await fs.readFile(path.join(ROOT, 'careers', file), 'utf8')) as Record<string, Role>;
    const role = data[locale] ?? data.en;
    if (!role || (role.draft && !showDrafts)) continue;
    roles.push({ ...role, slug: file.replace(/\.json$/, '') });
  }
  return roles;
});
