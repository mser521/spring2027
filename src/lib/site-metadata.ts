import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { getAllPosts } from '@/lib/markdown';

export interface OfficeHours {
  days: string;
  time: string;
  location?: string;
  note?: string;
}

export interface QuickLink {
  title: string;
  url: string;
}

export interface SiteMetadata {
  canvasUrl?: string;
  officeHours?: OfficeHours;
  links: QuickLink[];
}

const METADATA_FILE = path.join(process.cwd(), 'content', 'config', 'metadata.md');

export function getSiteMetadata(): SiteMetadata {
  if (!fs.existsSync(METADATA_FILE)) return { links: [] };
  const data = matter(fs.readFileSync(METADATA_FILE, 'utf8')).data as {
    canvas_url?: string;
    office_hours?: OfficeHours;
    links?: QuickLink[];
  };
  return {
    canvasUrl: data.canvas_url,
    officeHours: data.office_hours,
    links: (data.links ?? []).filter((link) => link?.title && link?.url),
  };
}

const SECTIONS: { dir?: string; route: (id: string) => string }[] = [
  { route: (id) => `/${id}` },
  { dir: 'assignments', route: (id) => `/assignments/${id}` },
  { dir: 'activities', route: (id) => `/activities/${id}` },
  { dir: 'resources', route: (id) => `/resources/${id}` },
];

/** Pages whose front matter sets `quick_link: 1`, plus the links listed in metadata.md. */
export function getQuickLinks(): QuickLink[] {
  const pages = SECTIONS.flatMap(({ dir, route }) =>
    getAllPosts(dir)
      .filter((post) => post.quick_link === 1 && post.draft !== 1 && !post.excluded)
      .map((post) => ({
        title: post.quick_link_title || post.title,
        url: route(post.id),
        order: post.quick_link_order ?? Number.MAX_SAFE_INTEGER,
      }))
  ).sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

  return [...getSiteMetadata().links, ...pages.map(({ title, url }) => ({ title, url }))];
}
