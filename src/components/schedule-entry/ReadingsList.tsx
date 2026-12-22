'use client'

import { Reading } from './types';
import { withBasePath } from '@/lib/utils';

interface ReadingsListProps {
  readings: Reading[];
  isOptional?: boolean;
  title: string;
  meetingKey: string;
  checklist: {
    isChecked: (key: string) => boolean;
    toggleChecked: (key: string) => void;
  };
  enableChecklist: boolean;
}

function ExternalLinkIcon() {
  return (
    <svg className="ml-1 inline-block h-3.5 w-3.5 align-[-2px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

export default function ReadingsList({
  readings,
  isOptional,
  title,
  meetingKey,
  checklist,
  enableChecklist,
}: ReadingsListProps) {
  if (readings.length === 0) {
    return null;
  }

  return (
    <div className="mb-5">
      <strong className="text-sm font-bold text-ink">{title}</strong>
      <ol className="!mt-2 !list-none !pl-0">
        {readings.map((reading, index) => {
          const itemKey = `${meetingKey}-${isOptional ? 'optional-reading' : 'reading'}-${index}`;
          const isChecked = enableChecklist ? checklist.isChecked(itemKey) : false;
          const citationLabel =
            typeof reading.citation === 'string'
              ? reading.citation.replace(/<[^>]*>/g, '').trim()
              : 'reading';
          const citationContent =
            typeof reading.citation === 'string' && reading.citation.includes('<')
              ? <span dangerouslySetInnerHTML={{ __html: reading.citation }} />
              : reading.citation;
          const openButton = reading.url ? (() => {
            const isExternal = reading.url.startsWith('http://') || reading.url.startsWith('https://');
            return (
              <a
                href={withBasePath(reading.url)}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                aria-label={`Open ${citationLabel}`}
                className="schedule-reading-link ml-1 inline whitespace-nowrap text-sm font-normal text-bulldog underline underline-offset-2 hover:text-ink"
                onClick={(e) => e.stopPropagation()}
              >
                Open
                <ExternalLinkIcon />
              </a>
            );
          })() : null;

          const body = (
            <span className="block text-sm font-normal text-ink">
              <span>{citationContent}</span>
              {openButton}
            </span>
          );
          
          return (
            <li key={index} className="!mb-2 text-sm text-ink last:mb-0">
              <div className="flex items-start gap-2">
                <span className="w-5 shrink-0 text-right font-normal tabular-nums text-muted">{index + 1}.</span>
                {enableChecklist && (
                  <input
                    type="checkbox"
                    aria-label={`Mark reading "${citationLabel}" as ${isChecked ? 'unread' : 'read'}`}
                    checked={isChecked}
                    onChange={() => checklist.toggleChecked(itemKey)}
                    onClick={(e) => e.stopPropagation()}
                    className="!mt-0 w-4 h-4 rounded border-2 border-line accent-bulldog cursor-pointer flex-shrink-0"
                  />
                )}
                <div className={`flex-1 ${isChecked ? '!line-through opacity-60' : ''}`}>
                  {body}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
