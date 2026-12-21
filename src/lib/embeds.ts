/** Quiz slugs referenced by <div data-react-component="QuizButtons" data-props='{"quizzes":[...]}'> in markdown. */
export function extractQuizSlugs(content: string): string[] {
  const slugs = new Set<string>();
  const re = /data-react-component="QuizButtons"[^>]*data-props='([^']*)'/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(content))) {
    try {
      const props = JSON.parse(m[1].replace(/&quot;/g, '"'));
      (props.quizzes ?? []).forEach((s: string) => slugs.add(s));
    } catch {
      /* ignore malformed props */
    }
  }
  return [...slugs];
}
