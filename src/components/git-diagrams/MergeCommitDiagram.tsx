'use client';

import GitHistoryDiagram from './GitHistoryDiagram';
import { MERGE_COMMIT } from './diagrams.generated';
import type { GitDiagramProps } from './types';

/** Animated walkthrough: diverged histories are joined by a merge commit with two parents (with a conflict). */
export default function MergeCommitDiagram(props: GitDiagramProps) {
  return <GitHistoryDiagram data={MERGE_COMMIT} {...props} />;
}
