import { getPostData, getQuizData, getQuizCheatsheet, getAllMatchingQuizzes } from '@/lib/markdown';
import { parseActivitySections } from '@/lib/activity-sections';
import { generateStaticParamsForContentType, validatePostForRender } from '@/lib/static-params';
import CoursePageLayout from '@/components/CoursePageLayout';
import TableOfContents from '@/components/TableOfContents';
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

    const { introHtml, sections } = parseActivitySections(postData.content);
    const showToc = toc !== false;

    return (
      <CoursePageLayout>
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_290px]">
          {showToc && (
            <nav aria-label="On this page" data-toc="true" className="overflow-hidden rounded-2xl border border-line bg-white dark:bg-[#12202e] lg:sticky lg:top-20 lg:col-start-2 lg:row-start-1">
              <div className="flex items-center gap-2 border-b border-line bg-blue-wash px-4 py-3 dark:bg-[#183047]">
                <i className="fas fa-list-ul text-xs text-bulldog" aria-hidden="true" />
                <h2 className="font-display text-sm font-extrabold uppercase tracking-wider text-bulldog">
                  On this page
                </h2>
              </div>
              <div className="p-3">
                <div className="course-toc">
                  <TableOfContents maxLevel={heading_max_level || 2} />
                </div>
                <div className="mt-3 border-t border-line pt-2">
                  <Link href="/resources" className="inline-flex min-h-11 items-center px-2 text-sm font-bold text-bulldog hover:underline">
                    All Resources
                  </Link>
                </div>
              </div>
            </nav>
          )}

          <article data-content-main="true" className="space-y-5 lg:col-start-1 lg:row-start-1">
            <header className="activity-card rounded-2xl border border-line bg-white p-6 dark:bg-[#12202e] sm:p-7">
              <p className="text-sm font-bold text-bulldog">
                <Link href="/resources" className="hover:underline">Resources</Link>
                {group ? <span className="text-muted"> · {group}</span> : null}
              </p>
              <h1 className="mt-2 font-display text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
                {title}
              </h1>
              {excerpt && <div className="mt-3 text-sm text-muted">{excerpt}</div>}
              {introHtml && (
                <div className="course-prose mt-5 text-[15px] leading-relaxed text-muted">
                  <MarkdownContent content={introHtml} />
                </div>
              )}
            </header>

            {sections.map((section) => (
              <section
                key={section.id}
                className="activity-card rounded-2xl border border-line bg-white p-6 dark:bg-[#12202e] sm:p-7"
              >
                <div className="flex items-center gap-3.5">
                  {section.number !== null && (
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-blue-tint text-sm font-extrabold tabular-nums text-bulldog">
                      {String(section.number).padStart(2, '0')}
                    </span>
                  )}
                  <h2
                    id={section.id}
                    className="scroll-mt-24 font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl"
                  >
                    {section.title}
                  </h2>
                </div>
                {section.html && (
                  <div className="course-prose mt-4 text-[15px] leading-relaxed text-muted">
                    <MarkdownContent content={section.html} />
                  </div>
                )}
              </section>
            ))}

            {quizzesWithData.length > 0 && (
              <div className="rounded-2xl border border-line bg-white p-6 dark:bg-[#12202e]">
                <ResourceQuizzesWrapper quizzes={quizzesWithData.map((item) => ({
                  slug: item.slug,
                  quizData: item.quizData!,
                  cheatsheetContent: item.cheatsheetContent,
                }))} />
              </div>
            )}

            {(previousResource || nextResource) && (
              <div className="flex flex-col justify-between gap-3 rounded-2xl border border-line bg-white px-6 py-4 dark:bg-[#12202e] sm:flex-row">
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
            )}
          </article>
        </div>
      </CoursePageLayout>
    );
  } catch {
    notFound();
  }
}
