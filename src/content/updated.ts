/**
 * When each page's copy last changed, as YYYY-MM-DD. The sitemap's <lastmod> and the pages' dateModified come from
 * here (blog posts use their own `updated` or `date` in content/blog.ts instead).
 *
 * UPDATE THE DATE WHEN YOU CHANGE A PAGE'S WORDING OR FACTS. Leave it alone for style-only changes: search engines
 * trust lastmod only while it moves when the content does.
 */
export const pageUpdated = {
  home: '2026-12-15',
  services: '2026-12-15',
  service: '2026-12-15',
  engine: '2026-12-15',
  contact: '2026-12-12',
  careers: '2026-12-13',
  blog: '2026-12-13',
  useCases: '2026-12-12',
  useCase: '2026-12-12',
  faq: '2026-12-15',
  glossary: '2026-12-13',
} as const;
