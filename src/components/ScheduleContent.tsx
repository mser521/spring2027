'use client'

import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import CourseHero from '@/components/CourseHero';
import Week from '@/components/schedule-entry/Week';
import ScheduleIcon from '@/components/schedule-entry/ScheduleIcons';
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

const MODULE_THEMES = [
  {
    header: 'bg-[#e1ecf9] dark:bg-[#132944]',
    weekHeader: 'bg-[#f0f5fc] dark:bg-[#193556]',
    weekHover: 'hover:bg-[#f0f5fc] dark:hover:bg-[#193556]',
    badge: 'bg-[#196acc] text-white dark:bg-[#4686d3] dark:text-white',
  },
] as const;

/**
 * Scroll to an element and keep it aligned while the page settles: hydration
 * re-expands saved weeks and web fonts load after the browser's native anchor
 * jump, which pushes the target down. Stops once the target holds still, after
 * a timeout, or as soon as the user scrolls.
 */
function scrollToWhenSettled(id: string) {
  let stopped = false;
  const stop = () => {
    stopped = true;
  };
  const userEvents = ['wheel', 'touchstart', 'keydown', 'mousedown'] as const;
  userEvents.forEach((type) => window.addEventListener(type, stop, { once: true, passive: true }));
  const cleanup = () => userEvents.forEach((type) => window.removeEventListener(type, stop));

  let fontsReady = !document.fonts;
  document.fonts?.ready.then(() => {
    fontsReady = true;
  });

  const startedAt = performance.now();
  let lastTop = Number.NaN;
  let stableFrames = 0;

  const tick = () => {
    const target = document.getElementById(id);
    if (stopped || !target) return cleanup();
    const top = target.getBoundingClientRect().top + window.scrollY;
    if (top !== lastTop) {
      target.scrollIntoView({ block: 'start' });
      lastTop = top;
      stableFrames = 0;
    } else {
      stableFrames += 1;
    }
    const settled = fontsReady && stableFrames >= 15;
    if (settled || performance.now() - startedAt > 3000) return cleanup();
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export default function ScheduleContent({ topics, assignments }: ScheduleContentProps) {
  const [weekStates, setWeekStates] = useState<Record<string, boolean>>({});

  const allWeeks = useMemo(
    () => topics.flatMap((topic) => weeksFor(topic).map((week) => ({ topic, week }))),
    [topics]
  );

  useLayoutEffect(() => {
    if (typeof window === 'undefined') return;

    const savedStates: Record<string, boolean> = {};

    topics.forEach((topic) => {
      weeksFor(topic).forEach((week) => {
        const weekKey = weekKeyFor(week);
        const savedState = localStorage.getItem(weekKey);
        if (savedState !== null) {
          savedStates[weekKey] = JSON.parse(savedState);
        }
      });
    });

    setWeekStates(savedStates);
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

  const handleToggleWeek = (week: TopicWeek) => {
    const weekKey = weekKeyFor(week);
    setWeekState(weekKey, !weekStates[weekKey]);
  };

  const expandableWeeksFor = (topic: Topic) =>
    weeksFor(topic).filter((week) => !(week.meetings.length > 0 && week.meetings.every((m) => m.holiday)));

  const allExpandableWeeks = useMemo(
    () => topics.flatMap((topic) => expandableWeeksFor(topic)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [topics]
  );

  const isExpandedAll =
    allExpandableWeeks.length > 0 && allExpandableWeeks.every((week) => !!weekStates[weekKeyFor(week)]);

  const handleToggleAll = () => {
    const nextExpanded = !isExpandedAll;
    setWeekStates((prev) => {
      const next = { ...prev };
      allExpandableWeeks.forEach((week) => {
        const weekKey = weekKeyFor(week);
        next[weekKey] = nextExpanded;
        if (typeof window !== 'undefined') {
          localStorage.setItem(weekKey, JSON.stringify(nextExpanded));
        }
      });
      return next;
    });
  };

  const handleToggleModule = (topic: Topic) => {
    const moduleWeeks = expandableWeeksFor(topic);
    if (moduleWeeks.length === 0) return;
    const allOpen = moduleWeeks.every((week) => !!weekStates[weekKeyFor(week)]);
    const nextExpanded = !allOpen;
    setWeekStates((prev) => {
      const next = { ...prev };
      moduleWeeks.forEach((week) => {
        const weekKey = weekKeyFor(week);
        next[weekKey] = nextExpanded;
        if (typeof window !== 'undefined') {
          localStorage.setItem(weekKey, JSON.stringify(nextExpanded));
        }
      });
      return next;
    });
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
  const featuredWeek = featuredEntry?.week;
  const featuredModuleIndex = featuredEntry
    ? topics.findIndex((topic) => topic.id === featuredEntry.topic.id)
    : -1;
  const jumpWeekLabel = beforeTerm
    ? 'Jump to first week'
    : current
      ? 'Jump to this week'
      : afterTerm
        ? 'Jump to final week'
        : 'Jump to next week';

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
    scrollToWhenSettled(week.id);
  };

  useEffect(() => {
    const openFromHash = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (!hash) return;
      const match = allWeeks.find(({ week }) => week.id === hash);
      if (match) goToWeek(match.week);
      else scrollToWhenSettled(hash);
    };
    const handleOpenWeek = (event: Event) => {
      const weekId = (event as CustomEvent<string>).detail;
      const match = allWeeks.find(({ week }) => week.id === weekId);
      if (match) goToWeek(match.week);
    };

    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    window.addEventListener('schedule:open-week', handleOpenWeek);
    return () => {
      window.removeEventListener('hashchange', openFromHash);
      window.removeEventListener('schedule:open-week', handleOpenWeek);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allWeeks.length]);

  return (
    <div className="schedule-content" suppressHydrationWarning>
      <CourseHero
        title="Course Schedule"
        description="Tuesday classes, Thursday labs, and assignment deadlines."
        detail="The schedule may change during the semester."
      />

      <section aria-label="Course schedule" className="mt-10">
        <p className="!mb-6 max-w-3xl text-sm leading-relaxed text-muted">
          This schedule is subject to change. Check back here for updates throughout the semester, and watch Canvas for announcements about any changes to class meetings, readings, or deadlines.
        </p>
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_310px] lg:gap-8">
          <nav aria-label="Jump to module" className="border border-line bg-white p-4 lg:sticky lg:top-20 lg:col-start-2 lg:row-start-1 dark:bg-[#12202e]">
            <ul className="grid gap-0.5 sm:grid-cols-2 lg:grid-cols-1">
              {featuredWeek && (
                <li className="mb-2 border-b border-line pb-3">
                  <button
                    type="button"
                    onClick={() => goToWeek(featuredWeek)}
                    className="flex min-h-13 w-full cursor-pointer items-center gap-3 rounded-[0.5rem] bg-[#002855] px-4 py-3 text-left text-[15px] font-bold text-white shadow-sm transition-colors hover:bg-[#003d7a] dark:bg-[#8fb4ea] dark:text-[#0d1620] dark:hover:bg-[#a9c6ef]"
                  >
                    <ScheduleIcon name="calendar" size={18} className="shrink-0" />
                    <span className="flex-1">{jumpWeekLabel}</span>
                    <ScheduleIcon name="arrowDown" size={16} className="shrink-0" />
                  </button>
                  {featuredWeek.dateRange && (
                    <div className="mt-2 text-center text-[15px] text-muted">{featuredWeek.dateRange}</div>
                  )}
                </li>
              )}
              {topics.map((topic, index) => (
                <li key={topic.id}>
                  <a
                    href={`#module-${topic.id}`}
                    className={`flex min-h-12 items-center gap-3 px-2 py-1.5 text-[15px] font-bold leading-snug text-bulldog transition-colors hover:bg-blue-wash ${
                      featuredModuleIndex === index ? 'bg-blue-wash' : ''
                    }`}
                  >
                    <span className="inline-flex h-8 w-9 shrink-0 items-center justify-center bg-[#e1ecf9] text-xs font-bold tabular-nums text-[#3a4a5a] dark:bg-[#132944] dark:text-[#b7c4d1]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {topic.short || topic.title}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 border-t border-line pt-3">
              <button
                type="button"
                onClick={handleToggleAll}
                className="flex min-h-12 w-full cursor-pointer items-center justify-start gap-2.5 border border-line bg-white px-2.5 text-left text-[15px] font-bold text-bulldog transition-colors hover:bg-blue-wash dark:bg-[#12202e]"
              >
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line bg-white dark:bg-[#12202e]"
                >
                  <span className="relative flex h-4 w-4 flex-col items-center justify-center">
                    <i
                      className={`fa-solid text-[0.7rem] leading-none transition-transform duration-300 ${isExpandedAll ? 'fa-chevron-down' : 'fa-chevron-up'}`}
                    />
                    <i
                      className={`fa-solid -mt-0.5 text-[0.7rem] leading-none transition-transform duration-300 ${isExpandedAll ? 'fa-chevron-up' : 'fa-chevron-down'}`}
                    />
                  </span>
                </span>
                {isExpandedAll ? 'Collapse all weeks' : 'Expand all weeks'}
              </button>
            </div>
          </nav>

          <div className="space-y-8 lg:col-start-1 lg:row-start-1">
            {topics.map((topic, index) => {
              const theme = MODULE_THEMES[index % MODULE_THEMES.length];
              return (
              <section
                key={topic.id}
                id={`module-${topic.id}`}
                aria-labelledby={`module-heading-${topic.id}`}
                tabIndex={-1}
                className="scroll-mt-24 border border-line bg-white dark:bg-[#12202e]"
              >
                <div className={`border-b border-line px-4 py-4 sm:px-5 ${theme.header}`}>
                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <span className={`inline-flex items-center rounded-md px-3 py-1 text-xs font-bold tracking-[.095em] uppercase ${theme.badge}`}>
                        Module {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 id={`module-heading-${topic.id}`} className="!mt-2 font-display text-xl leading-snug font-extrabold tracking-tight">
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
                    {(() => {
                      const moduleWeeks = expandableWeeksFor(topic);
                      if (moduleWeeks.length === 0) return null;
                      const isModuleExpanded = moduleWeeks.every((week) => !!weekStates[weekKeyFor(week)]);
                      const moduleLabel = `Module ${String(index + 1).padStart(2, '0')}`;
                      const actionLabel = isModuleExpanded
                        ? `Collapse all weeks in ${moduleLabel}`
                        : `Expand all weeks in ${moduleLabel}`;
                      return (
                        <button
                          type="button"
                          onClick={() => handleToggleModule(topic)}
                          aria-label={actionLabel}
                          title={actionLabel}
                          aria-expanded={isModuleExpanded}
                          className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-white text-bulldog transition-colors hover:bg-blue-tint dark:bg-[#12202e]"
                        >
                          <span className="relative flex h-4 w-4 flex-col items-center justify-center">
                            <i
                              aria-hidden="true"
                              className={`fa-solid text-[0.7rem] leading-none transition-transform duration-300 ${isModuleExpanded ? 'fa-chevron-down' : 'fa-chevron-up'}`}
                            />
                            <i
                              aria-hidden="true"
                              className={`fa-solid -mt-0.5 text-[0.7rem] leading-none transition-transform duration-300 ${isModuleExpanded ? 'fa-chevron-up' : 'fa-chevron-down'}`}
                            />
                          </span>
                        </button>
                      );
                    })()}
                  </div>
                </div>
                <div className="divide-y divide-line overflow-hidden">
                  {weeksFor(topic).map((week) => {
                    const weekKey = weekKeyFor(week);
                    return (
                      <Week
                        key={week.id}
                        week={week}
                        showDetails={!!weekStates[weekKey]}
                        setShowDetails={() => handleToggleWeek(week)}
                        openHeaderClass={theme.weekHeader}
                        hoverHeaderClass={theme.weekHover}
                      />
                    );
                  })}
                </div>
              </section>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
