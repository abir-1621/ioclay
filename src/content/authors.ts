/**
 * Article authors. Only real people may be added here, with their consent.
 * Until then articles are attributed to the team.
 */
export type Author = { slug: string; name: string; role: string | null; bio: string | null };

export const authors: Author[] = [{ slug: 'ioclay-team', name: 'ioclay team', role: null, bio: null }];

export const getAuthor = (slug: string) => authors.find((a) => a.slug === slug);
