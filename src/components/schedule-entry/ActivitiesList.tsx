'use client'

import Link from 'next/link';
import { Activity } from './types';

interface ActivitiesListProps {
  activities: Activity[];
  meetingKey: string;
  checklist: {
    isChecked: (key: string) => boolean;
    toggleChecked: (key: string) => void;
  };
  enableChecklist: boolean;
}

export default function ActivitiesList({
  activities,
  meetingKey,
  checklist,
  enableChecklist,
}: ActivitiesListProps) {
  // Filter out excluded activities
  const filteredActivities = activities.filter(activity => !(activity.excluded === 1));
  
  if (filteredActivities.length === 0) {
    return null;
  }

  function renderActivity(activity: Activity, index: number) {
    const isDraft = activity.draft && activity.draft === 1;
    const itemKey = `${meetingKey}-activity-${index}`;
    const isChecked = enableChecklist && !isDraft ? checklist.isChecked(itemKey) : false;
    
    return (
      <div className="flex items-start gap-2">
        {!isDraft && enableChecklist && (
          <input
            type="checkbox"
            aria-label={`Mark activity "${activity.title}" as ${isChecked ? 'uncompleted' : 'completed'}`}
            checked={isChecked}
            onChange={() => enableChecklist && checklist.toggleChecked(itemKey)}
            disabled={!enableChecklist}
            onClick={(e) => e.stopPropagation()}
            className="mt-1 w-4 h-4 rounded border-2 border-line accent-bulldog cursor-pointer flex-shrink-0"
          />
        )}
        <div className="flex-1">
          {isDraft ? (
            <span>{activity.title}</span>
          ) : (
            <>
              {(() => {
                const isExternalLink = activity.url?.startsWith('https');
                const url = activity.url || '#';
                const linkClass = `text-sm font-semibold schedule-link underline underline-offset-2 ${isChecked ? '!line-through opacity-60' : ''}`;

                if (activity.colabUrl) {
                  return (
                    <span className={`text-sm text-ink ${isChecked ? 'line-through opacity-60' : ''}`}>
                      <span className="font-semibold">{activity.title}:</span>{' '}
                      <Link href={url} download className={linkClass} onClick={(e) => e.stopPropagation()}>
                        download
                      </Link>
                      <span className="mx-1.5 text-muted">|</span>
                      <a
                        href={activity.colabUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                        onClick={(e) => e.stopPropagation()}
                      >
                        open in Colab
                      </a>
                    </span>
                  );
                }

                if (isExternalLink) {
                  return <Link href={url} target="_blank" className={linkClass} onClick={(e) => e.stopPropagation()}>{activity.title}</Link>;
                }
                return <Link href={url} className={linkClass} onClick={(e) => e.stopPropagation()}>{activity.title}</Link>;
              })()}
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="mb-6">
      <strong className="text-sm font-bold text-ink">Slides / Activities</strong>
      <ul className="!mt-2 !list-disc !pl-5">
        {filteredActivities.map((activity, filteredIndex) => {
          // Find the original index in the full activities array for the itemKey
          const originalIndex = activities.findIndex(a => a === activity) ?? filteredIndex;
          return (
            <li key={filteredIndex} className="text-sm text-ink">
              {renderActivity(activity, originalIndex)}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
