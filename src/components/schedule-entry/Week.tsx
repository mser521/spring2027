'use client'

import clsx from 'clsx';
import Meeting from './Meeting';
import { TopicWeek } from '@/lib/topics';

interface WeekProps {
  week: TopicWeek;
  showDetails: boolean;
  setShowDetails: (show: boolean) => void;
}

export default function Week({ week, showDetails, setShowDetails }: WeekProps) {
  const isHoliday = week.meetings.length > 0 && week.meetings.every((meeting) => meeting.holiday);

  function toggleDetails(e?: React.MouseEvent<HTMLElement>) {
    if (e) {
      const target = e.target as HTMLElement;
      if (target.closest('a') || target.closest('button') || target.closest('input')) {
        return;
      }
    }

    setShowDetails(!showDetails);
  }

  function handleToggleButtonClick(e: React.MouseEvent<HTMLButtonElement>) {
    e.stopPropagation();
    setShowDetails(!showDetails);
  }

  return (
    <section
      id={week.id}
      className={clsx(
        'overflow-hidden rounded-2xl border bg-white dark:bg-gray-900',
        isHoliday
          ? 'border-gray-200 dark:border-gray-700'
          : 'border-violet-100 dark:border-gray-700'
      )}
    >
      <div
        className={clsx(
          'flex items-center justify-between gap-4 px-4 py-3.5 cursor-pointer',
          showDetails && 'bg-violet-50 dark:bg-violet-950/40',
          isHoliday && !showDetails && 'bg-gray-50 dark:bg-gray-800'
        )}
        onClick={toggleDetails}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="inline-flex flex-shrink-0 items-center rounded-full bg-violet-100 px-2.5 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-900/60 dark:text-violet-200">
            {week.dateRange}
          </span>
          <span className="font-bold text-gray-900 dark:text-gray-100 truncate">
            {week.title}
          </span>
        </div>
        <button
          onClick={handleToggleButtonClick}
          aria-label={showDetails ? `Collapse ${week.title}` : `Expand ${week.title}`}
          aria-expanded={showDetails}
          className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-violet-500 hover:bg-violet-100 dark:text-violet-300 dark:hover:bg-violet-900/50"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {showDetails ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            )}
          </svg>
        </button>
      </div>

      {showDetails && (
        <div className="border-t border-violet-100 dark:border-gray-700">
          {week.meetings.map((meeting, index) => (
            <Meeting
              meeting={meeting}
              key={`${week.id}-${index}`}
              showDetails={true}
              setShowDetails={() => {}}
              collapsible={false}
              enableLocalStorage={false}
              nested
              isLastNested={index === week.meetings.length - 1}
            />
          ))}
        </div>
      )}
    </section>
  );
}
