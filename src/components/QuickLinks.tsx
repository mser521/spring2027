import Link from 'next/link';
import type { QuickLink, SiteMetadata } from '@/lib/site-metadata';

interface QuickLinksProps {
  metadata: SiteMetadata;
  links: QuickLink[];
}

export default function QuickLinks({ metadata, links }: QuickLinksProps) {
  const { canvasUrl, officeHours } = metadata;

  return (
    <nav aria-label="Quick links" className="overflow-hidden rounded-2xl border border-line bg-white dark:bg-[#12202e] lg:sticky lg:top-20">
      <div className="flex items-center gap-2 border-b border-line bg-blue-wash px-4 py-3 dark:bg-[#183047]">
        <i className="fas fa-link text-xs text-bulldog" aria-hidden="true" />
        <h2 className="font-display text-sm font-extrabold uppercase tracking-wider text-bulldog">
          Quick links
        </h2>
      </div>
      <div className="p-3">
        <ul className="course-toc !m-0 !list-none !pl-0">
          {canvasUrl && (
            <li>
              <a href={canvasUrl} target="_blank" rel="noopener noreferrer" className="toc-link">
                Canvas <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          )}
          {links.map((link) => (
            <li key={link.url}>
              <Link href={link.url} className="toc-link">{link.title}</Link>
            </li>
          ))}
        </ul>
        {officeHours && (
          <div className="mt-3 border-t border-line px-2 pt-3 text-[0.925rem] leading-snug">
            <div className="font-bold text-bulldog">Office hours</div>
            <div className="mt-1 text-muted">
              {officeHours.days}, {officeHours.time}
            </div>
            {(officeHours.location || officeHours.note) && (
              <div className="mt-0.5 text-muted">
                {[officeHours.location, officeHours.note].filter(Boolean).join(', ')}
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
