'use client';

import Link from 'next/link';
import clsx from 'clsx';

export interface QuickLinkItem {
  id: string;
  title: string;
  featured?: boolean;
  section: 'resources' | 'activities';
}

// The "Featured Quick Links" and "Quick Links" boxes shown at the top of the side navigation.
export default function QuickLinksBoxes({ links, className }: { links: QuickLinkItem[]; className?: string }) {
  return (
    <div className={className}>
      {[
        { title: 'Featured Quick Links', featured: true },
        { title: 'Quick Links', featured: false },
      ].map(({ title, featured }) => {
        const group = links.filter(link => Boolean(link.featured) === featured);
        if (group.length === 0) return null;
        return (
          <div key={title} className={clsx(
            'mb-6 p-4',
            featured ? 'bg-amber-100 dark:bg-amber-950' : 'bg-gray-100 dark:bg-gray-800'
          )}>
            <h2 className="!text-lg !font-normal text-gray-800 dark:text-gray-100 !m-0 !mb-4">{title}</h2>
            <div className="space-y-2">
              {group.map(link => (
                <div key={`${link.section}/${link.id}`}>
                  <Link
                    href={`/${link.section}/${link.id}`}
                    className="!border-0 !text-sm text-gray-800 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 block"
                  >
                    {link.title}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
