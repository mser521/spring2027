'use client';

import GitHistoryDiagram from './GitHistoryDiagram';
import { FAST_FORWARD } from './diagrams.generated';
import type { GitDiagramProps } from './types';

/** Animated walkthrough: a fast-forward merge just moves the main pointer. */
export default function FastForwardDiagram(props: GitDiagramProps) {
  return <GitHistoryDiagram data={FAST_FORWARD} {...props} />;
}
