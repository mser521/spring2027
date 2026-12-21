'use client';

import { createContext, useContext } from 'react';
import type { QuizData } from '@/components/quiz/types';

export interface EmbeddedQuiz {
  slug: string;
  quizData: QuizData;
  cheatsheetContent?: string | null;
}

/** Data a page passes to MarkdownContent for the React components embedded in its markdown. */
interface EmbedContextValue {
  quizzes: Record<string, EmbeddedQuiz>;
}

export const EmbedContext = createContext<EmbedContextValue>({ quizzes: {} });

export function useEmbedData() {
  return useContext(EmbedContext);
}
