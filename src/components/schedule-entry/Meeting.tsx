'use client'

import clsx from 'clsx';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useMeetingChecklist } from './useMeetingChecklist';
import ResourceQuiz from '@/components/ResourceQuiz';
import { MeetingData, Assignment } from './types';
import ActivitiesList from './ActivitiesList';
import QuizzesList from './QuizzesList';
import ScheduleIcon from './ScheduleIcons';
import ReadingsList from './ReadingsList';
import AssignmentsList from './AssignmentsList';

// Re-export MeetingData for backwards compatibility
export type { MeetingData } from './types';

interface MeetingProps {
  meeting: MeetingData;
  showDetails: boolean;
  setShowDetails: (show: boolean) => void;
  enableChecklist?: boolean;
  enableLocalStorage?: boolean;
  enableConfetti?: boolean;
  collapsible?: boolean;
  nested?: boolean;
  isLastNested?: boolean;
}

export default function Meeting({ 
  meeting, 
  showDetails, 
  setShowDetails,
  enableChecklist = true,
  enableLocalStorage = true,
  enableConfetti = true,
  collapsible = true,
  nested = false,
}: MeetingProps) {
  const [isDark, setIsDark] = useState(false);
  const [openQuizSlug, setOpenQuizSlug] = useState<string | null>(null);
  const meetingKey = `meeting-${meeting.date}-${meeting.topic.replace(/\s+/g, '-').toLowerCase()}`;
  // Filter out excluded activities
  const filteredActivities = meeting.activities?.filter(activity => !(activity.excluded === 1)) || [];
  const hasActivities = filteredActivities.length > 0;
  const hasQuizzes = meeting.quizzes && meeting.quizzes.length > 0;
  const hasScheduleQuizzes = meeting.scheduleQuizzes && meeting.scheduleQuizzes.length > 0;
  const hasAnyQuizzes = hasQuizzes || hasScheduleQuizzes;
  const hasReadings = 'readings' in meeting && meeting.readings && meeting.readings.length > 0;
  const hasOptionalReadings = 'optionalReadings' in meeting && meeting.optionalReadings && meeting.optionalReadings.length > 0;
  const hasAssigned = 'assigned' in meeting && meeting.assigned;
  const hasDue = 'due' in meeting && meeting.due;
  // Check if this is a tutorial-only meeting (topic is "Tutorial" and only has assigned, no other details)
  const isTutorialOnlyMeeting = meeting.topic === 'Tutorial' && 
    !hasActivities && !hasAnyQuizzes && !hasReadings && !hasOptionalReadings && !hasDue && hasAssigned;
  const hasMoreDetails = hasActivities || hasAnyQuizzes || hasReadings || hasOptionalReadings || hasAssigned || hasDue;
  
  // Extract tutorial info for tutorial-only meetings
  const getTutorialInfo = () => {
    if (!isTutorialOnlyMeeting || !meeting.assigned) return null;
    
    // Handle array case - take first assignment
    let assignment: Assignment | null = null;
    if (Array.isArray(meeting.assigned)) {
      const firstAssigned = meeting.assigned[0];
      if (typeof firstAssigned === 'object') {
        assignment = firstAssigned;
      } else {
        return null;
      }
    } else if (typeof meeting.assigned === 'string') {
      return null;
    } else {
      assignment = meeting.assigned;
    }
    
    if (!assignment) return null;
    
    const isDraft = assignment.draft && assignment.draft === 1;
    const tutorialMatch = assignment.titleShort?.match(/Tutorial\s+(\d+)/i);
    const tutorialNum = tutorialMatch ? tutorialMatch[1] : '';
    const tutorialLabel = tutorialNum ? `Tutorial ${tutorialNum}` : assignment.titleShort || 'Tutorial';
    const tutorialText = `${tutorialLabel}: ${assignment.title}`;
    
    return {
      text: tutorialText,
      url: assignment.url,
      isDraft
    };
  };
  
  const tutorialInfo = getTutorialInfo();
  const isHoliday = 'holiday' in meeting && meeting.holiday;
  const detailsOpen = collapsible ? showDetails : true;
  const weekdayLabel = meeting.date.startsWith('Th')
    ? 'Thursday'
    : meeting.date.startsWith('Tu')
      ? 'Tuesday'
      : meeting.date;

  const readingDueLabel = meeting.date
    .replace(/^Tu,/, 'Tue,')
    .replace(/^Th,/, 'Thu,');

  // Use checklist hook only if enabled
  const checklist = useMeetingChecklist(meeting, meetingKey, {
    enableLocalStorage: enableChecklist && enableLocalStorage,
    enableConfetti: enableChecklist && enableConfetti,
  });

  useEffect(() => {
    // Check if dark mode is active
    setIsDark(document.documentElement.classList.contains('dark'));
    
    // Watch for dark mode changes
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });
    
    return () => observer.disconnect();
  }, []);

  function toggleDetails(e: React.MouseEvent<HTMLElement>) {
    if (!collapsible) return;
    // Don't toggle if clicking on a link or button within the clickable div:
    const target = e.target as HTMLElement;
    if (target.closest('a') || target.closest('button') || target.closest('input')) {
      return;
    }
    
    const newState = !showDetails;
    setShowDetails(newState);
    
    if (enableLocalStorage && typeof window !== 'undefined') {
      localStorage.setItem(meetingKey, JSON.stringify(newState));
    }
  }

  function handleToggleButtonClick(e: React.MouseEvent<HTMLButtonElement>) {
    e.stopPropagation();
    const newState = !showDetails;
    setShowDetails(newState);
    
    if (enableLocalStorage && typeof window !== 'undefined') {
      localStorage.setItem(meetingKey, JSON.stringify(newState));
    }
  }


  function renderExpandButton() {
    if (!collapsible || !hasMoreDetails || isTutorialOnlyMeeting) {
      return collapsible ? <span className="w-7 h-7 flex-shrink-0" aria-hidden="true" /> : null;
    }

    return (
      <button 
        onClick={handleToggleButtonClick}
        aria-label="Toggle details"
        aria-expanded={showDetails}
        className="text-black dark:text-gray-200 hover:text-sky-700 dark:hover:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-800 flex justify-center items-center rounded-full w-7 h-7 transition-colors flex-shrink-0"
        style={isDark ? { color: '#e5e7eb' } : undefined}
      >
        {showDetails ? (
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
          </svg>
        ) : (
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
          </svg>
        )}
      </button>
    );
  }

  function renderCompletionBadge(allChecked: boolean) {
    if (!allChecked) return null;

    return (
      <div 
        className="flex items-center justify-center w-7 h-7 rounded-full bg-green-700 dark:bg-green-400 transition-all duration-200" 
        title="All tasks completed!"
        style={{ textDecoration: 'none' }}
      >
        <svg className="w-4 h-4 text-white dark:text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3} style={{ textDecoration: 'none' }}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" style={{ textDecoration: 'none' }} />
        </svg>
      </div>
    );
  }

  function renderWeekdayBadge() {
    if (!nested) return null;

    const badgeClassName = clsx(
      'inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-sm leading-5 font-bold',
      isHoliday || meeting.type === 'holiday'
        ? 'bg-blue-wash text-muted'
        : meeting.type === 'lab'
          ? 'bg-[#e7f1ec] text-evergreen dark:bg-[#1b332c]'
          : 'bg-blue-tint text-bulldog'
    );

    const iconName = isHoliday || meeting.type === 'holiday'
      ? 'holiday'
      : meeting.type === 'lab'
        ? 'flask'
        : meeting.type === 'presentation'
          ? 'presentation'
          : 'book';

    return (
      <span className={badgeClassName}>
        <ScheduleIcon name={iconName} size={14} />
        {weekdayLabel}
      </span>
    );
  }

  function getMeetingContainerStyles(allChecked: boolean) {
    const baseClassName = nested
      ? "grid gap-2 py-3.5 sm:grid-cols-[7rem_minmax(0,1fr)] sm:items-start sm:gap-4"
      : "flex justify-between gap-4 border-b border-black dark:border-gray-800 pt-4 pb-2 transition-colors";
    
    const className = clsx(baseClassName, {
      'bg-gray-100 dark:bg-gray-800': isHoliday && !nested,
      'bg-gray-50 dark:bg-green-900/20': allChecked && !isHoliday && !nested,
      'bg-green-50/70 dark:bg-green-900/20': nested && allChecked && !isHoliday,
    });

    let style: React.CSSProperties | undefined = undefined;

    if (isDark) {
      if (nested) {
        if (allChecked && !isHoliday) {
          style = { backgroundColor: 'rgba(20, 83, 45, 0.2)' };
        }
      } else if (isHoliday) {
        style = { borderColor: '#1f2937', backgroundColor: '#1f2937' };
      } else if (allChecked) {
        style = { borderColor: '#1f2937', backgroundColor: 'rgba(20, 83, 45, 0.2)' };
      } else {
        style = { borderColor: '#1f2937' };
      }
    } else if (!nested && allChecked && !isHoliday) {
      style = { backgroundColor: '#f5faf6' };
    }

    return { className, style };
  } 

  const allChecked = enableChecklist ? checklist.areAllItemsChecked() : false;
  const { className: containerClassName, style: containerStyle } = getMeetingContainerStyles(allChecked);
  
  const openQuiz = meeting.quizzes?.find(q => q.slug === openQuizSlug);
  
  return (
    <>
    <div 
      className={containerClassName}
      style={containerStyle}
    >
        <div className={clsx(nested ? "contents" : "flex gap-2 sm:gap-3 flex-1 min-w-0", {
            'flex-col': detailsOpen && !nested,
            'md:flex-row': detailsOpen && !nested
        })}>
            {!nested && (
            <div className="flex gap-1 sm:gap-2 items-start flex-shrink-0">
              {renderExpandButton()}
              <span className={clsx("w-[120px] sm:w-[140px] flex-shrink-0 transition-all duration-300 ease-in-out pt-1", {
                  'font-bold': true,
                  'cursor-pointer': collapsible && !isTutorialOnlyMeeting
              })} onClick={!collapsible || isTutorialOnlyMeeting ? undefined : toggleDetails}>{meeting.date}</span>
            </div>
            )}
            {nested && renderWeekdayBadge()}
            <div className="w-full min-w-0">
                <p className={clsx(nested ? "text-[15px] leading-snug font-semibold" : {
                    '!mb-3': !detailsOpen && !isTutorialOnlyMeeting,
                    '!mb-2': detailsOpen || isTutorialOnlyMeeting,
                    'cursor-pointer': collapsible && !isTutorialOnlyMeeting && 'pointer',
                    'pt-1': !detailsOpen && !isTutorialOnlyMeeting,
                  })} onClick={!collapsible || isTutorialOnlyMeeting ? undefined : toggleDetails}>
                  {isTutorialOnlyMeeting && tutorialInfo ? (
                    tutorialInfo.isDraft ? (
                      <span className="transition-all duration-300 ease-in-out">
                        {tutorialInfo.text}
                      </span>
                    ) : (
                      <Link 
                        href={tutorialInfo.url || '#'} 
                        className="transition-all duration-300 ease-in-out text-bulldog hover:underline"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {tutorialInfo.text}
                      </Link>
                    )
                  ) : (
                    <span className={clsx("transition-all duration-300 ease-in-out", {
                      'font-semibold': detailsOpen || isTutorialOnlyMeeting || nested,
                    })}>{meeting.topic}</span>
                  )}
                </p>
                <div 
                  className={clsx("overflow-hidden transition-all duration-300 ease-in-out", {
                      'max-h-0 opacity-0': !detailsOpen && !isTutorialOnlyMeeting,
                      'max-h-[2000px] opacity-100': detailsOpen || isTutorialOnlyMeeting
                  })}
                >
                    { meeting.description && (
                        <div className="mt-1 mb-3">
                          {typeof meeting.description === 'string' 
                            ? <p className="max-w-[68ch] text-sm leading-relaxed text-muted">{meeting.description}</p>
                            : meeting.description}
                        </div>
                    )}
                    {meeting.activities && (
                      <ActivitiesList
                        activities={meeting.activities}
                        meetingKey={meetingKey}
                        checklist={checklist}
                        enableChecklist={enableChecklist}
                      />
                    )}
                    {hasReadings && (
                      <ReadingsList
                        readings={meeting.readings || []}
                        isOptional={false}
                        title={`Required reading (complete before ${readingDueLabel})`}
                        meetingKey={meetingKey}
                        checklist={checklist}
                        enableChecklist={enableChecklist}
                      />
                    )}
                    {hasOptionalReadings && (
                      <ReadingsList
                        readings={meeting.optionalReadings || []}
                        isOptional={true}
                        title={`Optional reading (for ${readingDueLabel})`}
                        meetingKey={meetingKey}
                        checklist={checklist}
                        enableChecklist={enableChecklist}
                      />
                    )}
                    {meeting.assigned && !isTutorialOnlyMeeting && (
                      <AssignmentsList
                        assignments={meeting.assigned}
                        type="assigned"
                        meetingKey={meetingKey}
                        checklist={checklist}
                        enableChecklist={enableChecklist}
                      />
                    )}
                    {meeting.due && (
                      <AssignmentsList
                        assignments={meeting.due}
                        type="due"
                        meetingKey={meetingKey}
                        checklist={checklist}
                        enableChecklist={enableChecklist}
                      />
                    )}
                    <QuizzesList
                      quizzes={meeting.quizzes}
                      scheduleQuizzes={meeting.scheduleQuizzes}
                      meetingKey={meetingKey}
                      checklist={checklist}
                      enableChecklist={enableChecklist}
                      isDark={isDark}
                      onOpenQuiz={setOpenQuizSlug}
                    />
                </div>
            </div> 
        </div> 
        {!nested && (
        <div className="flex-shrink-0 pt-1">
            {renderCompletionBadge(allChecked)}
        </div>
        )}
    </div>
    {/* Render quiz drawer when a quiz is opened */}
    {openQuizSlug && openQuiz && openQuiz.quizData && (
      <div className="fixed inset-0 z-[500]">
        <ResourceQuiz 
          quizData={openQuiz.quizData} 
          resourceSlug={openQuiz.slug} 
          variant="desktop"
          autoOpen={true}
          onClose={() => setOpenQuizSlug(null)}
          cheatsheetContent={openQuiz.cheatsheetContent ?? undefined}
        />
      </div>
    )}
    </>
  )
}