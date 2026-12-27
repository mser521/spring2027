'use client';

import { useEffect, useState } from 'react';
import CourseHero from '@/components/CourseHero';
import QuickLinks from '@/components/QuickLinks';
import ResourceQuiz from '@/components/ResourceQuiz';
import TabbedList from '@/components/TabbedList';
import type { QuizData, QuizMetadata } from '@/lib/markdown';
import type { QuickLink, SiteMetadata } from '@/lib/site-metadata';
import { formatDate, todayISO } from '@/lib/utils';

export interface QuizListItem extends QuizMetadata {
  quizData: QuizData | null;
  cheatsheetContent: string | null;
  weekNumber?: number;
}

type QuizScores = Record<string, { score: number; total: number }>;

const rowGrid = 'grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[6rem_minmax(0,1fr)_7rem_6rem_4rem]';

function readScores(quizzes: QuizListItem[]): QuizScores {
  const scores: QuizScores = {};
  quizzes.forEach((quiz) => {
    try {
      const saved = localStorage.getItem(`quiz-${quiz.slug}`);
      const state = saved ? JSON.parse(saved) : null;
      if (state?.completed) {
        scores[quiz.slug] = { score: state.score || 0, total: quiz.quizData?.questions?.length || 0 };
      }
    } catch {
      // Ignore unreadable saved state; the quiz just shows as not taken.
    }
  });
  return scores;
}

interface QuizzesContentProps {
  quizzes: QuizListItem[];
  metadata: SiteMetadata;
  quickLinks: QuickLink[];
}

export default function QuizzesContent({ quizzes, metadata, quickLinks }: QuizzesContentProps) {
  const today = todayISO();
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  // Scores live in localStorage, so read them after hydration; poll to pick up results from the open quiz.
  const [scores, setScores] = useState<QuizScores>({});
  useEffect(() => {
    const refresh = () =>
      setScores((prev) => {
        const next = readScores(quizzes);
        return JSON.stringify(next) === JSON.stringify(prev) ? prev : next;
      });
    refresh();
    window.addEventListener('storage', refresh);
    const interval = setInterval(refresh, 500);
    return () => {
      window.removeEventListener('storage', refresh);
      clearInterval(interval);
    };
  }, [quizzes]);

  const openQuiz = quizzes.find((quiz) => quiz.slug === openSlug);

  const tabs = [
    {
      label: 'Upcoming',
      items: quizzes.filter((quiz) => !quiz.start_date || quiz.start_date >= today),
      emptyMessage: 'No upcoming quizzes.',
    },
    {
      label: 'Past',
      items: quizzes.filter((quiz) => quiz.start_date && quiz.start_date < today).reverse(),
      emptyMessage: 'No past quizzes yet.',
    },
  ];

  const renderItem = (quiz: QuizListItem) => {
    const score = scores[quiz.slug];
    const rowClass = `grid min-h-16 w-full items-center gap-x-3 gap-y-1 px-4 py-3 text-left sm:px-5 ${rowGrid}`;
    const cells = (
      <>
        <span className="text-sm font-bold text-bulldog">
          {quiz.weekNumber && quiz.weekNumber > 0 ? `Week ${quiz.weekNumber}` : 'Quiz'}
        </span>
        <span className="col-start-1 row-start-2 sm:col-start-2 sm:row-start-1">
          <span className="block text-[15px] font-semibold">{quiz.quizName}</span>
          {quiz.quizData && (
            <span className="block text-sm text-muted">
              {quiz.quizData.questions.length} {quiz.quizData.questions.length === 1 ? 'question' : 'questions'}
            </span>
          )}
        </span>
        <span className="row-start-3 text-sm text-muted sm:col-start-3 sm:row-start-1 sm:text-right">
          {quiz.start_date ? <time dateTime={quiz.start_date}>{formatDate(quiz.start_date)}</time> : 'Date not posted'}
        </span>
        <span className="row-start-4 text-sm text-muted sm:col-start-4 sm:row-start-1 sm:text-right">
          {score && (
            <>
              <span className="sr-only">Score: </span>
              {score.score}/{score.total}
            </>
          )}
        </span>
      </>
    );

    if (!quiz.quizData) {
      return <div className={rowClass}>{cells}</div>;
    }

    return (
      <button
        type="button"
        onClick={() => setOpenSlug(quiz.slug)}
        className={`${rowClass} cursor-pointer hover:bg-blue-wash focus-visible:-outline-offset-2`}
      >
        {cells}
        <span className="col-start-2 row-span-4 row-start-1 text-sm font-bold text-bulldog sm:col-start-5 sm:row-span-1 sm:text-right">
          {score ? 'Retake' : 'Take'}
        </span>
      </button>
    );
  };

  return (
    <>
      <CourseHero
        title="Quizzes"
        description="Practice quizzes to check your understanding of course material."
        detail="Your most recent score is saved in this browser, and you can retake any quiz."
        icon="layers"
      />

      <div className="mt-5 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_290px]">
        <TabbedList
          id="quiz"
          title="Quiz list"
          tabs={tabs}
          getKey={(quiz) => quiz.slug}
          renderItem={renderItem}
          header={
            <div className={`grid flex-1 gap-x-3 px-5 py-2.5 ${rowGrid}`}>
              <span>Week</span>
              <span>Quiz</span>
              <span className="text-right">Date</span>
              <span className="text-right">Score</span>
              <span />
            </div>
          }
        />
        <QuickLinks metadata={metadata} links={quickLinks} />
      </div>

      {openQuiz?.quizData && (
        <div className="fixed inset-0 z-[500]">
          <ResourceQuiz
            quizData={openQuiz.quizData}
            resourceSlug={openQuiz.slug}
            variant="desktop"
            autoOpen={true}
            onClose={() => setOpenSlug(null)}
            cheatsheetContent={openQuiz.cheatsheetContent || undefined}
          />
        </div>
      )}
    </>
  );
}
