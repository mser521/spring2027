'use client'

import clsx from 'clsx';
import { useEffect, useState } from 'react';
import Meeting from './Meeting';
import { TopicWeek } from '@/lib/topics';

interface WeekProps {
  week: TopicWeek;
  showDetails: boolean;
  setShowDetails: (show: boolean) => void;
}

export default function Week({ week, showDetails, setShowDetails }: WeekProps) {
  const [isDark, setIsDark] = useState(false);
  const isHoliday = week.meetings.length > 0 && week.meetings.every((meeting) => meeting.holiday);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));

    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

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
    <section id={week.id}>
      <div
        className={clsx('flex justify-between gap-4 pt-4 pb-2 cursor-pointer', {
          'border-b border-black dark:border-gray-700': !showDetails,
          'bg-gray-100 dark:bg-gray-800': isHoliday,
        })}
        style={isDark ? { ...(!showDetails ? { borderColor: '#374151' } : {}), ...(isHoliday ? { backgroundColor: '#1f2937' } : {}) } : undefined}
        onClick={toggleDetails}
      >
        <div className={clsx('flex gap-4 min-w-0', {
          'flex-col': showDetails,
          'md:flex-row': showDetails,
        })}>
          <span className="w-[120px] sm:w-[140px] flex-shrink-0 font-bold transition-all duration-300 ease-in-out">
            {week.dateRange}
          </span>
          <div className="w-full min-w-0">
            <p className={clsx({
              '!mb-3': !showDetails,
              '!mb-0': showDetails,
            })}>
              <span className={clsx('transition-all duration-300 ease-in-out', {
                'font-bold': showDetails,
                'text-black dark:text-white': showDetails,
              })}>
                {week.title}
              </span>
            </p>
          </div>
        </div>
        <div>
          <button
            onClick={handleToggleButtonClick}
            aria-label={showDetails ? `Collapse ${week.title}` : `Expand ${week.title}`}
            aria-expanded={showDetails}
            className="text-black dark:text-white hover:text-sky-700 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-white flex justify-center items-center rounded-full w-[35px] h-[35px]"
          >
            {showDetails ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 15l7-7 7 7" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M19 9l-7 7-7-7" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {showDetails && (
        <div className="px-0">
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
