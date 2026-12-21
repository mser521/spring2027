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

interface ParsedCitation {
  source: string;
  chapter?: string;
  chapterTitle?: string;
  media?: string;
}

// Splits a plain-text citation like "Author, T. Title, Ch. 2: Chapter Title (video, 27:34)."
// into a source line, chapter line, and media badge. Returns null when the format is not recognized.
function parseCitation(raw: string): ParsedCitation | null {
  let text = raw.trim().replace(/\.$/, '');
  let media: string | undefined;

  const mediaMatch = text.match(/\s*\(([^()]+)\)$/);
  if (mediaMatch && /^(video|audio|podcast|slides)\b/i.test(mediaMatch[1])) {
    media = mediaMatch[1]
      .split(',')
      .map((part, index) => {
        const trimmed = part.trim();
        return index === 0 ? trimmed.charAt(0).toUpperCase() + trimmed.slice(1) : trimmed;
      })
      .join(' · ');
    text = text.slice(0, mediaMatch.index).trim();
  }

  const chapterMatch = text.match(/^(.*?)[\s,.]*Ch\. (\d+):\s*(.+)$/);
  if (chapterMatch) {
    return {
      source: chapterMatch[1].replace(/[\s,.]+$/, '').trim(),
      chapter: `Ch. ${chapterMatch[2]}`,
      chapterTitle: chapterMatch[3].trim(),
      media,
    };
  }

  if (media) {
    return { source: text.replace(/[\s,.]+$/, '').trim(), media };
  }

  return null;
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
          const parsed =
            typeof reading.citation === 'string' && !reading.citation.includes('<')
              ? parseCitation(reading.citation)
              : null;
          const citationContent =
            typeof reading.citation === 'string' && reading.citation.includes('<')
              ? <span dangerouslySetInnerHTML={{ __html: reading.citation }} />
              : reading.citation;
          const body = parsed ? (
            <>
              <span className="underline underline-offset-2">
                {parsed.source}
                {reading.url && (reading.url.startsWith('http://') || reading.url.startsWith('https://')) && <ExternalLinkIcon />}
              </span>
              {(parsed.chapter || parsed.media) && (
                <span className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 no-underline">
                  {parsed.chapter && (
                    <span className="text-xs font-semibold text-muted">
                      {parsed.chapter} · {parsed.chapterTitle}
                    </span>
                  )}
                  {parsed.media && (
                    <span className="inline-flex items-center rounded-full bg-blue-tint px-2 py-0.5 text-xs font-bold text-bulldog">
                      {parsed.media}
                    </span>
                  )}
                </span>
              )}
            </>
          ) : citationContent;
          
          return (
            <li key={index} className="mb-2 text-sm text-ink">
              <div className="flex items-start gap-2">
                <input
                  type="checkbox"
                  aria-label={`Mark reading "${citationLabel}" as ${isChecked ? 'unread' : 'read'}`}
                  checked={isChecked}
                  onChange={() => enableChecklist && checklist.toggleChecked(itemKey)}
                  disabled={!enableChecklist}
                  onClick={(e) => e.stopPropagation()}
                  className="mt-1 w-4 h-4 rounded border-2 border-line accent-bulldog cursor-pointer flex-shrink-0"
                />
                <div className={`flex-1 ${isChecked ? '!line-through opacity-60' : ''}`}>
                  {reading.url ? (() => {
                    const isExternal = reading.url.startsWith('http://') || reading.url.startsWith('https://');
                    return (
                      <a
                        href={withBasePath(reading.url)}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        className={`schedule-reading-link text-sm font-semibold text-bulldog ${parsed ? 'reading-card-link flex flex-col no-underline' : 'underline underline-offset-2'}`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {body}
                        {isExternal && !parsed && <ExternalLinkIcon />}
                      </a>
                    );
                  })() : body}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
