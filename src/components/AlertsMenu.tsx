'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ScheduleAssignment } from '@/lib/schedule-assignments';
import { withBasePath } from '@/lib/utils';

export interface AlertReading {
  citation: string;
  url?: string;
}

export interface AlertMeeting {
  weekId: string;
  weekTitle: string;
  weekStartDate: string;
  weekEndDate: string;
  date: string;
  isoDate: string;
  topic: string;
  holiday?: boolean;
  readings: AlertReading[];
}

export interface AlertsData {
  meetings: AlertMeeting[];
  assignments: ScheduleAssignment[];
}

function todayISO() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/New_York',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

function addDaysISO(iso: string, days: number) {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

function formatShortDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(dt);
}

function assignmentLabel(assignment: ScheduleAssignment) {
  if (assignment.type && assignment.num) {
    const kind = assignment.type.toLowerCase() === 'assignment'
      ? 'Homework'
      : assignment.type.replace(/\b\w/g, (char) => char.toUpperCase());
    return `${kind} ${assignment.num}`;
  }
  return assignment.title;
}

export default function AlertsMenu({ data }: { data: AlertsData }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const { thisWeekMeetings, nextPrepMeeting, dueSoon } = useMemo(() => {
    const today = todayISO();
    // const today = '2027-01-12'; // TEMP test override: revert to todayISO()
    const inTwoWeeks = addDaysISO(today, 14);
    const inOneWeek = addDaysISO(today, 7);

    const activeMeetings = data.meetings.filter((m) => !m.holiday);
    const weekMeetings = activeMeetings.filter((m) => {
      const weekSunday = addDaysISO(m.weekStartDate, -2);
      const weekSaturday = addDaysISO(m.weekEndDate, 2);
      return today >= weekSunday && today <= weekSaturday;
    });

    const nextPrep =
      activeMeetings.find(
        (m) => m.isoDate >= today && m.isoDate <= inOneWeek && m.readings.length > 0
      ) ?? null;

    const due = data.assignments
      .filter((a) => {
        if (a.excluded) return false;
        if (a.draft === 1) return false;
        if (a.hide_from_list === 1) return false;
        if (!a.due_date) return false;
        return a.due_date >= today && a.due_date <= inTwoWeeks;
      })
      .sort((a, b) => (a.due_date || '').localeCompare(b.due_date || ''));

    return { thisWeekMeetings: weekMeetings, nextPrepMeeting: nextPrep, dueSoon: due };
  }, [data]);

  const hasAlerts = Boolean(thisWeekMeetings.length > 0 || nextPrepMeeting || dueSoon.length > 0);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="What's next alerts"
        className={`relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border transition-colors focus:outline-none ${
          open
            ? 'border-bulldog bg-blue-wash text-ink dark:border-[#8fb4ea] dark:bg-[#152536] dark:text-white'
            : 'border-transparent text-gray-800 hover:bg-gray-200 dark:text-gray-100 dark:hover:bg-gray-800'
        }`}
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
          />
        </svg>
        {hasAlerts && (
          <span
            aria-hidden="true"
            className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-bulldog dark:bg-[#8fb4ea]"
          />
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="What's next"
          className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl border border-gray-200 bg-white p-5 text-left shadow-xl dark:border-gray-700 dark:bg-[#12202e] z-50"
        >
          <p className="text-xs font-bold tracking-[0.12em] text-gray-500 uppercase dark:text-gray-400">
            What&apos;s Next
          </p>

          <div className="mt-3 divide-y divide-gray-200 dark:divide-gray-700">
            <section className="pb-5">
              <h3 className="!mt-0 !mb-1.5 text-sm font-extrabold tracking-wide text-gray-900 uppercase dark:text-gray-100">
                This Week
              </h3>
              {thisWeekMeetings.length > 0 ? (
                <ul className="space-y-1.5 !m-0 !pl-4 list-disc">
                  {thisWeekMeetings.map((meeting, idx) => (
                    <li key={idx} className="text-sm text-gray-800 dark:text-gray-200">
                      <Link
                        href={`/#${meeting.weekId}`}
                        onClick={() => {
                          setOpen(false);
                          window.dispatchEvent(new CustomEvent('schedule:open-week', { detail: meeting.weekId }));
                        }}
                        className="font-medium text-bulldog hover:underline dark:text-[#8fb4ea] !border-0"
                      >
                        {meeting.date}: {meeting.topic}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-700 dark:text-gray-300">No class this week</p>
              )}
            </section>

            <section className="pt-3 pb-5">
              <h3 className="!mt-0 !mb-1.5 text-sm font-extrabold tracking-wide text-gray-900 uppercase dark:text-gray-100">
                Upcoming Class Prep / Readings
              </h3>
              {nextPrepMeeting ? (
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                    For {nextPrepMeeting.date}
                  </p>
                  <ol className="space-y-1 !m-0 !p-0 !list-none">
                    {nextPrepMeeting.readings.map((reading, idx) => (
                      <li key={idx} className="flex gap-2 text-sm text-gray-800 dark:text-gray-200">
                        <span className="w-5 shrink-0 text-right font-semibold tabular-nums text-gray-500 dark:text-gray-400">{idx + 1}.</span>
                        <span>
                        {reading.url ? (
                          <a
                            href={withBasePath(reading.url)}
                            target={reading.url.startsWith('http') ? '_blank' : undefined}
                            rel={reading.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="text-bulldog hover:underline dark:text-[#8fb4ea] !border-0"
                          >
                            {reading.citation}
                          </a>
                        ) : (
                          reading.citation
                        )}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : (
                <p className="text-sm text-gray-700 dark:text-gray-300">No upcoming class prep yet.</p>
              )}
            </section>

            <section className="pt-3">
              <h3 className="!mt-0 !mb-1.5 text-sm font-extrabold tracking-wide text-gray-900 uppercase dark:text-gray-100">
                Due Soon
              </h3>
              {dueSoon.length > 0 ? (
                <ul className="space-y-1.5 !m-0 !pl-4 list-disc">
                  {dueSoon.map((assignment) => (
                    <li key={assignment.id} className="text-sm text-gray-800 dark:text-gray-200">
                      <div className="flex items-baseline justify-between gap-2">
                        {assignment.external_url ? (
                          <a
                            href={assignment.external_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setOpen(false)}
                            className="font-semibold text-bulldog hover:underline dark:text-[#8fb4ea] !border-0"
                          >
                            {assignmentLabel(assignment)}
                          </a>
                        ) : (
                          <Link
                            href={`/assignments/${assignment.id}`}
                            onClick={() => setOpen(false)}
                            className="font-semibold text-bulldog hover:underline dark:text-[#8fb4ea] !border-0"
                          >
                            {assignmentLabel(assignment)}
                          </Link>
                        )}
                        {assignment.due_date && (
                          <time dateTime={assignment.due_date} className="shrink-0 text-xs text-gray-500 dark:text-gray-400">
                            {formatShortDate(assignment.due_date)}
                          </time>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-700 dark:text-gray-300">No assignments due in the next 2 weeks.</p>
              )}
              <div className="mt-3">
                <Link
                  href="/assignments"
                  onClick={() => setOpen(false)}
                  className="text-xs font-bold text-bulldog hover:underline dark:text-[#8fb4ea] !border-0"
                >
                  All assignments →
                </Link>
              </div>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
