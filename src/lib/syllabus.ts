export interface SyllabusGlanceItem {
  label: string;
  html: string;
  text: string;
}

export interface SyllabusSection {
  id: string;
  title: string;
  html: string;
}

export interface ParsedSyllabus {
  glance: SyllabusGlanceItem[];
  sections: SyllabusSection[];
}

function decodeEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&#x26;/gi, '&')
    .replace(/&#38;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function stripTags(html: string): string {
  return decodeEntities(html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-') || 'section';
}

export function parseSyllabusHtml(html: string): ParsedSyllabus {
  const tableMatch = html.match(/<table[\s\S]*?<\/table>/i);
  const glance: SyllabusGlanceItem[] = [];

  if (tableMatch) {
    const rowRegex = /<tr[^>]*>\s*<t[dh][^>]*>([\s\S]*?)<\/t[dh]>\s*<t[dh][^>]*>([\s\S]*?)<\/t[dh]>\s*<\/tr>/gi;
    let rowMatch: RegExpExecArray | null;
    while ((rowMatch = rowRegex.exec(tableMatch[0])) !== null) {
      const label = stripTags(rowMatch[1]);
      if (!label) continue;
      glance.push({
        label,
        html: rowMatch[2].trim(),
        text: stripTags(rowMatch[2]),
      });
    }
  }

  const remainder = tableMatch ? html.replace(tableMatch[0], '') : html;
  const headingRegex = /<h2\b([^>]*)>([\s\S]*?)<\/h2>/gi;
  const headings: Array<{ index: number; end: number; title: string; id?: string }> = [];
  let headingMatch: RegExpExecArray | null;

  while ((headingMatch = headingRegex.exec(remainder)) !== null) {
    const idMatch = headingMatch[1].match(/\bid=["']([^"']+)["']/i);
    headings.push({
      index: headingMatch.index,
      end: headingMatch.index + headingMatch[0].length,
      title: stripTags(headingMatch[2]),
      id: idMatch?.[1],
    });
  }

  const usedIds = new Set<string>();
  const sections: SyllabusSection[] = headings.map((heading, index) => {
    const nextIndex = headings[index + 1]?.index ?? remainder.length;
    let id = heading.id || slugify(heading.title);
    let suffix = 2;
    while (usedIds.has(id)) {
      id = `${heading.id || slugify(heading.title)}-${suffix}`;
      suffix += 1;
    }
    usedIds.add(id);

    return {
      id,
      title: heading.title,
      html: remainder.slice(heading.end, nextIndex).trim(),
    };
  });

  return { glance, sections };
}

export function glanceValue(glance: SyllabusGlanceItem[], label: string): SyllabusGlanceItem | undefined {
  return glance.find((item) => item.label.toLowerCase() === label.toLowerCase());
}
