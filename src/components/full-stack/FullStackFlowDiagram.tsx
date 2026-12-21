'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { FLOWS, NODES, type Hop } from './flows';

/**
 * Animated data flow through a full-stack app: a browser plus React, FastAPI and database containers.
 * A packet travels along each arrow as you step through a flow (load the app, read data, write data).
 * The architecture and the flows live in ./flows.ts.
 */

const VIEW_W = 1020;
const VIEW_H = 400;

interface Pt {
  x: number;
  y: number;
}

// Paths only use M, H and V, so lengths and positions can be computed without touching the DOM
function parsePath(d: string): Pt[] {
  const pts: Pt[] = [];
  const re = /([MHV])\s*(-?[\d.]+)(?:[ ,]\s*(-?[\d.]+))?/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(d))) {
    const last = pts[pts.length - 1];
    if (m[1] === 'M') pts.push({ x: Number(m[2]), y: Number(m[3]) });
    else if (m[1] === 'H') pts.push({ x: Number(m[2]), y: last.y });
    else pts.push({ x: last.x, y: Number(m[2]) });
  }
  return pts;
}

function measure(pts: Pt[]) {
  const segs: number[] = [];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    const len = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    segs.push(len);
    total += len;
  }
  return { segs, total };
}

function pointAt(pts: Pt[], segs: number[], dist: number): Pt {
  let rest = dist;
  for (let i = 0; i < segs.length; i++) {
    if (rest <= segs[i] || i === segs.length - 1) {
      const t = segs[i] === 0 ? 0 : Math.min(1, rest / segs[i]);
      return { x: pts[i].x + (pts[i + 1].x - pts[i].x) * t, y: pts[i].y + (pts[i + 1].y - pts[i].y) * t };
    }
    rest -= segs[i];
  }
  return pts[pts.length - 1];
}

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export default function FullStackFlowDiagram({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const [flowIdx, setFlowIdx] = useState(0);
  const [step, setStep] = useState(0); // 0 = intro; k = hop k-1 has been (or is being) played
  const [prog, setProg] = useState(1); // progress (0..1) of the current hop
  const rafRef = useRef(0);
  const stepRef = useRef(0);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');

  const flow = FLOWS[flowIdx];
  const geo = useMemo(
    () =>
      flow.hops.map((hop) => {
        const pts = parsePath(hop.d);
        return { pts, ...measure(pts) };
      }),
    [flow],
  );

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const stop = () => {
    cancelAnimationFrame(rafRef.current);
    rafRef.current = 0;
  };

  const goTo = (target: number, animate: boolean) => {
    stop();
    stepRef.current = target;
    setStep(target);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!animate || reduce || target === 0) {
      setProg(1);
      return;
    }
    const total = geo[target - 1].total;
    const ms = Math.max(700, Math.min(2300, total * 3.4));
    const start = performance.now();
    setProg(0);
    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      setProg(t);
      rafRef.current = t < 1 ? requestAnimationFrame(frame) : 0;
    };
    rafRef.current = requestAnimationFrame(frame);
  };

  const lastStep = flow.hops.length;
  const busy = () => rafRef.current !== 0;

  const next = () => {
    if (busy()) return;
    if (stepRef.current >= lastStep) goTo(0, false);
    else goTo(stepRef.current + 1, true);
  };
  const prev = () => {
    if (stepRef.current > 0) goTo(stepRef.current - 1, false);
  };
  const pickFlow = (i: number) => {
    stop();
    stepRef.current = 0;
    setFlowIdx(i);
    setStep(0);
    setProg(1);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    }
  };

  const current: Hop | null = step > 0 ? flow.hops[step - 1] : null;
  const arrived = prog >= 1;
  const active = new Set<string>(current ? [current.from, current.to, ...(current.also ?? [])] : []);
  const pulsing = new Set<string>(current && arrived ? [current.to, ...(current.also ?? [])] : []);

  // The packet's position while the current hop is animating
  let packet: { x: number; y: number; hop: Hop } | null = null;
  if (current && !arrived) {
    const g = geo[step - 1];
    packet = { ...pointAt(g.pts, g.segs, ease(prog) * g.total), hop: current };
  }

  const marker = (kind: string) => `url(#fs-arrow-${kind}-${uid})`;

  return (
    <details className="git-anim-card" open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>Full-stack data flow: from the browser to the database and back</summary>
      <figure
        className="git-anim-figure"
        data-ga-ready="1"
        tabIndex={0}
        aria-label="Full-stack data flow walkthrough: use the Previous and Next buttons or the arrow keys to step"
        onKeyDown={onKeyDown}
      >
        <div className="fs-tabs" role="tablist" aria-label="Choose a flow">
          {FLOWS.map((f, i) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={i === flowIdx}
              className={`fs-tab${i === flowIdx ? ' is-selected' : ''}`}
              onClick={() => pickFlow(i)}
            >
              {f.tab}
            </button>
          ))}
        </div>

        <div className="fs-stage">
          <svg
            className="fs-svg"
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            role="img"
            aria-label="Architecture: a browser, a React container, a FastAPI container with SQLAlchemy, and a database container"
          >
            <defs>
              {(['req', 'res', 'int'] as const).map((k) => (
                <marker
                  key={k}
                  id={`fs-arrow-${k}-${uid}`}
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto"
                >
                  <path className={`fs-head fs-${k}`} d="M0,0 L10,5 L0,10 z" />
                </marker>
              ))}
            </defs>

            {NODES.map((n) => (
              <g key={n.id} className={`fs-node fs-${n.kind}${active.has(n.id) ? ' is-active' : ''}${pulsing.has(n.id) ? ' is-pulsing' : ''}`}>
                <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={n.kind === 'inner' || n.kind === 'app' ? 8 : 12} />
                {n.kind === 'client' || n.kind === 'container' ? (
                  <text className="fs-title" x={n.x + 12} y={n.y + 24}>
                    {n.label}
                  </text>
                ) : (
                  <>
                    <text className="fs-label" x={n.x + n.w / 2} y={n.y + (n.sub ? n.h / 2 - 5 : n.id === 'pg' ? 24 : n.h / 2)}>
                      {n.label}
                    </text>
                    {n.sub && (
                      <text className="fs-sub" x={n.x + n.w / 2} y={n.y + n.h / 2 + 13}>
                        {n.sub}
                      </text>
                    )}
                  </>
                )}
              </g>
            ))}

            {flow.hops.map((hop, i) => {
              if (i >= step) return null;
              const isCurrent = i === step - 1;
              const p = isCurrent ? prog : 1;
              const g = geo[i];
              return (
                <path
                  key={`${flow.id}-${i}`}
                  className={`fs-trail fs-${hop.kind}${isCurrent ? '' : ' is-done'}`}
                  d={hop.d}
                  strokeDasharray={p >= 1 ? undefined : `${g.total * ease(p)} ${g.total + 20}`}
                  markerEnd={p >= 1 ? marker(hop.kind) : undefined}
                />
              );
            })}

            {packet && (
              <g className={`fs-packet fs-${packet.hop.kind}`} transform={`translate(${packet.x},${packet.y})`}>
                <circle r="8" />
                {(() => {
                  const w = packet.hop.chip.length * 6.8 + 18;
                  const left = packet.x + 12 + w > VIEW_W - 6;
                  const x = left ? -12 - w : 12;
                  return (
                    <>
                      <rect x={x} y={-30} width={w} height={22} rx={11} />
                      <text x={x + w / 2} y={-19}>
                        {packet.hop.chip}
                      </text>
                    </>
                  );
                })()}
              </g>
            )}
          </svg>
        </div>

        <div className="fs-legend" aria-hidden="true">
          <span className="fs-key fs-req">request</span>
          <span className="fs-key fs-res">response</span>
          <span className="fs-key fs-int">inside one program</span>
        </div>

        <div className="git-anim-steps" aria-live="polite">
          <ol>
            <li className="gas-step is-active">
              <div className="gas-title">
                <span className="gas-num">{step}</span>
                <strong>{current ? current.title : flow.tab.replace(/^\d+\.\s*/, '')}</strong>
              </div>
              {current && (
                <div className="gas-cmd gas-out gas-note fs-wire">
                  <code>{current.wire}</code>
                </div>
              )}
              <p className="gas-effect">{current ? current.effect : flow.intro}</p>
            </li>
          </ol>
        </div>

        <div className="git-anim-footer">
          <button type="button" className="git-anim-nav git-anim-prev" aria-label="Previous step" disabled={step === 0} onClick={prev}>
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
            onClick={next}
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
