import { getPostData, getQuizData } from '@/lib/markdown';
import { generateStaticParamsForContentType, validatePostForRender } from '@/lib/static-params';
import CoursePageLayout from '@/components/CoursePageLayout';
import CourseDetailContent from '@/components/CourseDetailContent';
import MarkdownContent from '@/components/MarkdownContent';
import StyleGuideStyles from '@/components/StyleGuideStyles';
import ResourceQuiz from '@/components/ResourceQuiz';
import { assignmentLabel } from '@/lib/course-assignments';
import { formatDate } from '@/lib/utils';
import { notFound } from 'next/navigation';

interface AssignmentPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function AssignmentPage({ params }: AssignmentPageProps) {
  try {
    const { slug } = await params;
    const postData = await getPostData(slug, 'assignments');

    if (!validatePostForRender(slug, postData, 'assignments')) {
      notFound();
    }

    const { heading_max_level } = postData;
    const isStyleGuideDemo = slug === 'style-guide-demo';
    const isTutorial02 = slug === 'tutorial02';
    const quizData = getQuizData(slug);

    return (
      <CoursePageLayout>
        <CourseDetailContent
          backHref="/assignments"
          backLabel="Assignments"
          eyebrow={assignmentLabel(postData)}
          title={postData.title}
          showToc={postData.toc !== false}
          tocMaxLevel={heading_max_level || 2}
          meta={postData.due_date ? <>Due {formatDate(postData.due_date)} at 11:59pm</> : postData.excerpt}
        >
          <div className={`assignment-page${isTutorial02 ? ' assignment-page-tutorial02' : ''}${postData.type === 'lab' ? ' lab-page' : ''}`}>
            {isStyleGuideDemo && <StyleGuideStyles />}
            <MarkdownContent content={postData.content} />
            {quizData && quizData.draft !== 1 && (
              <ResourceQuiz key={`quiz-${slug}`} quizData={quizData} resourceSlug={slug} variant="desktop" />
            )}
          </div>
        </CourseDetailContent>
      </CoursePageLayout>
    );
  } catch {
    notFound();
  }
}

export const dynamicParams = false;

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  return generateStaticParamsForContentType('assignments');
}
