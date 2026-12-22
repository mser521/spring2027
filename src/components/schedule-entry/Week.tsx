'use client'

import Meeting from './Meeting';
import ScheduleIcon from './ScheduleIcons';
import { TopicWeek } from '@/lib/topics';

interface WeekProps {
  week: TopicWeek;
  showDetails: boolean;
  setShowDetails: (show: boolean) => void;
  openHeaderClass?: string;
  hoverHeaderClass?: string;
}

export default function Week({
  week,
  showDetails,
  setShowDetails,
  openHeaderClass = 'bg-blue-tint',
  hoverHeaderClass = 'hover:bg-blue-tint',
}: WeekProps) {
  const isHoliday = week.meetings.length > 0 && week.meetings.every((meeting) => meeting.holiday);
  const holidayNote = week.meetings[0]?.topic || 'No class';
  const rowClass = 'grid min-h-13 grid-cols-[6.2rem_minmax(0,1fr)_auto] items-center gap-2 px-3 py-2.5 text-left sm:gap-4 sm:px-5';
  const dueLabels = week.meetings.flatMap((meeting) => {
    if (!meeting.due) return [];
    const items = Array.isArray(meeting.due) ? meeting.due : [meeting.due];
    return items
      .filter((item) => typeof item === 'string' || item.draft !== 1)
      .map((item) => (typeof item === 'string' ? item : item.titleShort || item.title));
  });

  if (isHoliday) {
    return (
      <div id={week.id} tabIndex={-1} className="scroll-mt-24 bg-paper">
        <div className={rowClass}>
          <span className="text-sm font-bold text-bulldog">{week.dateRange}</span>
          <span className="text-[15px] font-semibold">{week.title}</span>
          <span className="col-start-2 text-sm text-muted sm:col-start-3">{holidayNote}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      id={week.id}
      className={`relative scroll-mt-24 ${showDetails ? 'bg-white dark:bg-[#12202e]' : ''}`}
    >
      <h4>
        <button
          id={`${week.id}-trigger`}
          type="button"
          aria-expanded={showDetails}
          aria-controls={`${week.id}-panel`}
          onClick={() => setShowDetails(!showDetails)}
          className={`${rowClass} w-full cursor-pointer focus-visible:-outline-offset-4 ${showDetails ? openHeaderClass : hoverHeaderClass}`}
        >
          <span className="text-sm font-bold text-bulldog">{week.dateRange}</span>
          <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="text-[15px] font-semibold">{week.title}</span>
            {!showDetails && dueLabels.length > 0 && (
              <span className="inline-flex flex-wrap items-center gap-1.5">
                {dueLabels.map((label, idx) => (
                  <span
                    key={`${label}-${idx}`}
                    className="inline-flex items-center rounded-md bg-[#fcf0de] px-3 py-1 text-xs font-bold text-[#805022] dark:bg-[#3a2a18] dark:text-[#f0c48a]"
                  >
                    Due: {label}
                  </span>
                ))}
              </span>
            )}
          </span>
          <ScheduleIcon
            name="chevron"
            size={17}
            className={`text-bulldog transition-transform ${showDetails ? 'rotate-180' : ''}`}
          />
        </button>
      </h4>
      <div id={`${week.id}-panel`} hidden={!showDetails} className="px-3 sm:px-5">
        {week.meetings.map((meeting, index) => (
          <Meeting
            meeting={meeting}
            key={`${week.id}-${index}`}
            showDetails={true}
            setShowDetails={() => {}}
            collapsible={false}
            enableLocalStorage={true}
            enableChecklist={false}
            nested
            isLastNested={index === week.meetings.length - 1}
          />
        ))}
      </div>
    </div>
  );
}
