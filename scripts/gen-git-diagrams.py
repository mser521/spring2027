#!/usr/bin/env python3
"""Regenerates the git history diagrams used in content/activities/final-study-guide.md.

Usage:  python3 scripts/gen-git-diagrams.py

Writes src/components/git-diagrams/diagrams.generated.ts (inline SVG + step data) and replaces the
"Visualize it" section of the study guide with placeholders for the React components
FastForwardDiagram, MergeCommitDiagram and RebaseDiagram.

The diagrams are inline SVG driven by CSS keyframes (src/app/globals.css, ".git-anim" block).
All animations are paused and scrubbed with the CSS variable --p (0-100, percent of the timeline);
src/components/git-diagrams/GitHistoryDiagram.tsx moves --p between the per-step resting percentages.
"""
import hashlib
import json
import math
import os
import re
import sys
from html import escape

R = 24                 # commit circle radius
END = R + 3            # arrows stop just short of the circle
FILES = ['file1.py', 'file2.py', 'file3.py', 'file4.py']
P = '′'           # prime character used for rebased commits
CUR = {}               # commit name -> info for the diagram being built
CONFLICTS = {('Merge', 'file3.py'), ('X' + P, 'file3.py')}


# ---------------------------------------------------------------- commit/file model
def compute(commits):
    """commits: (name, parents, changed_files, change_id, note). Returns name -> {files, note, parent}."""
    st, info = {}, {}
    for name, parents, changes, cid, note in commits:
        if not parents:
            state = {f: set() for f in FILES}
        elif len(parents) == 1:
            state = {f: set(s) for f, s in st[parents[0]].items()}
        else:
            state = {f: set().union(*[st[p][f] for p in parents]) for f in FILES}
        for f in changes:
            state[f].add(cid or name)
        st[name] = state

        def blob(s, f):
            return hashlib.sha1((f + ','.join(sorted(s[f]))).encode()).hexdigest()[:7]

        rows = []
        for f in FILES:
            b = blob(state, f)
            if not parents:
                status = 'new'
            elif b != blob(st[parents[0]], f):
                status = 'modified'
            else:
                status = 'same'
            if (name, f) in CONFLICTS:
                status = 'conflict'
            rows.append(f'{f}:{b}:{status}')
        info[name] = dict(files='|'.join(rows), note=note, parent=', '.join(parents))
    return info


FIRST = 'Initial commit: every file is stored as a blob for the first time.'


# ---------------------------------------------------------------- svg building blocks
def node(x, y, label, cls='', new=False, size=24, commit=None):
    d = CUR[commit or label]
    attrs = (f'data-commit="{escape(commit or label)}" data-parent="{escape(d["parent"])}" '
             f'data-files="{escape(d["files"])}" data-note="{escape(d["note"])}"')
    return (f'<g class="ga-fade {cls}"><g class="ga-commit" tabindex="0" role="button" '
            f'aria-label="Commit {escape(commit or label)}: show files" {attrs}>'
            f'<circle class="ga-ring-sel" cx="{x}" cy="{y}" r="{R + 5}"/>'
            f'<circle class="ga-node{" ga-new" if new else ""}" cx="{x}" cy="{y}" r="{R}"/>'
            f'<text class="ga-letter" x="{x}" y="{y}" style="font-size:{size}px">{label}</text></g></g>')


def edge(c, p, cls=''):
    (x1, y1), (x2, y2) = c, p
    d = math.hypot(x2 - x1, y2 - y1)
    ux, uy = (x2 - x1) / d, (y2 - y1) / d
    a = (x1 + ux * (R + 1), y1 + uy * (R + 1))
    b = (x2 - ux * END, y2 - uy * END)
    return (f'<line class="ga-edge {cls}" x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" '
            f'marker-end="url(#ARROW)"/>')


def head_tag_left(cls=''):
    """'HEAD ->' tag sitting just left of a branch label (used for main)."""
    return (f'<g class="{cls}"><rect class="ga-head-rect" x="-102" y="46" width="68" height="24" rx="12"/>'
            f'<text class="ga-head-text" x="-68" y="58">HEAD →</text></g>')


def ptr_below(x, y, text, slide, head=None):
    """Branch label under a commit with a short arrow up to it; the whole group slides as one."""
    tag = head_tag_left(head) if head is not None else ''
    return (f'<g transform="translate({x},{y})"><g class="{slide}">'
            f'<line class="ga-edge" x1="0" y1="46" x2="0" y2="{END}" marker-end="url(#ARROW)"/>'
            f'<rect class="ga-ptr" x="-30" y="46" width="60" height="24" rx="12"/>'
            f'<text class="ga-ptr-text" x="0" y="58">{text}</text>{tag}</g></g>')


def ptr_right(x, y, text, slide, head=None, w=118):
    """Branch label to the right of a commit with a short arrow; optional 'HEAD' tag above it."""
    tag = ''
    if head is not None:
        tag = (f'<g class="{head}"><rect class="ga-head-rect" x="64" y="-42" width="68" height="22" rx="11"/>'
               f'<text class="ga-head-text" x="98" y="-31">HEAD ↓</text></g>')
    return (f'<g transform="translate({x},{y})"><g class="{slide}">'
            f'<line class="ga-edge" x1="64" y1="0" x2="{END}" y2="0" marker-end="url(#ARROW)"/>'
            f'<rect class="ga-ptr ga-ptr-branch" x="64" y="-12" width="{w}" height="24" rx="12"/>'
            f'<text class="ga-ptr-text" x="{64 + w // 2}" y="0">{text}</text>{tag}</g></g>')


def box(x, y, w, h):
    return f'<rect class="ga-box" x="{x}" y="{y}" width="{w}" height="{h}" rx="8"/>'


def ring(x, y, cls):
    return f'<circle class="ga-hl {cls}" cx="{x}" cy="{y}" r="{R + 6}"/>'


ANIM = re.compile(r'\bga-(?:from\d|only\d|slide\w+|land\d|fly\d|dimlate|headin|headfeat)\b')


def svg(uid, w, h, label, body, dur, first_pct):
    body = body.replace('ARROW', f'ga-arrow-{uid}')
    body = re.sub(r'class="([^"]*)"',
                  lambda m: f'class="{m.group(1)} gx"' if ANIM.search(m.group(1)) else m.group(0), body)
    return (f'<svg class="git-anim" style="--ga-dur:{dur}s;--ga-secs:{dur};--p:{first_pct}" viewBox="0 0 {w} {h}" '
            f'role="img" aria-label="{escape(label)}" xmlns="http://www.w3.org/2000/svg">'
            f'<defs><marker id="ga-arrow-{uid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" '
            f'orient="auto-start-reverse"><path class="ga-arrowhead" d="M0,0 L10,5 L0,10 z"/></marker></defs>'
            f'<g>{body}</g></svg>')


# ---------------------------------------------------------------- the three diagrams
def ff():
    global CUR
    y, W, H = 110, 760, 200
    CUR = compute([('A', [], FILES, None, FIRST), ('B', ['A'], ['file1.py'], None, ''),
                   ('C', ['B'], ['file2.py'], None, ''), ('Z', ['C'], ['file1.py'], None, ''),
                   ('Y', ['Z'], ['file2.py'], None, ''), ('X', ['Y'], ['file3.py', 'file4.py'], None, '')])
    xs = dict(A=45, B=135, C=225, Z=335, Y=425, X=515)
    b = box(295, y - 45, 270, 90)
    for n in 'ABCZYX':
        b += node(xs[n], y, n)
    for c, p in ['BA', 'CB', 'ZC', 'YZ', 'XY']:
        b += edge((xs[c], y), (xs[p], y))
    b += ring(xs['C'], y, 'ga-hl-base ga-only2') + ring(xs['X'], y, 'ga-only2')
    b += ptr_right(xs['X'], y, 'feature-branch', 'ga-static')
    b += ptr_below(xs['C'], y, 'main', 'ga-slide3" style="--dx:290px', head='ga-headin')
    return svg('ff', W, H, 'Animation of a fast-forward: the main label slides from commit C to commit X', b, 16, 2)


def merge():
    global CUR
    W, H, ym, yb = 760, 275, 190, 70
    CUR = compute([('A', [], FILES, None, FIRST), ('B', ['A'], ['file1.py'], None, ''),
                   ('C', ['B'], ['file2.py'], None, ''), ('D', ['C'], ['file3.py'], None, ''),
                   ('Z', ['C'], ['file1.py'], None, ''), ('Y', ['Z'], ['file2.py'], None, ''),
                   ('X', ['Y'], ['file3.py', 'file4.py'], None, ''),
                   ('Merge', ['D', 'X'], ['file3.py'], 'Merge',
                    'A merge commit has two parents (D and X). A clean merge adds no changes of its own, but here D '
                    'and X both changed file3.py, so git reported a conflict. The merge commit records your '
                    'resolution: a new file3.py blob.')])
    m = dict(A=45, B=135, C=225, D=315)
    br = dict(Z=340, Y=430, X=520)
    b = box(300, yb - 45, 270, 90)
    for n in 'ABCD':
        b += node(m[n], ym, n)
    for n in 'ZYX':
        b += node(br[n], yb, n)
    b += edge((m['B'], ym), (m['A'], ym)) + edge((m['C'], ym), (m['B'], ym)) + edge((m['D'], ym), (m['C'], ym))
    b += edge((br['Z'], yb), (m['C'], ym)) + edge((br['Y'], yb), (br['Z'], yb)) + edge((br['X'], yb), (br['Y'], yb))
    b += ring(m['D'], ym, 'ga-hl-base ga-only2') + ring(br['X'], yb, 'ga-only2')
    mx = 560
    b += '<g class="ga-from3">' + edge((mx, ym), (m['D'], ym)) + edge((mx, ym), (br['X'], yb)) + '</g>'
    b += node(mx, ym, 'Merge', 'ga-from3', new=True, size=12)
    b += ('<g class="ga-from3"><rect class="ga-conflict" x="592" y="178" width="152" height="24" rx="12"/>'
          '<text class="ga-conflict-text" x="668" y="190">⚠ conflict in file3.py</text></g>')
    b += ptr_right(br['X'], yb, 'feature-branch', 'ga-static')
    b += ptr_below(m['D'], ym, 'main', 'ga-slide4" style="--dx:245px', head='ga-headin')
    return svg('merge', W, H, 'Animation of a merge commit joining main and a feature branch', b, 16, 2)


def rebase():
    global CUR
    W, H, ym, yb = 800, 310, 225, 70
    CUR = compute([('A', [], FILES, None, FIRST), ('B', ['A'], ['file1.py'], None, ''),
                   ('C', ['B'], ['file2.py'], None, ''), ('D', ['C'], ['file3.py'], None, ''),
                   ('Z', ['C'], ['file1.py'], None, 'Original commit (now abandoned by the rebase).'),
                   ('Y', ['Z'], ['file2.py'], None, 'Original commit (now abandoned by the rebase).'),
                   ('X', ['Y'], ['file3.py', 'file4.py'], None, 'Original commit (now abandoned by the rebase).'),
                   ('Z' + P, ['D'], ['file1.py'], 'Z',
                    'A copy of Z replayed on top of D: the same change to file1.py, but a new parent, so a new '
                    'commit ID.'),
                   ('Y' + P, ['Z' + P], ['file2.py'], 'Y',
                    'A copy of Y replayed on top of Z' + P + ': same change, new commit ID.'),
                   ('X' + P, ['Y' + P], ['file3.py', 'file4.py'], 'X',
                    'A copy of X replayed on top of Y' + P + '. D also changed file3.py, so the replay hit a conflict. You '
                    'resolve it, run git rebase --continue, and your resolution is recorded in this new commit.')])
    m = dict(A=45, B=135, C=225, D=315)
    old = dict(Z=340, Y=430, X=520)
    nw = dict(Z=405, Y=495, X=585)
    g = box(300, yb - 45, 270, 90)
    for n in 'ZYX':
        g += node(old[n], yb, n)
    g += edge((old['Z'], yb), (m['C'], ym)) + edge((old['Y'], yb), (old['Z'], yb)) + edge((old['X'], yb), (old['Y'], yb))
    b = f'<g class="ga-dimlate">{g}</g>'
    for n in 'ABCD':
        b += node(m[n], ym, n)
    b += edge((m['B'], ym), (m['A'], ym)) + edge((m['C'], ym), (m['B'], ym)) + edge((m['D'], ym), (m['C'], ym))
    prev = (m['D'], ym)
    for i, n in enumerate('ZYX'):
        k = i + 2
        ox, oy, nx = old[n], yb, nw[n]
        # orange ring = commit being copied, blue ring = commit it is copied onto
        b += ring(ox, oy, f'ga-only{k}') + ring(prev[0], prev[1], f'ga-hl-base ga-only{k}')
        b += edge((ox, oy), (nx, ym), f'ga-trail ga-only{k}')
        b += (f'<g transform="translate({ox},{oy})"><g class="ga-fly{k}" style="--dx:{nx - ox}px;--dy:{ym - oy}px">'
              f'<circle class="ga-node ga-ghost{" ga-ghost-conflict" if n == "X" else ""}" cx="0" cy="0" r="{R}"/>'
              f'<text class="ga-letter" x="0" y="0" style="font-size:24px">{n}</text></g></g>')
        if n == 'X':
            b += ('<g class="ga-only4"><rect class="ga-conflict" x="570" y="150" width="190" height="24" rx="12"/>'
                  '<text class="ga-conflict-text" x="665" y="162">⚠ conflict in file3.py: resolve it</text></g>')
        cls = f'ga-land{k}'
        b += f'<g class="{cls}">' + edge((nx, ym), prev) + '</g>'
        b += node(nx, ym, n + P, cls, new=True)
        if n == 'X':
            b += (f'<g class="ga-land4"><circle class="ga-conflict" cx="{nx + 19}" cy="{ym - 19}" r="9"/>'
                  f'<text class="ga-conflict-text" x="{nx + 19}" y="{ym - 19}">!</text></g>')
        prev = (nx, ym)
    b += ptr_right(old['X'], yb, 'feature-branch', 'ga-slidelate" style="--dx:65px;--dy:155px', head='ga-headfeat')
    b += ptr_below(m['D'], ym, 'main', 'ga-slide5" style="--dx:270px', head='ga-from5')
    return svg('rebase', W, H, 'Animation of a rebase: each of three commits is copied on top of D, then main fast-forwards',
               b, 22, 2)


# ---------------------------------------------------------------- figure markup
CHEV_L = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>'
CHEV_R = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.59 16.59 10 18l6-6-6-6-1.41 1.41L13.17 12z"/></svg>'


def steps_html(steps):
    """steps: (title, new_commands, head_branch_or_None, effect). Earlier commands are repeated, dimmed, as terminal history."""
    lis = ''
    history = []
    for i, (title, cmds, branch, effect) in enumerate(steps):
        def line(c, extra=''):
            # "# ..." lines are comments and "out: ..." lines are git's output: both gray, typed live, not commands
            if c.startswith('note:'):  # one gray block of git output + comments, shown at once (not typed)
                return f'<div class="gas-cmd gas-out gas-note{extra}"><code>{escape(c[5:]).replace(chr(10), "&#10;")}</code></div>'
            return f'<div class="gas-cmd{extra}"><code>{escape(c)}</code></div>'
        old = ''.join(line(c, ' gas-old') for c in history)
        new = ''.join(line(c) for c in cmds)
        if branch is None:
            head_line = '<div class="gas-branch">Working branch: none yet (<code>HEAD</code> is not set)</div>'
        else:
            head_line = (f'<div class="gas-branch">Working branch (<code>HEAD</code>): '
                         f'<span class="gas-pill">{escape(branch)}</span></div>')
        lis += (f'<li class="gas-step"><div class="gas-title"><span class="gas-num">{i}</span>'
                f'<strong>{escape(title)}</strong></div>{old}{new}{head_line}'
                f'<p class="gas-effect">{escape(effect)}</p></li>')
        history += cmds
    return f'<div class="git-anim-steps" aria-live="polite"><ol>{lis}</ol></div>'


FF_STEPS = [
    ('Starting point', [], None,
     'main points at C. feature-branch has 3 commits (Z, Y, X) that main does not have. HEAD has not been set yet, '
     'so git does not know which branch you are working on.'),
    ('Check out main', ['git checkout main'], 'main',
     'HEAD now points at main (see the HEAD tag). Git also copies the file versions saved in main’s latest commit, C, '
     'out of .git and into your working directory, so file1.py to file4.py on disk now match C. The next commands '
     'will change main.'),
    ('Can git fast-forward?', ['git merge feature-branch'], 'main',
     'Git checks whether main’s commit (C, blue ring) is an ancestor of feature-branch’s tip (X, orange ring). '
     'It is, so a fast-forward is possible.'),
    ('Fast-forward', [], 'main',
     'Because of that merge, git just moves the main pointer to X. Output: “Fast-forward”. No new commits, no new '
     'IDs; history stays a straight line.'),
]
MERGE_STEPS = [
    ('Starting point', [], None,
     'main has moved ahead to D while you were working on Z, Y, X. HEAD has not been set yet.'),
    ('Check out main', ['git checkout main'], 'main',
     'HEAD now points at main (see the HEAD tag). Git also copies the file versions saved in main’s latest commit, D, '
     'out of .git and into your working directory, so file1.py to file4.py on disk now match D. The next commands '
     'will change main.'),
    ('Can git fast-forward?', ['git merge feature-branch'], 'main',
     'Not a fast-forward: D (blue ring) is not an ancestor of X (orange ring), so the histories have diverged and '
     'git cannot just move the main pointer. Instead it does a three-way merge using the common ancestor, C.'),
    ('Conflict: resolve it, add, commit',
     ['note:Auto-merging file3.py\n'
      'CONFLICT (content): Merge conflict in file3.py\n'
      'Automatic merge failed; fix conflicts and then commit the result.\n'
      '\n'
      '# 1. Open file3.py, fix the conflict markers (<<<<<<<, =======, >>>>>>>), and save it.\n'
      '# 2. Mark each file you resolved with git add (repeat for every conflicted file).\n'
      '# 3. When you’re done resolving your commits, stage any edited files, and then commit.',
      'git add file3.py',
      'git commit'], 'main',
     'D and X both changed file3.py, so git stopped the merge with a conflict. After you resolve the file and '
     'git add it, git commit creates the merge commit, which has two parents (D and X).'),
    ('main moves to the merge commit', [], 'main',
     'main now points at the merge commit. Z, Y, X and D keep their original IDs, and the merge commit records your '
     'resolution of file3.py.'),
]
REBASE_STEPS = [
    ('Starting point', [], None,
     'main has moved ahead to D. Your branch still starts from C, so it can’t fast-forward yet. HEAD has not been '
     'set yet.'),
    ('Check out your feature branch', ['git checkout feature-branch'], 'feature-branch',
     'HEAD now points at feature-branch (see the HEAD tag). Git also copies the file versions saved in its latest '
     'commit, X, out of .git and into your working directory, so file1.py to file4.py on disk now match X. A rebase '
     'rewrites the branch you are on.'),
    ('Replay Z onto D', ['git rebase main'], 'feature-branch',
     'Git finds your commits that main lacks (Z, Y, X) and replays them one at a time on top of main. Copying Z '
     'onto D makes a brand-new commit, Z′, with a new ID.'),
    ('Replay Y', [], 'feature-branch',
     'The rebase carries on: Y is copied onto Z′ as Y′ (same change, new ID, no conflict).'),
    ('Replay X (conflict!)',
     ['note:Auto-merging file3.py\n'
      'CONFLICT (content): Merge conflict in file3.py\n'
      'error: could not apply X... (rebase paused)\n'
      '\n'
      '# 1. Open file3.py, fix the conflict markers (<<<<<<<, =======, >>>>>>>), and save it.\n'
      '# 2. Mark each file you fixed as resolved with git add (repeat for every conflicted file).\n'
      '# 3. Run git rebase --continue to carry on with the remaining commits.',
      'git add file3.py',
      'git rebase --continue'], 'feature-branch',
     'X changes file3.py, which D also changed, so the replay stopped with a conflict. After you resolve and '
     'git add the file, git rebase --continue records the resolution in X′.'),
    ('Rebase finished; originals abandoned', [], 'feature-branch',
     'feature-branch now points at X′. The original Z, Y, X are left behind (history was rewritten), so only '
     'rebase branches that nobody else is using.'),
    ('Fast-forward main', ['git checkout main', 'git merge feature-branch'], 'main',
     'Now main is an ancestor of X′, so the merge is a fast-forward: main moves to X′. '
     'Straight line, no merge commit.'),
]

INTRO = '### Visualizing fast-forward, merge commit, and rebase\n\n'


def step_data(steps):
    out = []
    for title, cmds, branch, effect in steps:
        out.append(dict(title=title, branch=branch, effect=effect,
                        commands=[dict(kind='note', text=c[5:]) if c.startswith('note:') else dict(kind='cmd', text=c)
                                  for c in cmds]))
    return out


def diagram(id_, title, note, legend, svg_html, states, steps):
    return dict(id=id_, title=title, note=note, legend=legend, states=states, svg=svg_html, steps=step_data(steps))


def build_ts():
    ring_legend = 'Ring colors: blue = the commit main points at, orange = the tip of the branch.'
    diagrams = [
        ('FAST_FORWARD', diagram('ff', 'Fast-forward', 'Only possible when main has no commits your branch lacks.',
                                 ring_legend, ff(), [2, 17, 37, 57], FF_STEPS)),
        ('MERGE_COMMIT', diagram('merge', 'Merge commit', 'Keeps both histories and adds a commit with two parents.',
                                 ring_legend, merge(), [2, 17, 37, 57, 75], MERGE_STEPS)),
        ('REBASE', diagram('rebase', 'Rebase', 'Replays your commits on the new base, creating new commit IDs.',
                           'Orange ring: the commit being copied. Blue ring: the commit it is copied onto.',
                           rebase(), [2, 17, 37, 57, 73, 83, 97], REBASE_STEPS)),
    ]
    out = ('// GENERATED by scripts/gen-git-diagrams.py. Do not edit by hand.\n'
           "import type { GitDiagramData } from './types';\n\n")
    for name, d in diagrams:
        out += f'export const {name}: GitDiagramData = {json.dumps(d, ensure_ascii=False, indent=2)};\n\n'
    return out.rstrip('\n') + '\n'


def build():
    out = INTRO
    for name in ('FastForwardDiagram', 'MergeCommitDiagram', 'RebaseDiagram'):
        out += f'<div data-react-component="{name}"></div>\n\n'
    return out.rstrip('\n')


def main():
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    ts_path = os.path.join(root, 'src', 'components', 'git-diagrams', 'diagrams.generated.ts')
    open(ts_path, 'w', encoding='utf-8').write(build_ts())
    print('wrote', ts_path)
    path = os.path.join(root, 'content', 'activities', 'final-study-guide.md')
    s = open(path, encoding='utf-8').read()
    a = s.index('### Visualizing fast-forward')
    b = s.index('### What to practice', a)
    open(path, 'w', encoding='utf-8').write(s[:a] + build() + '\n\n' + s[b:])
    print('updated', path)


if __name__ == '__main__':
    sys.exit(main())
