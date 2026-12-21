'use client'

import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Week from '@/components/schedule-entry/Week';
import ScheduleIcon from '@/components/schedule-entry/ScheduleIcons';
import { getCourseConfig } from '@/lib/config';
import { formatDate } from '@/lib/utils';
import { Topic, TopicWeek } from '@/lib/topics';
import { ScheduleAssignment } from '@/lib/schedule-assignments';

interface ScheduleContentProps {
  topics: Topic[];
  assignments: ScheduleAssignment[];
}

function weekKeyFor(week: TopicWeek) {
  return `week-${week.id}`;
}

function weeksFor(topic: Topic): TopicWeek[] {
  if (topic.weeks && topic.weeks.length > 0) return topic.weeks;
  return [{
    id: `topic-${topic.id}`,
    number: topic.id,
    title: topic.title,
    dateRange: '',
    startDate: '',
    endDate: '',
    meetings: topic.meetings,
  }];
}

function todayISO() {
  return new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'America/New_York',
  }).format(new Date());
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

function ScheduleArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 470 220" fill="none" className="pointer-events-none absolute right-0 bottom-0 hidden h-full w-auto md:block">
      <defs>
        <pattern id="schedule-dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.15" className="fill-morning" />
        </pattern>
      </defs>
      <circle cx="345" cy="113" r="124" className="fill-bulldog" />
      <circle cx="345" cy="113" r="123" fill="url(#schedule-dots)" opacity=".45" />
      <circle cx="345" cy="113" r="151" className="stroke-morning" opacity=".5" />
      <circle cx="345" cy="113" r="175" className="stroke-morning" opacity=".3" />
      <g transform="rotate(9 317 111)">
        <rect x="255" y="46" width="128" height="133" rx="15" className="fill-evening stroke-morning" />
      </g>
      <g transform="rotate(-8 321 107)">
        <rect x="224" y="44" width="187" height="128" rx="15" className="fill-blue-tint stroke-daybreak" />
        <path d="M224 75h187" className="stroke-daybreak" />
        <path d="M259 37v18m116-18v18" className="stroke-morning" strokeWidth="6" strokeLinecap="round" />
        <rect x="239" y="89" width="72" height="66" rx="8" className="fill-daybreak" />
        <rect x="322" y="89" width="73" height="66" rx="8" fill="#dceae4" />
        <path d="M250 106h17m-17 14h47m-47 10h32" className="stroke-bulldog" strokeWidth="3" strokeLinecap="round" />
        <path d="M333 106h17m-17 14h47m-47 10h32" className="stroke-evergreen" strokeWidth="3" strokeLinecap="round" />
      </g>
      <path d="M206 58v18m-9-9h18m211 87v20m-10-10h20" className="stroke-morning" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function ScheduleContent({ topics, assignments }: ScheduleContentProps) {
  const courseConfig = getCourseConfig();
  const [weekStates, setWeekStates] = useState<Record<string, boolean>>({});
  const [isExpandedAll, setIsExpandedAll] = useState(false);

  const allWeeks = useMemo(
    () => topics.flatMap((topic) => weeksFor(topic).map((week) => ({ topic, week }))),
    [topics]
  );

  useLayoutEffect(() => {
    if (typeof window === 'undefined') return;

    const savedStates: Record<string, boolean> = {};
    let expandedCount = 0;
    let weekCount = 0;

    topics.forEach((topic) => {
      weeksFor(topic).forEach((week) => {
        weekCount += 1;
        const weekKey = weekKeyFor(week);
        const savedState = localStorage.getItem(weekKey);
        if (savedState !== null) {
          const expanded = JSON.parse(savedState);
          savedStates[weekKey] = expanded;
          if (expanded) expandedCount += 1;
        }
      });
    });

    setWeekStates(savedStates);
    setIsExpandedAll(weekCount > 0 && expandedCount === weekCount);
  }, [topics]);

  const setWeekState = (weekKey: string, show: boolean) => {
    setWeekStates((prev) => ({
      ...prev,
      [weekKey]: show,
    }));
    if (typeof window !== 'undefined') {
      localStorage.setItem(weekKey, JSON.stringify(show));
    }
  };

  const setAllWeekStates = (expanded: boolean) => {
    const newStates: Record<string, boolean> = {};
    topics.forEach((topic) => {
      weeksFor(topic).forEach((week) => {
        const weekKey = weekKeyFor(week);
        newStates[weekKey] = expanded;
        localStorage.setItem(weekKey, JSON.stringify(expanded));
      });
    });
    setWeekStates(newStates);
  };

  const handleToggleAll = () => {
    const nextExpanded = !isExpandedAll;
    setIsExpandedAll(nextExpanded);
    setAllWeekStates(nextExpanded);
  };

  const handleToggleWeek = (week: TopicWeek) => {
    const weekKey = weekKeyFor(week);
    setWeekState(weekKey, !weekStates[weekKey]);
  };

  const today = todayISO();
  const firstWeek = allWeeks[0]?.week;
  const lastWeek = allWeeks[allWeeks.length - 1]?.week;
  const beforeTerm = Boolean(firstWeek?.startDate && today < firstWeek.startDate);
  const afterTerm = Boolean(lastWeek?.endDate && today > lastWeek.endDate);
  const current = allWeeks.find(({ week }) => week.startDate && week.endDate && today >= week.startDate && today <= week.endDate);
  const featuredEntry = current
    ?? (beforeTerm ? allWeeks[0] : undefined)
    ?? allWeeks.find(({ week }) => week.startDate && week.startDate >= today)
    ?? allWeeks[allWeeks.length - 1];
  const featured = featuredEntry?.week;
  const featuredModuleIndex = featuredEntry
    ? topics.findIndex((topic) => topic.id === featuredEntry.topic.id)
    : -1;
  const featuredHeading = beforeTerm ? 'First Week' : current ? 'This Week' : afterTerm ? 'Final Week' : 'Next Week';

  const upcomingAssignments = useMemo(() => {
    return assignments
      .filter((assignment) => {
        if (assignment.excluded) return false;
        if (assignment.draft === 1) return false;
        if (assignment.hide_from_list === 1) return false;
        if (!assignment.due_date) return false;
        return assignment.due_date >= today;
      })
      .sort((a, b) => (a.due_date || '').localeCompare(b.due_date || ''))
      .slice(0, 2);
  }, [assignments, today]);

  const goToWeek = (week: TopicWeek) => {
    const isHoliday = week.meetings.length > 0 && week.meetings.every((meeting) => meeting.holiday);
    if (!isHoliday) {
      setWeekState(weekKeyFor(week), true);
    }
    requestAnimationFrame(() => {
      document.getElementById(week.id)?.scrollIntoView({ block: 'start' });
    });
  };

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const match = allWeeks.find(({ week }) => week.id === hash);
    if (match) goToWeek(match.week);
    // Only handle the initial hash once weeks are available.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allWeeks.length]);

  return (
    <div className="schedule-content" suppressHydrationWarning>
      <section className="relative isolate overflow-hidden rounded-2xl bg-ink px-5 py-5 text-white sm:px-8 sm:py-6 lg:px-9">
        <ScheduleArt />
        <div className="relative md:max-w-[60%]">
          <p className="mb-2 flex items-center gap-2 text-sm font-bold tracking-[.1em] text-daybreak uppercase">
            <span className="size-2 rounded-full bg-morning" />
            {courseConfig.courseNumber}
            <span aria-hidden="true">·</span>
            {courseConfig.semester}
          </p>
          <h1 className="font-display text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-[42px] lg:text-[48px]">
            Course Schedule
          </h1>
          <p className="mt-2 text-base text-blue-tint">Tuesday classes, Thursday labs, and assignment deadlines.</p>
          <p className="mt-1 text-sm text-daybreak">The schedule may change during the semester.</p>
        </div>
      </section>

      <div className="mt-5 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_310px]">
        <section aria-labelledby="featured-title" className="rounded-2xl border border-line bg-white px-4 pt-4 pb-1 sm:px-5 dark:bg-[#12202e]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-blue-tint text-bulldog">
                <ScheduleIcon name="calendar" size={19} />
              </span>
              <div>
                <h2 id="featured-title" className="font-display text-lg font-extrabold tracking-tight">
                  {featuredHeading}
                </h2>
                <p className="mt-0.5 text-sm text-muted">{featured?.title}</p>
              </div>
            </div>
            {featured?.dateRange && (
              <span className="rounded-full bg-blue-wash px-3 py-1 text-sm font-bold text-bulldog">
                {featured.dateRange}
              </span>
            )}
          </div>
          <div className="divide-y divide-line">
            {featured?.meetings.map((meeting, index) => {
              const isHoliday = Boolean(meeting.holiday) || meeting.type === 'holiday';
              const isLab = meeting.type === 'lab';
              const weekday = meeting.date.startsWith('Th') ? 'Thursday' : meeting.date.startsWith('Tu') ? 'Tuesday' : meeting.date;
              const tone = isHoliday
                ? 'bg-blue-wash text-muted'
                : isLab
                  ? 'bg-[#e7f1ec] text-evergreen dark:bg-[#1b332c]'
                  : 'bg-blue-tint text-bulldog';
              return (
                <article key={`${featured.id}-${index}`} className="grid gap-2 py-3.5 sm:grid-cols-[7rem_minmax(0,1fr)] sm:items-center sm:gap-4">
                  <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-sm leading-5 font-bold ${tone}`}>
                    <ScheduleIcon name={isHoliday ? 'holiday' : isLab ? 'flask' : meeting.type === 'presentation' ? 'presentation' : 'book'} size={14} />
                    {weekday}
                  </span>
                  <p className="font-sans text-[15px] leading-snug font-semibold">{meeting.topic}</p>
                </article>
              );
            })}
            {featured && featured.meetings.length === 0 && (
              <p className="py-4 text-sm text-muted">No class this week.</p>
            )}
          </div>
          {featured && (
            <a
              href={`#${featured.id}`}
              onClick={(event) => {
                event.preventDefault();
                goToWeek(featured);
              }}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-bold text-bulldog hover:underline"
            >
              View this week in the schedule
              <ScheduleIcon name="arrow" size={16} />
            </a>
          )}
        </section>

        <aside aria-labelledby="deadlines-title" className="rounded-2xl border border-line bg-white px-4 pt-4 pb-1 sm:px-5 dark:bg-[#12202e]">
          <div className="flex items-center gap-3 border-b border-line pb-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-[#fcf0de] text-[#805022] dark:bg-[#3a2a18] dark:text-[#f0c48a]">
              <ScheduleIcon name="clock" size={19} />
            </span>
            <h2 id="deadlines-title" className="font-display text-lg font-extrabold tracking-tight">
              Upcoming Due Dates
            </h2>
          </div>
          <ul className="divide-y divide-line">
            {upcomingAssignments.map((assignment) => (
              <li key={assignment.id}>
                {assignment.external_url ? (
                  <a
                    href={assignment.external_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-13 flex-wrap items-center justify-between gap-x-2 rounded-sm py-2 text-sm hover:text-bulldog"
                  >
                    <span className="font-bold">{assignmentLabel(assignment)}</span>
                    {assignment.due_date && (
                      <time dateTime={assignment.due_date} className="text-muted">{formatDate(assignment.due_date)}</time>
                    )}
                  </a>
                ) : (
                  <Link
                    href={`/assignments/${assignment.id}`}
                    className="flex min-h-13 flex-wrap items-center justify-between gap-x-2 rounded-sm py-2 text-sm hover:text-bulldog"
                  >
                    <span className="font-bold">{assignmentLabel(assignment)}</span>
                    {assignment.due_date && (
                      <time dateTime={assignment.due_date} className="text-muted">{formatDate(assignment.due_date)}</time>
                    )}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          {upcomingAssignments.length === 0 && (
            <p className="py-4 text-sm text-muted">No upcoming deadlines.</p>
          )}
          <Link href="/assignments" className="inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-bold text-bulldog hover:underline">
            All assignments
            <ScheduleIcon name="arrow" size={16} />
          </Link>
        </aside>
      </div>

      <section aria-labelledby="semester-title" className="mt-8">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-x-5 gap-y-2">
          <div>
            <h2 id="semester-title" className="font-display text-[28px] font-extrabold tracking-[-.035em]">
              Full Semester
            </h2>
            <p className="mt-0.5 text-sm text-muted">Open a week to see activities and readings.</p>
          </div>
          <button
            type="button"
            onClick={handleToggleAll}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-line bg-white px-3 text-sm font-bold text-bulldog hover:bg-blue-wash dark:bg-[#12202e]"
          >
            <ScheduleIcon name="chevron" size={16} className={isExpandedAll ? 'rotate-180' : ''} />
            {isExpandedAll ? 'Collapse all weeks' : 'Expand all weeks'}
          </button>
        </div>

        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_310px]">
          <nav aria-label="Jump to module" className="rounded-2xl border border-line bg-white p-4 lg:sticky lg:top-20 lg:col-start-2 lg:row-start-1 dark:bg-[#12202e]">
            <p className="px-2 pb-1 font-display text-sm font-extrabold">Jump to module</p>
            <ul className="grid gap-0.5 sm:grid-cols-2 lg:grid-cols-1">
              {topics.map((topic, index) => (
                <li key={topic.id}>
                  <a
                    href={`#module-${topic.id}`}
                    className={`flex min-h-11 items-center gap-2.5 rounded-lg px-2 text-sm font-bold hover:bg-blue-tint ${
                      featuredModuleIndex === index ? 'bg-blue-wash text-bulldog' : 'text-muted'
                    }`}
                  >
                    <span className="rounded-md bg-blue-tint px-1.5 py-0.5 text-xs font-bold text-bulldog">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {topic.short || topic.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-4 lg:col-start-1 lg:row-start-1">
            {topics.map((topic, index) => (
              <section
                key={topic.id}
                id={`module-${topic.id}`}
                aria-labelledby={`module-heading-${topic.id}`}
                tabIndex={-1}
                className="scroll-mt-24 rounded-2xl border border-line bg-white dark:bg-[#12202e]"
              >
                <div className="rounded-t-2xl border-b border-line bg-paper px-4 py-4 sm:px-5">
                  <p className="text-xs font-bold tracking-[.095em] text-bulldog uppercase">
                    Module {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 id={`module-heading-${topic.id}`} className="mt-1 font-display text-xl leading-snug font-extrabold tracking-tight">
                    {topic.title}
                  </h3>
                  {topic.description && (
                    <div className="mt-1 text-sm leading-relaxed text-muted">
                      {typeof topic.description === 'string'
                        ? <p>{topic.description}</p>
                        : topic.description}
                    </div>
                  )}
                </div>
                <div className="divide-y divide-line overflow-hidden rounded-b-2xl">
                  {weeksFor(topic).map((week) => {
                    const weekKey = weekKeyFor(week);
                    return (
                      <Week
                        key={week.id}
                        week={week}
                        showDetails={!!weekStates[weekKey]}
                        setShowDetails={() => handleToggleWeek(week)}
                      />
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
