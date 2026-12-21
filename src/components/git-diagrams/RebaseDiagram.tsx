'use client';

import GitHistoryDiagram from './GitHistoryDiagram';
import { REBASE } from './diagrams.generated';
import type { GitDiagramProps } from './types';

/** Animated walkthrough: a rebase replays commits on a new base, creating new commit IDs (with a conflict). */
export default function RebaseDiagram(props: GitDiagramProps) {
  return <GitHistoryDiagram data={REBASE} {...props} />;
}
