'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import ResourceQuiz from '@/components/ResourceQuiz';
import { useEmbedData } from './EmbedContext';

/**
 * Inline buttons that open quizzes right where they appear in the page.
 * Usage in markdown:  <div data-react-component="QuizButtons" data-props='{"quizzes":["lab01"]}'></div>
 * (the page must load the quizzes: see extractQuizSlugs in src/lib/embeds.ts)
 */
export default function QuizButtons({ quizzes }: { quizzes: string[] }) {
  const { quizzes: available } = useEmbedData();
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [done, setDone] = useState<Record<string, boolean>>({});

  // Read completion from localStorage after mount (avoids a hydration mismatch)
  useEffect(() => {
    const next: Record<string, boolean> = {};
    quizzes.forEach((slug) => {
      try {
        const saved = localStorage.getItem(`quiz-${slug}`);
        next[slug] = saved ? Boolean(JSON.parse(saved).completed) : false;
      } catch {
        next[slug] = false;
      }
    });
    setDone(next);
  }, [quizzes, openSlug]);

  const items = quizzes.map((slug) => available[slug]).filter(Boolean);
  if (items.length === 0) return null;
  const open = openSlug ? available[openSlug] : null;

  return (
    <>
      <div className="quiz-buttons">
        {items.map(({ slug, quizData }) => (
          <button key={slug} type="button" className="quiz-button" onClick={() => setOpenSlug(slug)}>
            {quizData.quizName ?? slug}
            {done[slug] && <span aria-hidden="true"> ✓</span>}
            {done[slug] && <span className="sr-only"> (completed)</span>}
          </button>
        ))}
      </div>
      {open &&
        // Portal to <body>: an ancestor's CSS transform would otherwise trap a position:fixed drawer
        createPortal(
        <div className="fixed inset-0 z-[500]">
          <ResourceQuiz
            quizData={open.quizData}
            resourceSlug={open.slug}
            variant="desktop"
            autoOpen={true}
            onClose={() => setOpenSlug(null)}
            cheatsheetContent={open.cheatsheetContent || undefined}
          />
        </div>,
        document.body,
      )}
    </>
  );
}
