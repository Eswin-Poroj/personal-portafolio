import type { Locale } from '../../domain/portfolio';

/**
 * Every URL the UI builds goes through here, so the two languages can't drift.
 *   es: /            /proyectos/:slug
 *   en: /en          /en/projects/:slug
 */
export const paths = {
  home: (locale: Locale) => (locale === 'es' ? '/' : '/en'),
  section: (locale: Locale, id: string) => `${locale === 'es' ? '/' : '/en'}#${id}`,
  project: (locale: Locale, slug: string) => (locale === 'es' ? `/proyectos/${slug}` : `/en/projects/${slug}`),
};

/** The same page in the other language: keeps the project slug when there is one. */
export function alternatePath(pathname: string, to: Locale): string {
  const slug = pathname.match(/^\/(?:en\/projects|proyectos)\/([^/]+)/)?.[1];
  return slug ? paths.project(to, slug) : paths.home(to);
}
