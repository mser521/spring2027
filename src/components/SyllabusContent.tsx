import Link from 'next/link';
import CourseHero from '@/components/CourseHero';
import MarkdownContent from '@/components/MarkdownContent';
import ResourceQuiz from '@/components/ResourceQuiz';
import { getCourseConfig } from '@/lib/config';
import type { QuizData } from '@/lib/markdown';
import { glanceValue, ParsedSyllabus } from '@/lib/syllabus';

const panel = 'rounded-2xl border border-line bg-white dark:bg-[#12202e]';
const heading = 'font-display text-[24px] leading-tight font-extrabold tracking-tight';
const linkClass = 'inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-bold text-bulldog hover:underline';

function extractEmail(text: string): string | undefined {
  return text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0];
}

interface SyllabusContentProps {
  parsed: ParsedSyllabus;
  quizData: QuizData | null;
}

export default function SyllabusContent({ parsed, quizData }: SyllabusContentProps) {
  const course = getCourseConfig();
  const instructor = glanceValue(parsed.glance, 'Instructor');
  const meetings = glanceValue(parsed.glance, 'Time & Location');
  const credits = glanceValue(parsed.glance, 'Credits');
  const officeHours = glanceValue(parsed.glance, 'Office Hours');
  const texts = glanceValue(parsed.glance, 'Texts');
  const instructorEmail = instructor ? extractEmail(instructor.text) : undefined;
  const instructorName = instructor?.text.replace(/\s*\(.*\)\s*$/, '').trim();

  const glanceCards = [
    instructor && {
      label: 'Instructor',
      primary: instructorName || instructor.text,
      secondary: instructorEmail,
      email: instructorEmail,
    },
    meetings && {
      label: 'Class meetings',
      primary: meetings.text,
      secondary: credits?.text,
    },
    officeHours && {
      label: 'Office hours',
      primary: officeHours.text,
    },
  ].filter(Boolean) as Array<{ label: string; primary: string; secondary?: string; email?: string }>;

  return (
    <>
      <CourseHero
        title="Syllabus"
        description={course.courseName}
        detail="Course logistics, learning goals, grading, and policies."
        icon="book"
      />

      {glanceCards.length > 0 && (
        <section aria-label="Course at a glance" className={`${panel} mt-5 p-5 sm:p-6`}>
          <h2 className={heading}>Course at a glance</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-3">
            {glanceCards.map((card) => (
              <div key={card.label} className="rounded-xl bg-blue-wash p-3.5">
                <dt className="text-sm font-bold text-bulldog">{card.label}</dt>
                <dd className="mt-1 text-sm font-semibold">{card.primary}</dd>
                {card.email ? (
                  <dd>
                    <a className={`${linkClass} break-all`} href={`mailto:${card.email}`}>{card.email}</a>
                  </dd>
                ) : card.secondary ? (
                  <dd className="mt-1 text-sm text-muted">{card.secondary}</dd>
                ) : null}
              </div>
            ))}
          </dl>
        </section>
      )}

      <div className="mt-5 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_290px]">
        {parsed.sections.length > 0 && (
          <nav aria-label="Syllabus sections" className={`${panel} p-4 lg:sticky lg:top-20 lg:col-start-2 lg:row-start-1`}>
            <h2 className="px-2 font-display text-base font-extrabold">On this page</h2>
            <ul className="mt-2">
              {parsed.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="flex min-h-11 items-center rounded-lg px-2.5 text-sm font-bold text-bulldog hover:bg-blue-wash">
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
            <Link href="/" className={`${linkClass} px-2`}>See weekly topics and readings →</Link>
          </nav>
        )}

        <div className="space-y-4 lg:col-start-1 lg:row-start-1">
          {texts && (
            <section className={`${panel} p-5 sm:p-6`}>
              <h2 className={heading}>Texts</h2>
              <div className="course-prose mt-3 text-sm leading-relaxed text-muted" dangerouslySetInnerHTML={{ __html: texts.html }} />
            </section>
          )}

          {parsed.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              tabIndex={-1}
              className={`${panel} scroll-mt-24 p-5 sm:p-6`}
            >
              <h2 id={`${section.id}-heading`} className={heading}>{section.title}</h2>
              <div className="course-prose mt-3 text-sm leading-relaxed text-muted">
                <MarkdownContent content={section.html} />
              </div>
            </section>
          ))}

          {quizData && (
            <ResourceQuiz key="quiz-syllabus" quizData={quizData} resourceSlug="syllabus" variant="desktop" />
          )}
        </div>
      </div>
    </>
  );
}
