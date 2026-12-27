import { getAllQuizMetadata, getQuizData, getQuizCheatsheet } from '@/lib/markdown';
import { getQuickLinks, getSiteMetadata } from '@/lib/site-metadata';
import CoursePageLayout from '@/components/CoursePageLayout';
import QuizzesContent, { QuizListItem } from '@/components/QuizzesContent';

function getWeekNumber(dateString: string): number {
  // Semester starts January 11, 2027 (Monday classes begin)
  const semesterStart = new Date(2027, 0, 11);
  const [year, month, day] = dateString.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const diffDays = Math.floor((date.getTime() - semesterStart.getTime()) / (1000 * 60 * 60 * 24));
  return Math.floor(diffDays / 7) + 1;
}

export default async function QuizzesPage() {
  const quizzes: QuizListItem[] = getAllQuizMetadata()
    .filter((quiz) => quiz.draft !== 1)
    .map((quiz) => {
      const quizData = getQuizData(quiz.slug);
      return {
        ...quiz,
        quizData,
        cheatsheetContent: getQuizCheatsheet(quizData, quiz.slug),
        weekNumber: quiz.start_date ? getWeekNumber(quiz.start_date) : undefined,
      };
    });

  quizzes.sort((a, b) => {
    if (a.start_date && b.start_date) return a.start_date.localeCompare(b.start_date);
    if (a.start_date) return -1;
    if (b.start_date) return 1;
    return a.quizName.localeCompare(b.quizName);
  });

  return (
    <CoursePageLayout>
      <QuizzesContent quizzes={quizzes} metadata={getSiteMetadata()} quickLinks={getQuickLinks()} />
    </CoursePageLayout>
  );
}
