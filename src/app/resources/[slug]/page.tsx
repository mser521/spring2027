import { getPostData, getQuizData, getQuizCheatsheet, getAllMatchingQuizzes } from '@/lib/markdown';
import { generateStaticParamsForContentType, validatePostForRender } from '@/lib/static-params';
import CoursePageLayout from '@/components/CoursePageLayout';
import CourseDetailContent from '@/components/CourseDetailContent';
import MarkdownContent from '@/components/MarkdownContent';
import ResourceQuizzesWrapper from '@/components/ResourceQuizzesWrapper';
import { getCourseResources } from '@/lib/course-resources';
import { notFound } from 'next/navigation';
import Link from 'next/link';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = false;

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  return generateStaticParamsForContentType('resources');
}

export default async function ResourcePage({ params }: PageProps) {
  const { slug } = await params;

  try {
    const postData = await getPostData(slug, 'resources');

    if (!validatePostForRender(slug, postData, 'resources')) {
      notFound();
    }

    const { title, excerpt, group, toc, heading_max_level, quizzes: explicitQuizzes } = postData;
    const quizSlugs: string[] = explicitQuizzes && explicitQuizzes.length > 0
      ? explicitQuizzes
      : getAllMatchingQuizzes(slug);

    const quizzesWithData = quizSlugs.map((quizSlug) => {
      const quizData = getQuizData(quizSlug);
      const cheatsheetContent = getQuizCheatsheet(quizData, quizSlug);
      return {
        slug: quizSlug,
        quizData,
        cheatsheetContent,
      };
    }).filter((item) => item.quizData !== null && item.quizData.draft !== 1);

    const resources = getCourseResources();
    const currentIndex = resources.findIndex((resource) => resource.id === slug);
    const previousResource = currentIndex > 0 ? resources[currentIndex - 1] : null;
    const nextResource = currentIndex < resources.length - 1 ? resources[currentIndex + 1] : null;

    return (
      <CoursePageLayout>
        <CourseDetailContent
          backHref="/resources"
          backLabel="Resources"
          eyebrow={group}
          title={title}
          showToc={toc !== false}
          tocMaxLevel={heading_max_level || 2}
          meta={excerpt}
          footer={(previousResource || nextResource) ? (
            <div className="mt-8 flex flex-col justify-between gap-3 border-t border-line pt-5 sm:flex-row">
              {previousResource ? (
                <Link href={`/resources/${previousResource.id}`} className="text-sm font-bold text-bulldog hover:underline">
                  ← {previousResource.title}
                </Link>
              ) : <span />}
              {nextResource ? (
                <Link href={`/resources/${nextResource.id}`} className="text-sm font-bold text-bulldog hover:underline sm:text-right">
                  {nextResource.title} →
                </Link>
              ) : null}
            </div>
          ) : null}
        >
          <MarkdownContent content={postData.content} />
          {quizzesWithData.length > 0 && (
            <ResourceQuizzesWrapper quizzes={quizzesWithData.map((item) => ({
              slug: item.slug,
              quizData: item.quizData!,
              cheatsheetContent: item.cheatsheetContent,
            }))} />
          )}
        </CourseDetailContent>
      </CoursePageLayout>
    );
  } catch {
    notFound();
  }
}
