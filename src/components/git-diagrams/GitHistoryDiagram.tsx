'use client';

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import type { GitDiagramData, GitDiagramProps } from './types';

// Tunable timing (milliseconds)
const TYPE_START_DELAY = 250; // before the first letter
const TYPE_MIN = 35; // per letter (plus up to TYPE_JITTER)
const TYPE_JITTER = 35;
const BETWEEN_COMMANDS = 400;
const ENTER_PAUSE = 450; // after the last letter, before the diagram reacts

const STATUS_LABELS: Record<string, string> = {
  new: 'added',
  modified: 'changed: new blob',
  conflict: 'conflict: you resolved it, new blob',
  same: 'unchanged: reuses parent’s blob',
};

interface CommitInfo {
  name: string;
  parent: string;
  note: string;
  rows: { file: string; blob: string; status: string }[];
}

function readCommit(el: Element): CommitInfo {
  return {
    name: el.getAttribute('data-commit') ?? '',
    parent: el.getAttribute('data-parent') ?? '',
    note: el.getAttribute('data-note') ?? '',
    rows: (el.getAttribute('data-files') ?? '')
      .split('|')
      .filter(Boolean)
      .map((entry) => {
        const [file, blob, status] = entry.split(':');
        return { file, blob, status };
      }),
  };
}

/**
 * A step-through walkthrough of a git history animation.
 *
 * The diagram is an inline SVG whose animations are all paused and positioned by the CSS variable `--p`
 * (percent of the timeline). Moving between steps tweens `--p` between the per-step resting points in
 * `data.states`. Each step first "types" its git command(s), and only then does the diagram react.
 * Click a commit to see which file blobs it points to.
 */
export default function GitHistoryDiagram({ data, defaultOpen = false }: { data: GitDiagramData } & GitDiagramProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [step, setStep] = useState(0);
  // While typing: commands before `cur` are complete, `cur` shows `k` letters, later ones are hidden.
  const [typing, setTyping] = useState<{ cur: number; k: number } | null>(null);
  const [selected, setSelected] = useState<CommitInfo | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const stepRef = useRef(0);
  const pRef = useRef(data.states[0]);
  const rafRef = useRef(0);
  const timerRef = useRef(0);

  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const svg = useMemo(
    () => data.svg.split(`ga-arrow-${data.id}`).join(`ga-arrow-${data.id}-${uid}`),
    [data.svg, data.id, uid],
  );

  const lastStep = data.steps.length - 1;

  const setP = useCallback((p: number) => {
    stageRef.current?.querySelector<SVGElement>('svg.git-anim')?.style.setProperty('--p', String(p));
  }, []);

  const stopTimers = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    clearTimeout(timerRef.current);
    rafRef.current = 0;
    timerRef.current = 0;
  }, []);

  useEffect(() => stopTimers, [stopTimers]);

  // Type the step's commands one character at a time, then call done()
  const typeStep = useCallback(
    (index: number, done: () => void) => {
      const cmds = data.steps[index].commands;
      const typed = cmds.map((c, j) => (c.kind === 'cmd' ? j : -1)).filter((j) => j >= 0);
      if (typed.length === 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        done();
        return;
      }
      let ti = 0;
      let k = 0;
      const tick = () => {
        const j = typed[ti];
        const full = cmds[j].text;
        if (k < full.length) {
          k += 1;
          setTyping({ cur: j, k });
          timerRef.current = window.setTimeout(tick, TYPE_MIN + Math.random() * TYPE_JITTER);
          return;
        }
        ti += 1;
        k = 0;
        if (ti < typed.length) {
          timerRef.current = window.setTimeout(tick, BETWEEN_COMMANDS);
        } else {
          // brief pause (the "Enter" key) before the diagram reacts
          timerRef.current = window.setTimeout(() => {
            timerRef.current = 0;
            setTyping(null);
            done();
          }, ENTER_PAUSE);
        }
      };
      setTyping({ cur: typed[0], k: 0 });
      timerRef.current = window.setTimeout(tick, TYPE_START_DELAY);
    },
    [data.steps],
  );

  // Move to a step. A forward move first types the step's command, then tweens --p to the step's resting point.
  const goTo = useCallback(
    (i: number) => {
      const target = Math.max(0, Math.min(lastStep, i));
      stopTimers();
      setTyping(null);
      const forward = target > stepRef.current;
      stepRef.current = target;
      setStep(target);
      const run = () => {
        const from = pRef.current;
        const to = data.states[target];
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const ms = reduce ? 0 : Math.max(900, Math.min(2800, Math.abs(to - from) * 90));
        if (ms === 0 || from === to) {
          pRef.current = to;
          setP(to);
          return;
        }
        const start = performance.now();
        const frame = (now: number) => {
          const t = Math.min(1, (now - start) / ms);
          pRef.current = from + (to - from) * t;
          setP(pRef.current);
          rafRef.current = t < 1 ? requestAnimationFrame(frame) : 0;
        };
        rafRef.current = requestAnimationFrame(frame);
      };
      if (forward) typeStep(target, run);
      else run();
    },
    [data.states, lastStep, setP, stopTimers, typeStep],
  );

  // Forward clicks are ignored while a step is still typing or animating, so every step always
  // types its command, pauses, and only then lets the diagram react.
  const isBusy = () => timerRef.current !== 0 || rafRef.current !== 0;

  const manualGo = (i: number) => {
    if (i > stepRef.current && isBusy()) return;
    goTo(i);
  };

  const onNext = () => (stepRef.current >= lastStep ? manualGo(0) : manualGo(stepRef.current + 1));

  const showFiles = (commit: Element) => {
    // Ignore commits that have not appeared yet in the animation
    const fade = commit.parentElement;
    if (fade && parseFloat(getComputedStyle(fade).opacity) < 0.5) return;
    const wasSelected = commit.classList.contains('ga-selected');
    stageRef.current?.querySelectorAll('.ga-selected').forEach((el) => el.classList.remove('ga-selected'));
    if (wasSelected) {
      setSelected(null);
      return;
    }
    commit.classList.add('ga-selected');
    setSelected(readCommit(commit));
  };

  const onClick = (event: React.MouseEvent) => {
    const commit = (event.target as HTMLElement).closest('.ga-commit');
    if (commit && stageRef.current?.contains(commit)) showFiles(commit);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const commit = (event.target as HTMLElement).closest('.ga-commit');
    if (commit && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      showFiles(commit);
      return;
    }
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    manualGo(stepRef.current + (event.key === 'ArrowRight' ? 1 : -1));
  };

  // Earlier commands stay visible, dimmed, as terminal history
  const history = data.steps.slice(0, step).flatMap((s) => s.commands);
  const current = data.steps[step];

  const renderCommand = (c: { kind: 'cmd' | 'note'; text: string }, key: string, old: boolean, j = -1) => {
    if (c.kind === 'note') {
      return (
        <div key={key} className={`gas-cmd gas-out gas-note${old ? ' gas-old' : ''}`}>
          <code>{c.text}</code>
        </div>
      );
    }
    let shown = c.text;
    let isCurrent = false;
    if (!old && typing) {
      if (j > typing.cur) return null; // not typed yet
      if (j === typing.cur) {
        shown = c.text.slice(0, typing.k);
        isCurrent = true;
      }
    }
    return (
      <div key={key} className={`gas-cmd${old ? ' gas-old' : ''}${isCurrent ? ' is-current' : ''}`}>
        <code>
          <span className="gas-typed" aria-hidden="true">
            {shown}
          </span>
          <span className="sr-only">{c.text}</span>
        </code>
      </div>
    );
  };

  return (
    <details className="git-anim-card" open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>
        {data.title}: {data.note}
      </summary>
      <figure
        className="git-anim-figure"
        data-ga-ready="1"
        tabIndex={0}
        aria-label={`${data.title} walkthrough: use the Previous and Next buttons or the arrow keys to step`}
        onClick={onClick}
        onKeyDown={onKeyDown}
      >
        <div ref={stageRef} className="git-anim-stage" dangerouslySetInnerHTML={{ __html: svg }} />
        <figcaption>{data.legend}</figcaption>
        <div className="git-anim-steps" aria-live="polite">
          <ol>
            <li className={`gas-step is-active${typing ? ' is-typing' : ''}`}>
              <div className="gas-title">
                <span className="gas-num">{step}</span>
                <strong>{current.title}</strong>
              </div>
              {history.map((c, j) => renderCommand(c, `h${j}`, true))}
              {current.commands.map((c, j) => renderCommand(c, `c${j}`, false, j))}
              {current.branch === null ? (
                <div className="gas-branch">
                  Working branch: none yet (<code>HEAD</code> is not set)
                </div>
              ) : (
                <div className="gas-branch">
                  Working branch (<code>HEAD</code>): <span className="gas-pill">{current.branch}</span>
                </div>
              )}
              <p className="gas-effect">{current.effect}</p>
            </li>
          </ol>
        </div>
        <div className="git-anim-files" aria-live="polite">
          {selected && (
            <>
              <div>
                <strong>Commit {selected.name}</strong>
                {selected.parent ? ` (parent: ${selected.parent})` : ' (no parent)'} points to a snapshot of every file:
              </div>
              <table>
                <thead>
                  <tr>
                    <th>File</th>
                    <th>Blob in .git</th>
                    <th>Compared to parent</th>
                  </tr>
                </thead>
                <tbody>
                  {selected.rows.map((r) => (
                    <tr
                      key={r.file}
                      className={r.status === 'same' ? 'gaf-same' : r.status === 'conflict' ? 'gaf-conflict' : 'gaf-modified'}
                    >
                      <td>{r.file}</td>
                      <td>{r.blob}</td>
                      <td>{STATUS_LABELS[r.status] ?? r.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {selected.note && <p className="gaf-note">{selected.note}</p>}
            </>
          )}
        </div>
        <div className="git-anim-footer">
          <button type="button" className="git-anim-nav git-anim-prev" aria-label="Previous step" disabled={step === 0} onClick={() => manualGo(stepRef.current - 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
            </svg>
            <span>Previous</span>
          </button>
          <span className="gas-count">{step === 0 ? 'Start' : `Step ${step} of ${lastStep}`}</span>
          <button
            type="button"
            className="git-anim-nav git-anim-next"
            aria-label={step === lastStep ? 'Restart from the beginning' : 'Next step'}
            onClick={onNext}
          >
            <span>{step === lastStep ? 'Restart' : 'Next'}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8.59 16.59 10 18l6-6-6-6-1.41 1.41L13.17 12z" />
            </svg>
          </button>
        </div>
      </figure>
    </details>
  );
}
