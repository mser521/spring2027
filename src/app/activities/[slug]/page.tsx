import { getPostData, getQuizData, getQuizCheatsheet } from '@/lib/markdown';
import { extractQuizSlugs } from '@/lib/embeds';
import type { EmbeddedQuiz } from '@/components/embeds/EmbedContext';
import { generateStaticParamsForContentType, validatePostForRender } from '@/lib/static-params';
import CoursePageLayout from '@/components/CoursePageLayout';
import CourseDetailContent from '@/components/CourseDetailContent';
import MarkdownContent from '@/components/MarkdownContent';
import StyleGuideStyles from '@/components/StyleGuideStyles';
import ResourceQuiz from '@/components/ResourceQuiz';
import { formatDate } from '@/lib/utils';
import { notFound } from 'next/navigation';

interface AssignmentPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = false;

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  return generateStaticParamsForContentType('activities');
}

export default async function AssignmentPage({ params }: AssignmentPageProps) {
  try {
    const { slug } = await params;
    const postData = await getPostData(slug, 'activities');

    if (!validatePostForRender(slug, postData, 'activities')) {
      notFound();
    }

    const { heading_max_level } = postData;
    const isStyleGuideDemo = slug === 'style-guide-demo';
    const isFinalStudyGuide = slug === 'final-study-guide';
    const quizData = getQuizData(slug);

    const embeddedQuizzes: Record<string, EmbeddedQuiz> = {};
    for (const quizSlug of extractQuizSlugs(postData.content)) {
      const embedded = getQuizData(quizSlug);
      if (embedded && embedded.draft !== 1) {
        embeddedQuizzes[quizSlug] = {
          slug: quizSlug,
          quizData: embedded,
          cheatsheetContent: getQuizCheatsheet(embedded, quizSlug),
        };
      }
    }

    return (
      <CoursePageLayout>
        <CourseDetailContent
          backHref="/"
          backLabel="Schedule"
          eyebrow={postData.type}
          title={postData.title}
          showToc={postData.toc !== false}
          tocMaxLevel={heading_max_level || 2}
          meta={postData.due_date ? <>Due {formatDate(postData.due_date)} at 11:59pm</> : postData.excerpt}
        >
          {isStyleGuideDemo && <StyleGuideStyles />}
          <MarkdownContent
            content={postData.content}
            quizzes={embeddedQuizzes}
            className={isFinalStudyGuide ? 'activity-content final-study-guide' : 'activity-content'}
          />
          {quizData && quizData.draft !== 1 && (
            <ResourceQuiz key={`quiz-${slug}`} quizData={quizData} resourceSlug={slug} variant="desktop" />
          )}
        </CourseDetailContent>
      </CoursePageLayout>
    );
  } catch {
    notFound();
  }
}
