'use client';

import { ReactNode, useState } from 'react';

export interface ListTab<T> {
  label: string;
  items: T[];
  emptyMessage: string;
}

interface TabbedListProps<T> {
  id: string;
  title: string;
  tabs: ListTab<T>[];
  header: ReactNode;
  getKey: (item: T) => string;
  renderItem: (item: T) => ReactNode;
  itemClassName?: string;
}

export default function TabbedList<T>({ id, title, tabs, header, getKey, renderItem, itemClassName }: TabbedListProps<T>) {
  const [tab, setTab] = useState(tabs[0]?.label);
  const headingId = `${id}-list`;

  return (
    <section aria-labelledby={headingId} className="overflow-hidden rounded-2xl border border-line bg-white dark:bg-[#12202e]">
      <h2 id={headingId} className="sr-only">{title}</h2>
      <div role="tablist" aria-labelledby={headingId} className="flex gap-4 border-b border-line px-4 sm:px-5">
        {tabs.map(({ label }, index) => (
          <button
            key={label}
            id={`${id}-tab-${label}`}
            type="button"
            role="tab"
            aria-selected={tab === label}
            aria-controls={`${id}-panel-${label}`}
            tabIndex={tab === label ? 0 : -1}
            onClick={() => setTab(label)}
            onKeyDown={(event) => {
              const nextIndex =
                event.key === 'Home' ? 0
                  : event.key === 'End' ? tabs.length - 1
                  : event.key === 'ArrowRight' ? (index + 1) % tabs.length
                  : event.key === 'ArrowLeft' ? (index + tabs.length - 1) % tabs.length
                  : -1;
              if (nextIndex === -1) return;
              event.preventDefault();
              const nextTab = tabs[nextIndex].label;
              setTab(nextTab);
              document.getElementById(`${id}-tab-${nextTab}`)?.focus();
            }}
            className={`min-h-12 cursor-pointer border-b-2 px-2 text-sm font-bold focus-visible:-outline-offset-4 ${tab === label ? 'border-bulldog text-bulldog' : 'border-transparent text-muted hover:text-bulldog'}`}
          >
            {label}
          </button>
        ))}
      </div>

      {tabs.map(({ label, items, emptyMessage }) => (
        <div
          key={label}
          id={`${id}-panel-${label}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${label}`}
          hidden={tab !== label}
          tabIndex={0}
          className="focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-bulldog"
        >
          {items.length ? (
            <>
              <div aria-hidden="true" className="hidden items-center border-b border-line bg-blue-wash text-xs font-bold uppercase tracking-wider text-muted dark:bg-[#183047] sm:flex">
                {header}
              </div>
              <ul className="divide-y divide-line">
                {items.map((item) => (
                  <li key={getKey(item)} className={itemClassName}>
                    {renderItem(item)}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="px-4 py-5 text-sm text-muted sm:px-5">{emptyMessage}</p>
          )}
        </div>
      ))}
    </section>
  );
}
