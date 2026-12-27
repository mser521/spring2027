'use client'

import ReadingsList from './ReadingsList';
import { Reading } from './types';

interface Checklist {
  isChecked: (key: string) => boolean;
  toggleChecked: (key: string) => void;
}

interface MeetingReadingsProps {
  /** Meeting date as written in the schedule, e.g. "Th, Jan 14". */
  date: string;
  readings?: Reading[];
  optionalReadings?: Reading[];
  meetingKey?: string;
  checklist?: Checklist;
  enableChecklist?: boolean;
}

const NO_CHECKLIST: Checklist = { isChecked: () => false, toggleChecked: () => {} };

/**
 * Required and optional readings for one meeting. Used by the schedule and,
 * through the {% readings YYYY-MM-DD %} markdown tag, by activity guides.
 */
export default function MeetingReadings({
  date,
  readings = [],
  optionalReadings = [],
  meetingKey = `readings-${date}`,
  checklist = NO_CHECKLIST,
  enableChecklist = false,
}: MeetingReadingsProps) {
  const dueLabel = date.replace(/^Tu,/, 'Tue,').replace(/^Th,/, 'Thu,');

  return (
    <>
      <ReadingsList
        readings={readings}
        isOptional={false}
        title={`Required reading (complete before ${dueLabel})`}
        meetingKey={meetingKey}
        checklist={checklist}
        enableChecklist={enableChecklist}
      />
      <ReadingsList
        readings={optionalReadings}
        isOptional={true}
        title={`Optional reading (for ${dueLabel})`}
        meetingKey={meetingKey}
        checklist={checklist}
        enableChecklist={enableChecklist}
      />
    </>
  );
}
