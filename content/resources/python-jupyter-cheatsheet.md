---
title: "Jupyter Notebook (.ipynb) Cheatsheet"
group_order: 6
group: "Python"
order: 2
draft: 0
---

A **Jupyter Notebook** (`.ipynb`) is an interactive document that mixes live Python code, charts, tables, and written explanations in one file.

## Cells: Code vs. Markdown

A notebook is made up of **cells**:

- **Code cells** contain Python code. When you run a code cell, its output (text, tables, or charts) appears directly below it.
- **Markdown cells** contain formatted text (headings, explanations, reflections). Double-click a Markdown cell to edit it, and run it to render the formatted text.

## Edit Mode vs. Command Mode

Jupyter has two modes:

- **Edit Mode** (cursor blinking inside a cell): typing writes code or text into the cell. Press **`Enter`** (or click inside a cell) to enter Edit Mode.
- **Command Mode** (cell border highlighted, no cursor): keys act as shortcuts for adding, deleting, or changing cells. Press **`Esc`** (or click the margin to the left of a cell) to enter Command Mode.

## Running Cells

| Action | Shortcut |
|---|---|
| Run cell and move to the next cell | `Shift + Enter` |
| Run cell and stay on the same cell | `Ctrl + Enter` (Windows) / `Cmd + Enter` (Mac) |
| Run cell and insert a new cell below | `Alt + Enter` (Windows) / `Option + Enter` (Mac) |
| Run all cells from top to bottom | Menu: **Run > Run All Cells** |

## Understanding Execution Order (`[ ]`, `[*]`, `[3]`)

To the left of each code cell is a bracket indicator:

- **`[ ]`** — the cell has not been run yet.
- **`[*]`** — the cell is currently running.
- **`[3]`** — the cell was the 3rd cell executed in this session.

> **Important:** The Python **kernel** remembers variables in the order you *run* cells, not the order they appear on the page. If something behaves strangely, choose **Kernel > Restart Kernel and Run All Cells** to verify your notebook works cleanly from top to bottom.

## Essential Keyboard Shortcuts

### In Command Mode (press `Esc` first)

| Shortcut | Action |
|---|---|
| `A` | Insert a new cell **A**bove |
| `B` | Insert a new cell **B**elow |
| `D`, `D` (press `D` twice) | **D**elete the selected cell |
| `Z` | Undo cell deletion |
| `M` | Convert cell to **M**arkdown |
| `Y` | Convert cell to Code |
| `C` / `X` / `V` | Copy / Cut / Paste selected cell |
| `Up` / `Down` | Move selection between cells |

### In Edit Mode (typing inside a cell)

| Shortcut Windows | Shortcut Mac | Action |
|---|---|---|
| `Tab` | `Tab` | Autocomplete variable or function name |
| `Shift + Tab` | `Shift + Tab` | Show quick documentation for a function |
| `Ctrl + /` | `Cmd + /` | Comment or uncomment selected lines |
| `Ctrl + Z` | `Cmd + Z` | Undo typing |
| `Ctrl + S` | `Cmd + S` | Save the notebook |

## Markdown Basics (for Text Cells)

```markdown
# Main Heading
## Section Heading

**bold text** and *italic text*

- Bullet item 1
- Bullet item 2

Inline `code` looks like this.
```

## Handy Notebook Commands

- **Install a package into the current notebook environment:**
  ```python
  %pip install plotly nbformat
  ```
  After installing a package, restart the kernel (**Kernel > Restart Kernel**).
- **Look up help for a function:**
  ```python
  pd.read_csv?
  ```

## Troubleshooting

- **`NameError: name 'pd' is not defined`:** You haven't run the earlier cell that imports `pandas` (or defines that variable) yet. Run from the top using **Run > Run All Cells**.
- **A cell is stuck on `[*]`:** Click **Kernel > Interrupt Kernel** (the stop square icon) to cancel it. If it stays stuck, choose **Kernel > Restart Kernel**.
- **Before submitting an assignment:** Run **Kernel > Restart Kernel and Run All Cells**, check that every cell completes without errors, and press `Ctrl + S` / `Cmd + S` to save.
