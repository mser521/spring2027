/**
 * GitHub Pages project path for this site.
 *
 * This is the single source of truth for the Next.js `basePath`. Update it
 * here when the site is published under a different repository path.
 * Use an empty string when the site is served from the domain root.
 */
export const BASE_PATH = '/spring2027';

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Prefix a root-relative URL with the site base path.
 * Leaves external, protocol-relative, hash, and already-prefixed URLs unchanged.
 */
export function withBasePath(url?: string): string | undefined {
  if (!url) return url;
  if (!url.startsWith('/') || url.startsWith('//')) return url;
  if (!BASE_PATH) return url;
  if (url === BASE_PATH || url.startsWith(`${BASE_PATH}/`)) return url;
  return `${BASE_PATH}${url}`;
}

/**
 * Remove the site base path from a pathname so route checks can use app paths
 * like `/syllabus` regardless of where the site is hosted.
 */
export function stripBasePath(pathname: string): string {
  if (!pathname) return '/';
  if (!BASE_PATH) return pathname;

  if (pathname === BASE_PATH || pathname === `${BASE_PATH}/`) {
    return '/';
  }

  if (pathname.startsWith(`${BASE_PATH}/`)) {
    return pathname.slice(BASE_PATH.length) || '/';
  }

  return pathname;
}

/**
 * Prefix root-relative href/src attributes in HTML produced from markdown.
 * Next.js `Link` adds `basePath` automatically; raw markdown HTML does not.
 */
export function prefixRootRelativeUrls(html: string): string {
  if (!BASE_PATH) return html;

  const baseSegment = escapeRegExp(BASE_PATH.slice(1));
  return html.replace(
    new RegExp(`\\b(href|src)="\\/(?!\\/|${baseSegment}(?:\\/|"))([^"]*)"`, 'g'),
    `$1="${BASE_PATH}/$2"`,
  );
}

/**
 * Inline script for static export: GitHub Pages serves directories with a
 * trailing slash, while this site uses `trailingSlash: false`. Nested pages
 * are rewritten without the slash. The site root is left alone so Pages and
 * this script do not bounce forever.
 */
export function getTrailingSlashRedirectScript(): string {
  return `
    (function() {
      const path = window.location.pathname;
      const basePath = ${JSON.stringify(BASE_PATH)};
      let pathWithoutBase = path;

      if (basePath) {
        if (path === basePath || path === basePath + '/') {
          pathWithoutBase = '/';
        } else if (path.startsWith(basePath + '/')) {
          pathWithoutBase = path.slice(basePath.length) || '/';
        }
      }

      if (pathWithoutBase !== '/' && pathWithoutBase.endsWith('/')) {
        window.location.replace(path.slice(0, -1) + window.location.search + window.location.hash);
      }
    })();
  `;
}
