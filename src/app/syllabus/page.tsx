import CoursePageLayout from '@/components/CoursePageLayout';
import SyllabusContent from '@/components/SyllabusContent';
import { getPostData, getQuizData } from '@/lib/markdown';
import { parseSyllabusHtml } from '@/lib/syllabus';

export default async function SyllabusPage() {
  const postData = await getPostData('syllabus');
  const quizData = getQuizData('syllabus');

  return (
    <CoursePageLayout>
      <SyllabusContent parsed={parseSyllabusHtml(postData.content)} quizData={quizData} />
    </CoursePageLayout>
  );
}
