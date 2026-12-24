'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import CourseHero from '@/components/CourseHero';
import type { CourseResourceGroup } from '@/lib/course-resources';

const panel = 'rounded-2xl border border-line bg-white dark:bg-[#12202e]';
const field = 'min-h-11 w-full rounded-lg border border-field-line bg-white px-3 text-sm text-ink placeholder:text-muted dark:bg-[#12202e]';

function ExternalArrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

export default function ResourcesContent({ groups }: { groups: CourseResourceGroup[] }) {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('All');
  const search = query.trim().toLowerCase();
  const topics = ['All', ...groups.map((group) => group.title)];

  const filtered = useMemo(() => {
    return groups
      .filter((group) => topic === 'All' || topic === group.title)
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => `${group.title} ${item.title}`.toLowerCase().includes(search)),
      }))
      .filter((group) => group.items.length > 0);
  }, [groups, search, topic]);

  const count = filtered.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <>
      <CourseHero
        title="Course Resources"
        description="Find technical resources, examples, and quick references."
        detail="Browse by topic or search for the resource you need."
        icon="layers"
      />

      <section aria-labelledby="resource-library" className="mt-5">
        <div className={`${panel} space-y-3 p-4 sm:p-5`}>
          <h2 id="resource-library" className="sr-only">Resource library</h2>
          <label className="block max-w-md text-sm font-bold">
            Search resources
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try “Anaconda” or “Tableau”"
              className={`${field} mt-1 font-normal`}
            />
          </label>
          <div role="group" aria-label="Filter resource topic" className="flex flex-wrap gap-2">
            {topics.map((value) => (
              <button
                type="button"
                key={value}
                aria-pressed={value === topic}
                onClick={() => setTopic(value)}
                className={`min-h-11 cursor-pointer rounded-lg border px-3 text-sm font-bold ${value === topic ? 'border-bulldog bg-blue-tint text-bulldog' : 'border-line bg-white text-muted hover:bg-blue-wash dark:bg-[#12202e]'}`}
              >
                {value}
              </button>
            ))}
          </div>
          <p role="status" className="text-sm text-muted">{count} {count === 1 ? 'resource' : 'resources'}</p>
        </div>

        {count === 0 ? (
          <p className={`${panel} mt-4 p-5 text-sm text-muted`}>No resources match. Try another search or choose All topics.</p>
        ) : (
          <div
            className={`mt-4 grid grid-flow-dense gap-4 ${
              filtered.length === 1
                ? 'grid-cols-1'
                : filtered.length >= 4
                  ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                  : 'grid-cols-1 md:grid-cols-2'
            }`}
          >
            {filtered.map((group) => {
              const isTall = filtered.length > 2 && group.items.length >= 4;
              return (
                <article
                  key={group.title}
                  className={`${panel} flex h-full flex-col overflow-hidden ${isTall ? 'md:row-span-2' : ''}`}
                >
                  <div className="border-b border-line bg-paper px-4 py-4 sm:px-5">
                    <h3 className="font-display text-lg font-extrabold">{group.title}</h3>
                    {group.description && <p className="mt-1 text-sm text-muted">{group.description}</p>}
                  </div>
                  <ul className="divide-y divide-line">
                    {group.items.map((item) => (
                      <li key={item.id}>
                        <Link
                          href={`/resources/${item.id}`}
                          className="flex min-h-11 items-center justify-between gap-3 px-4 py-2 text-sm font-bold text-bulldog hover:bg-blue-wash focus-visible:-outline-offset-2 sm:px-5"
                        >
                          {item.title}
                          <ExternalArrow />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
