'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import CourseHero from '@/components/CourseHero';
import QuickLinks from '@/components/QuickLinks';
import type { QuickLink, SiteMetadata } from '@/lib/site-metadata';
import { assignmentLabel, CourseAssignment } from '@/lib/assignment-label';
import { useChecklist } from '@/components/schedule-entry/useChecklist';
import { formatDate } from '@/lib/utils';

const panel = 'rounded-2xl border border-line bg-white dark:bg-[#12202e]';

function todayISO() {
  return new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'America/New_York',
  }).format(new Date());
}

function daysLeft(dueDate: string | undefined, today: string) {
  if (!dueDate) return '';
  const days = Math.round((Date.parse(dueDate) - Date.parse(today)) / 86_400_000);
  if (days < 0) return 'Passed';
  if (days === 0) return 'Today';
  return `${days} ${days === 1 ? 'day' : 'days'}`;
}

const rowGrid = 'grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[8rem_minmax(0,1fr)_7rem_6rem_17px]';
const checkboxColumn = 'box-content w-4 shrink-0 pl-4 sm:pl-5';

function ExternalArrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

interface AssignmentsContentProps {
  assignments: CourseAssignment[];
  metadata: SiteMetadata;
  quickLinks: QuickLink[];
}

export default function AssignmentsContent({ assignments, metadata, quickLinks }: AssignmentsContentProps) {
  const [tab, setTab] = useState<'Upcoming' | 'Past'>('Upcoming');
  const today = todayISO();
  // Days left depend on the viewer's date, so compute them after hydration rather than at build time.
  const [clientToday, setClientToday] = useState<string | null>(null);
  useEffect(() => setClientToday(todayISO()), []);
  const itemIds = useMemo(
    () => assignments.filter((item) => item.draft !== 1).map((item) => item.id),
    [assignments]
  );
  const checklist = useChecklist(itemIds, { enableLocalStorage: true, storagePrefix: 'assignments' });

  const tabs = [
    { label: 'Upcoming' as const, items: assignments.filter((item) => !item.due_date || item.due_date >= today) },
    { label: 'Past' as const, items: assignments.filter((item) => item.due_date && item.due_date < today).reverse() },
  ];

  return (
    <>
      <CourseHero
        title="Assignments"
        description="See what’s due and find the instructions for each assignment."
        detail="Submit in Canvas by 11:59 p.m. Eastern unless the instructions specify otherwise."
        icon="check"
      />

      <div className="mt-5 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_290px]">
      <section aria-labelledby="assignments-list" className={`${panel} overflow-hidden`}>
        <h2 id="assignments-list" className="sr-only">Assignment list</h2>
        <div role="tablist" aria-labelledby="assignments-list" className="flex gap-4 border-b border-line px-4 sm:px-5">
          {tabs.map(({ label }, index) => (
            <button
              key={label}
              id={`assignment-tab-${label}`}
              type="button"
              role="tab"
              aria-selected={tab === label}
              aria-controls={`assignment-panel-${label}`}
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
                document.getElementById(`assignment-tab-${nextTab}`)?.focus();
              }}
              className={`min-h-12 cursor-pointer border-b-2 px-2 text-sm font-bold focus-visible:-outline-offset-4 ${tab === label ? 'border-bulldog text-bulldog' : 'border-transparent text-muted hover:text-bulldog'}`}
            >
              {label}
            </button>
          ))}
        </div>

        {tabs.map(({ label, items }) => (
          <div
            key={label}
            id={`assignment-panel-${label}`}
            role="tabpanel"
            aria-labelledby={`assignment-tab-${label}`}
            hidden={tab !== label}
            tabIndex={0}
            className="focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-bulldog"
          >
            {items.length ? (
              <>
                <div aria-hidden="true" className="hidden items-center border-b border-line bg-blue-wash text-xs font-bold uppercase tracking-wider text-muted dark:bg-[#183047] sm:flex">
                  <span className={checkboxColumn} />
                  <div className={`grid flex-1 gap-x-3 px-5 py-2.5 ${rowGrid}`}>
                    <span>Assignment</span>
                    <span>Title</span>
                    <span className="text-right">Due</span>
                    <span className="text-right">Days left</span>
                    <span />
                  </div>
                </div>
                <ul className="divide-y divide-line">
                  {items.map((item) => {
                    const isDraft = item.draft === 1;
                    const isChecked = !isDraft && checklist.isChecked(item.id);
                    const href = item.external_url || `/assignments/${item.id}`;
                    const rowClass = `grid min-h-16 items-center gap-x-3 gap-y-1 px-4 py-3 hover:bg-blue-wash focus-visible:-outline-offset-2 sm:px-5 ${rowGrid} ${isChecked ? 'opacity-60' : ''}`;
                    const remaining = clientToday ? daysLeft(item.due_date, clientToday) : '';
                    const daysLeftCell = (
                      <span className={`row-start-4 text-sm sm:col-start-4 sm:row-start-1 sm:text-right ${remaining === 'Today' ? 'font-bold text-bulldog' : 'text-muted'}`}>
                        {remaining && <span className="sr-only">Days left: </span>}
                        {remaining}
                      </span>
                    );

                    return (
                      <li key={item.id} className="assignment-check-row flex items-center">
                        {isDraft && <span aria-hidden="true" className={checkboxColumn} />}
                        {!isDraft && (
                          <label className="flex items-center self-stretch pl-4 sm:pl-5">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => checklist.toggleChecked(item.id)}
                              aria-label={`Mark assignment "${assignmentLabel(item)}" as ${isChecked ? 'incomplete' : 'complete'}`}
                              className="h-4 w-4 rounded border-2 border-line accent-bulldog"
                            />
                          </label>
                        )}
                        {isDraft ? (
                          <div className={`${rowClass} flex-1`}>
                            <span className="text-sm font-bold text-bulldog">{assignmentLabel(item)}</span>
                            <span className="col-start-1 row-start-2 text-[15px] font-semibold sm:col-start-2 sm:row-start-1">{item.title}</span>
                            <span className="row-start-3 text-sm text-muted sm:col-start-3 sm:row-start-1 sm:text-right">
                              {item.due_date ? formatDate(item.due_date) : 'Date not posted'}
                            </span>
                            {daysLeftCell}
                          </div>
                        ) : (
                          <Link href={href} className={`${rowClass} flex-1 ${isChecked ? 'line-through' : ''}`} {...(item.external_url ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                            <span className="text-sm font-bold text-bulldog">{assignmentLabel(item)}</span>
                            <span className="col-start-1 row-start-2 text-[15px] font-semibold sm:col-start-2 sm:row-start-1">{item.title}</span>
                            <span className="row-start-3 text-sm text-muted sm:col-start-3 sm:row-start-1 sm:text-right">
                              {item.due_date ? <time dateTime={item.due_date}>{formatDate(item.due_date)}</time> : 'Date not posted'}
                            </span>
                            {daysLeftCell}
                            <span className="col-start-2 row-span-4 row-start-1 text-bulldog sm:col-start-5 sm:row-span-1">
                              <ExternalArrow />
                            </span>
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </>
            ) : (
              <p className="px-4 py-5 text-sm text-muted sm:px-5">
                {label === 'Past' ? 'No assignments are past due yet.' : 'No upcoming assignments.'}
              </p>
            )}
          </div>
        ))}
      </section>
      <QuickLinks metadata={metadata} links={quickLinks} />
      </div>
    </>
  );
}
