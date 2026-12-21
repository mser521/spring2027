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
        <nav aria-label="On this page" data-toc="true" className="rounded-2xl border border-line bg-white p-4 dark:bg-[#12202e] lg:sticky lg:top-20 lg:col-start-2 lg:row-start-1">
          <h2 className="px-2 font-display text-base font-extrabold">On this page</h2>
          <div className="course-toc mt-2">
            <TableOfContents maxLevel={tocMaxLevel} />
          </div>
          <Link href={backHref} className="mt-2 inline-flex min-h-11 items-center px-2 text-sm font-bold text-bulldog hover:underline">
            {backLabel}
          </Link>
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
