/**
 * Resolves a public asset or internal route against Astro's configured BASE_URL
 * so links (including '/' for EN home from '/id/') and assets work seamlessly on
 * localhost, GitHub Pages sub-paths, and custom domains.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;

  if (!path || path === '/') return normalizedBase;
  if (/^https?:\/\//i.test(path) || path.startsWith('mailto:') || path.startsWith('tel:')) {
    return path;
  }

  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${normalizedPath}`;
}
