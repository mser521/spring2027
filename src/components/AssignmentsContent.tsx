'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import CourseHero from '@/components/CourseHero';
import QuickLinks from '@/components/QuickLinks';
import TabbedList from '@/components/TabbedList';
import type { QuickLink, SiteMetadata } from '@/lib/site-metadata';
import { assignmentLabel, CourseAssignment } from '@/lib/assignment-label';
import { useChecklist } from '@/components/schedule-entry/useChecklist';
import { daysLeft, formatDate, todayISO } from '@/lib/utils';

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
    {
      label: 'Upcoming',
      items: assignments.filter((item) => !item.due_date || item.due_date >= today),
      emptyMessage: 'No upcoming assignments.',
    },
    {
      label: 'Past',
      items: assignments.filter((item) => item.due_date && item.due_date < today).reverse(),
      emptyMessage: 'No assignments are past due yet.',
    },
  ];

  const renderItem = (item: CourseAssignment) => {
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
      <>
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
      </>
    );
  };

  return (
    <>
      <CourseHero
        title="Assignments"
        description="See what’s due and find the instructions for each assignment."
        detail="Submit in Canvas by 11:59 p.m. Eastern unless the instructions specify otherwise."
        icon="check"
      />

      <div className="mt-5 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_290px]">
        <TabbedList
          id="assignment"
          title="Assignment list"
          tabs={tabs}
          getKey={(item) => item.id}
          itemClassName="assignment-check-row flex items-center"
          renderItem={renderItem}
          header={
            <>
              <span className={checkboxColumn} />
              <div className={`grid flex-1 gap-x-3 px-5 py-2.5 ${rowGrid}`}>
                <span>Assignment</span>
                <span>Title</span>
                <span className="text-right">Due</span>
                <span className="text-right">Days left</span>
                <span />
              </div>
            </>
          }
        />
        <QuickLinks metadata={metadata} links={quickLinks} />
      </div>
    </>
  );
}
