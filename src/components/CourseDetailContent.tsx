import { ReactNode } from 'react';
import Link from 'next/link';
import TableOfContents from '@/components/TableOfContents';

interface CourseDetailContentProps {
  eyebrow?: string;
  title: string;
  meta?: ReactNode;
  backHref: string;
  backLabel: string;
  showToc?: boolean;
  tocMaxLevel?: number;
  children: ReactNode;
  footer?: ReactNode;
}

export default function CourseDetailContent({
  eyebrow,
  title,
  meta,
  backHref,
  backLabel,
  showToc = true,
  tocMaxLevel = 2,
  children,
  footer,
}: CourseDetailContentProps) {
  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_290px]">
      {showToc && (
        <nav aria-label="On this page" data-toc="true" className="overflow-hidden rounded-2xl border border-line bg-white dark:bg-[#12202e] lg:sticky lg:top-20 lg:col-start-2 lg:row-start-1">
          <div className="flex items-center gap-2 border-b border-line bg-blue-wash px-4 py-3 dark:bg-[#183047]">
            <i className="fas fa-list-ul text-xs text-bulldog" aria-hidden="true" />
            <h2 className="font-display text-sm font-extrabold uppercase tracking-wider text-bulldog">
              On this page
            </h2>
          </div>
          <div className="p-3">
            <div className="course-toc">
              <TableOfContents maxLevel={tocMaxLevel} />
            </div>
            <div className="mt-3 border-t border-line pt-2">
              <Link href={backHref} className="inline-flex min-h-11 items-center px-2 text-sm font-bold text-bulldog hover:underline">
                {backLabel}
              </Link>
            </div>
          </div>
        </nav>
      )}

      <article data-content-main="true" className="rounded-2xl border border-line bg-white p-5 dark:bg-[#12202e] sm:p-6 lg:col-start-1 lg:row-start-1">
        <p className="text-sm font-bold text-bulldog">
          <Link href={backHref} className="hover:underline">{backLabel}</Link>
          {eyebrow ? <span className="text-muted"> · {eyebrow}</span> : null}
        </p>
        <h1 className="mt-2 font-display text-3xl leading-tight font-bold tracking-tight sm:text-4xl">{title}</h1>
        {meta && <div className="mt-3 text-sm text-muted">{meta}</div>}
        <div className="course-prose mt-5 text-sm leading-relaxed text-muted">
          {children}
        </div>
        {footer}
      </article>
    </div>
  );
}
