'use client'

import Link from 'next/link';
import { Assignment } from './types';

interface AssignmentsListProps {
  assignments: Assignment | string | (Assignment | string)[];
  type: 'assigned' | 'due';
  meetingKey: string;
  checklist: {
    isChecked: (key: string) => boolean;
    toggleChecked: (key: string) => void;
  };
  enableChecklist: boolean;
}

export default function AssignmentsList({
  assignments,
  type,
  meetingKey,
  checklist,
  enableChecklist,
}: AssignmentsListProps) {
  if (!assignments) {
    return null;
  }

  function renderAssignment(assignment: Assignment | string, index?: number) {
    if (typeof assignment === 'string') {
      return assignment;
    }
    
    const isDraft = assignment.draft && assignment.draft === 1;
    // Check type field first: if 'tutorial', it's a tutorial; if 'homework', it's not; otherwise fall back to titleShort
    const isTutorial = assignment.type === 'tutorial' || (assignment.type !== 'homework' && assignment.titleShort?.startsWith('Tutorial')) || false;
    const showCheckbox = type === 'due' && !isDraft; // Show checkbox for non-draft "due" items
    
    // Extract assignment ID from URL (e.g., "/assignments/hw01/" -> "hw01")
    const assignmentId = assignment.url?.match(/\/assignments\/([^\/]+)\/?/)?.[1];
    // Use assignment ID for syncing with assignments page, fallback to meeting key for manual entries
    const assignmentKey = assignmentId ? `assignment-${assignmentId}` : (index !== undefined ? `${meetingKey}-due-${index}` : `${meetingKey}-${type}`);
    // For assignments with IDs, check the assignment key (primary). For manual entries, check schedule key.
    // The isChecked function already checks both state and localStorage
    const assignmentPageChecked = assignmentId ? checklist.isChecked(`assignment-${assignmentId}`) : false;
    const scheduleChecked = checklist.isChecked(assignmentKey);
    const isChecked = enableChecklist && showCheckbox ? (assignmentId ? assignmentPageChecked : scheduleChecked) : false;
    
    const handleToggle = () => {
      if (!enableChecklist) return;
      
      // Primary: Use assignment ID key for syncing with assignments page
      if (assignmentId) {
        const syncKey = `assignment-${assignmentId}`;
        // Toggle the assignment key (this will update state and localStorage)
        checklist.toggleChecked(syncKey);
        
        // Also update the schedule key to match (for backwards compatibility)
        // Just set localStorage - the polling will update state
        if (assignmentKey !== syncKey && typeof window !== 'undefined') {
          // Read the new state from localStorage (which was just updated by toggleChecked)
          // Use a small delay to ensure toggleChecked has finished updating localStorage
          setTimeout(() => {
            const newChecked = localStorage.getItem(syncKey) === 'true';
            localStorage.setItem(assignmentKey, JSON.stringify(newChecked));
          }, 0);
        }
      } else {
        // For manual entries without assignment ID, just use schedule key
        checklist.toggleChecked(assignmentKey);
      }
    };
    
    // Format tutorial display: "Tutorial X: Name of Tutorial"
    let displayText: React.ReactNode;
    if (isTutorial) {
      // Extract tutorial number from titleShort (e.g., "Tutorial 1" -> "1", "Tutorial 2a" -> "2a")
      const tutorialMatch = assignment.titleShort?.match(/Tutorial\s+(\S+)/i);
      const tutorialNum = tutorialMatch ? tutorialMatch[1] : '';
      const tutorialLabel = tutorialNum ? `Tutorial ${tutorialNum}` : assignment.titleShort || 'Tutorial';
      
      if (isDraft) {
        displayText = <>{tutorialLabel}: {assignment.title}</>;
      } else {
        displayText = (
          <Link 
            href={assignment.url || '#'} 
            className="text-sm font-semibold schedule-link hover:underline" 
            onClick={(e) => e.stopPropagation()}
          >
            {tutorialLabel}: {assignment.title}
          </Link>
        );
      }
    } else {
      // Regular assignment formatting
      if (isDraft) {
        displayText = <>{assignment.titleShort}: {assignment.title}</>;
      } else {
        displayText = (
          <>
            <Link 
              href={assignment.url || '#'} 
              className="text-sm font-semibold schedule-link hover:underline" 
              onClick={(e) => e.stopPropagation()}
            >
              {assignment.titleShort}
            </Link>: {assignment.title}
          </>
        );
      }
    }
    
    return (
      <div className="flex items-start gap-2">
        {showCheckbox && enableChecklist && (
          <input
            type="checkbox"
            aria-label={`Mark assignment "${assignment.titleShort}" as ${isChecked ? 'incomplete' : 'complete'}`}
            checked={isChecked}
            onChange={handleToggle}
            disabled={!enableChecklist}
            onClick={(e) => e.stopPropagation()}
            className="mt-1 w-4 h-4 rounded border-2 border-line accent-bulldog cursor-pointer flex-shrink-0"
          />
        )}
        <div className={`flex-1 ${isChecked ? '!line-through opacity-60' : ''}`}>
          {displayText}
        </div>
      </div>
    );
  }

  const label = type === 'assigned' ? 'Assigned' : 'Due';
  const assignmentsArray = Array.isArray(assignments) ? assignments : [assignments];

  return (
    <div className="mb-4">
      <strong className="text-sm font-bold text-ink">{label}: </strong>
        <ul className={type === 'due' ? '!mt-2 !list-disc !pl-5' : '!mt-2 !list-none !pl-0'}>
          {assignmentsArray.map((assignment, index) => (
            <li key={index} className="text-sm text-ink">
              {renderAssignment(assignment, index)}
            </li>
          ))}
        </ul>
    </div>
  );
}
