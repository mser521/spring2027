import { ReactNode } from 'react';

const icons = {
  calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  arrow: <path d="M4 12h15m-5-5 5 5-5 5"/>,
  arrowDown: <path d="M12 4v15m-5-5 5 5 5-5"/>,
  book: <><path d="M12 6v14M3 5c4-1 6 0 9 2 3-2 5-3 9-2v13c-4-1-6 0-9 2-3-2-5-3-9-2Z"/></>,
  flask: <><path d="M9 3h6m-5 0v7l-5 8a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-8V3M8 15h8"/></>,
  chevron: <path d="m6 9 6 6 6-6"/>,
  external: <path d="M8 16 16 8M8 8h8v8"/>,
  presentation: <><path d="M4 5h16v10H4zM8 19h8M12 15v4"/></>,
  holiday: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18"/></>,
} satisfies Record<string, ReactNode>;

export type ScheduleIconName = keyof typeof icons;

export default function ScheduleIcon({
  name,
  size = 20,
  className = '',
}: {
  name: ScheduleIconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {icons[name]}
    </svg>
  );
}
