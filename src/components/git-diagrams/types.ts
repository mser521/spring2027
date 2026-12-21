export interface GitDiagramCommand {
  /** "cmd" is typed one letter at a time; "note" is a gray block of git output and comments shown at once. */
  kind: 'cmd' | 'note';
  text: string;
}

export interface GitDiagramStep {
  title: string;
  /** Commands that are new in this step (earlier ones are shown dimmed as history). */
  commands: GitDiagramCommand[];
  /** The branch HEAD points at in this step, or null before the first checkout. */
  branch: string | null;
  effect: string;
}

export interface GitDiagramData {
  /** Short id, also used to keep SVG marker ids unique. */
  id: string;
  title: string;
  note: string;
  legend: string;
  /** Resting point (percent of the CSS animation timeline) for each step. */
  states: number[];
  /** The complete inline <svg>. Every animation in it is paused and positioned by the CSS variable --p. */
  svg: string;
  steps: GitDiagramStep[];
}

export interface GitDiagramProps {
  /** Start expanded. Diagrams are collapsed by default. */
  defaultOpen?: boolean;
}
