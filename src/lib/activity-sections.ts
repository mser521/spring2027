export interface ActivitySection {
  id: string;
  title: string;
  html: string;
  number: number | null;
}

export interface ParsedActivity {
  introHtml: string;
  sections: ActivitySection[];
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;|&#38;|&#x26;/gi, '&')
    .replace(/&lt;|&#60;/gi, '<')
    .replace(/&gt;|&#62;/gi, '>')
    .replace(/&quot;|&#34;/gi, '"')
    .replace(/&#39;|&#x27;|&apos;/gi, "'");
}

function stripTags(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]*>/g, '')).trim();
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Splits rendered activity HTML on top-level <h2> headings so each section
 * can be rendered as its own numbered card (01, 02, 03, ...) while preserving
 * heading IDs for the Table of Contents.
 */
export function parseActivitySections(html: string): ParsedActivity {
  const h2Regex = /<h2([^>]*)>([\s\S]*?)<\/h2>/gi;
  const isInsideBlockquote = (index: number) => {
    const before = html.slice(0, index);
    const opens = (before.match(/<blockquote\b/gi) || []).length;
    const closes = (before.match(/<\/blockquote>/gi) || []).length;
    return opens > closes;
  };
  const matches = Array.from(html.matchAll(h2Regex)).filter(
    (match) => !isInsideBlockquote(match.index ?? 0)
  );

  if (matches.length === 0) {
    return { introHtml: html.trim(), sections: [] };
  }

  const noNumberRegex = /\{%\s*no-number\s*%\}/i;
  const trailingTagRegex = /(?:\s*<p>\s*\{%\s*no-number\s*%\}\s*<\/p>|\s*\{%\s*no-number\s*%\})\s*$/i;

  const rawIntro = html.slice(0, matches[0].index);
  const introHtml = rawIntro.replace(trailingTagRegex, '').trim();

  let sectionNumber = 0;
  const sections: ActivitySection[] = matches.map((match, idx) => {
    const attrs = match[1] || '';
    const rawHeading = stripTags(match[2] || '');

    const prevSlice =
      idx === 0
        ? rawIntro
        : html.slice(
            (matches[idx - 1].index ?? 0) + matches[idx - 1][0].length,
            match.index ?? html.length
          );
    const hideNumber = noNumberRegex.test(rawHeading) || trailingTagRegex.test(prevSlice);
    const title = rawHeading.replace(noNumberRegex, '').trim();
    const idMatch = attrs.match(/\bid="([^"]+)"/i);
    const id = idMatch
      ? idMatch[1].replace(/-no-number$/i, '')
      : slugify(title) || `section-${idx + 1}`;

    const bodyStart = (match.index ?? 0) + match[0].length;
    const bodyEnd = idx + 1 < matches.length ? (matches[idx + 1].index ?? html.length) : html.length;
    const bodyHtml = html.slice(bodyStart, bodyEnd).replace(trailingTagRegex, '').trim();

    const number = hideNumber ? null : ++sectionNumber;

    return { id, title, html: bodyHtml, number };
  });

  return { introHtml, sections };
}
