'use client'

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Quiz, ScheduleQuiz } from './types';

interface QuizzesListProps {
  quizzes?: Quiz[];
  scheduleQuizzes?: ScheduleQuiz[];
  meetingKey: string;
  checklist: {
    isChecked: (key: string) => boolean;
    toggleChecked: (key: string) => void;
  };
  enableChecklist: boolean;
  isDark: boolean;
  onOpenQuiz: (slug: string) => void;
}

function QuizItem({ 
  quiz, 
  index, 
  meetingKey,
  checklist,
  enableChecklist,
  isDark,
  onOpen 
}: { 
  quiz: Quiz; 
  index: number;
  meetingKey: string;
  checklist: {
    isChecked: (key: string) => boolean;
    toggleChecked: (key: string) => void;
  };
  enableChecklist: boolean;
  isDark: boolean;
  onOpen: (slug: string) => void;
}) {
  const isDraft = quiz.draft === 1 || quiz.quizData?.draft === 1;
  const itemKey = `${meetingKey}-quiz-${index}`;
  const isChecked = enableChecklist && !isDraft ? checklist.isChecked(itemKey) : false;
  
  // Get quiz completion status and score from localStorage (for display only, not auto-sync)
  const [quizStatus, setQuizStatus] = useState<{ completed: boolean; score: number; total: number } | null>(null);
  
  // Load quiz status once on mount (for informational display only)
  useEffect(() => {
    if (typeof window === 'undefined' || isDraft) return;
    
    try {
      const storageKey = `quiz-${quiz.slug}`;
      const saved = localStorage.getItem(storageKey);
      const totalQuestions = quiz.quizData?.questions?.length || 0;
      
      if (saved) {
        const savedState = JSON.parse(saved);
        setQuizStatus({
          completed: savedState.completed || false,
          score: savedState.score || 0,
          total: totalQuestions
        });
      }
    } catch (error) {
      console.error('Error reading quiz status:', error);
    }
  }, [quiz.slug, quiz.quizData?.questions?.length, isDraft]);
  
  return (
    <div className="flex items-start gap-2">
      {!isDraft && enableChecklist && (
        <input
          type="checkbox"
          aria-label={`Quiz "${quiz.title}" ${isChecked ? 'completed' : 'not completed'}`}
          checked={isChecked}
          onChange={() => {
            if (enableChecklist) {
              checklist.toggleChecked(itemKey);
            }
          }}
          disabled={!enableChecklist}
          onClick={(e) => e.stopPropagation()}
            className="mt-1 w-4 h-4 rounded border-2 border-line accent-bulldog cursor-default flex-shrink-0"
        />
      )}
      <div className="flex-1">
        {isDraft ? (
          <span>
            {quiz.title}
            {(quiz.notes || quiz.quizData?.notes) && (
              <span className="ml-1 text-gray-600 dark:text-gray-400"> ({quiz.notes || quiz.quizData?.notes})</span>
            )}
          </span>
        ) : (
          <><div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onOpen(quiz.slug);
              }}
              className={`text-left text-sm font-semibold schedule-link hover:underline ${isChecked ? '!line-through opacity-60' : ''}`}
            >
              {quiz.title}
            </button>
            {(quiz.notes || quiz.quizData?.notes) && (
              <span className=" text-gray-600 dark:text-gray-400" style={isDark ? { color: '#9ca3af' } : undefined}>
                ({quiz.notes || quiz.quizData?.notes})
              </span>
            )}
            
          </div>
          {quizStatus && quizStatus.completed && (
              <div className="text-sm text-gray-600 dark:text-gray-400" style={isDark ? { color: '#9ca3af' } : undefined}>
                Previous score: {quizStatus.score} / {quizStatus.total} ({quizStatus.total > 0 ? Math.round((quizStatus.score / quizStatus.total) * 100) : 0}%)
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function QuizzesList({
  quizzes,
  scheduleQuizzes,
  meetingKey,
  checklist,
  enableChecklist,
  isDark,
  onOpenQuiz,
}: QuizzesListProps) {
  const hasQuizzes = quizzes && quizzes.length > 0;
  const hasScheduleQuizzes = scheduleQuizzes && scheduleQuizzes.length > 0;
  const hasAnyQuizzes = hasQuizzes || hasScheduleQuizzes;

  if (!hasAnyQuizzes) {
    return null;
  }

  function renderScheduleQuiz(quiz: ScheduleQuiz, index: number) {
    const itemKey = `${meetingKey}-schedule-quiz-${index}`;
    const isChecked = enableChecklist ? checklist.isChecked(itemKey) : false;
    const isExternalLink = quiz.url.startsWith('http');
    
    return (
      <li key={index} className="mb-0 text-sm text-ink">
        <div className="flex items-start gap-2">
          {enableChecklist && (
            <input
              type="checkbox"
              aria-label={`Mark quiz "${quiz.quizName}" as ${isChecked ? 'uncompleted' : 'completed'}`}
              checked={isChecked}
              onChange={() => checklist.toggleChecked(itemKey)}
              onClick={(e) => e.stopPropagation()}
              className="mt-1 w-4 h-4 rounded border-2 border-line accent-bulldog cursor-pointer flex-shrink-0"
            />
          )}
          <div className={`flex-1 ${isChecked ? '!line-through opacity-60' : ''}`}>
            {isExternalLink ? (
              <a 
                href={quiz.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-sm font-semibold schedule-link hover:underline"
                onClick={(e) => e.stopPropagation()}
              >
                {quiz.quizName}
              </a>
            ) : (
              <Link 
                href={quiz.url} 
                className="text-sm font-semibold schedule-link hover:underline"
                onClick={(e) => e.stopPropagation()}
              >
                {quiz.quizName}
              </Link>
            )}
          </div>
        </div>
      </li>
    );
  }

  return (
    <div className="mb-6">
      <strong className="text-sm font-bold text-ink">Quizzes</strong>
      <ul className="!mt-2 !list-none !pl-0">
        {/* Render regular quizzes (with quizData) */}
        {hasQuizzes && quizzes!.map((quiz, index) => (
          <li key={index} className="text-sm text-ink">
            <QuizItem 
              quiz={quiz} 
              index={index} 
              meetingKey={meetingKey}
              checklist={checklist}
              enableChecklist={enableChecklist}
              isDark={isDark}
              onOpen={onOpenQuiz} 
            />
          </li>
        ))}
        {/* Render schedule quizzes (with citation) */}
        {hasScheduleQuizzes && scheduleQuizzes!.map((quiz, index) => 
          renderScheduleQuiz(quiz, index)
        )}
      </ul>
    </div>
  );
}
