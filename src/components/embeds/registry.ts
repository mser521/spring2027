import type { ComponentType } from 'react';
import FastForwardDiagram from '@/components/git-diagrams/FastForwardDiagram';
import MergeCommitDiagram from '@/components/git-diagrams/MergeCommitDiagram';
import RebaseDiagram from '@/components/git-diagrams/RebaseDiagram';
import QuizButtons from './QuizButtons';
import FullStackFlowDiagram from '@/components/full-stack/FullStackFlowDiagram';
import MeetingReadings from '@/components/schedule-entry/MeetingReadings';

/**
 * React components that markdown can embed with a placeholder element:
 *   <div data-react-component="FastForwardDiagram" data-props='{"defaultOpen":true}'></div>
 * MarkdownContent mounts the named component into the placeholder and passes data-props (JSON) as props.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const EMBED_COMPONENTS: Record<string, ComponentType<any>> = {
  FastForwardDiagram,
  MergeCommitDiagram,
  RebaseDiagram,
  QuizButtons,
  FullStackFlowDiagram,
  MeetingReadings,
};
