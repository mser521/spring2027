---
title: "Week 2: From Data to Visual Representation"
type: "activity"
draft: 0
---

**Tuesday format:** ~30 min lecture · 20 min reading discussion · 40 min applied activity · 10 min debrief

**Theory:** Munzner's What–Why–How framework. Analytical tasks are distinct from broader communication goals. Audience, stakeholders, and decision context shape which encodings are useful.  
**Readings:** Munzner, Ch. 2 (*What: Data Abstraction*) and Ch. 3 (*Why: Task Abstraction*) videos; Wilke, Ch. 1 (*Introduction*) and Ch. 2 (*Visualizing Data: Mapping Data onto Aesthetics*).

## Course Questions

- **Purpose:** Why are we collecting and communicating these data?
- **Audience:** Who needs this information, and why?
- **Evidence:** What assumptions and decisions shape the data?
- **Representation:** What is revealed, emphasized or obscured?
- **Impact:** What can this communication accomplish, and what are its limitations?

## Slide Sequence (~30 min)

1. Munzner's visualization design framework
   - **What?** Data and attributes
   - **Why?** Questions and tasks
   - **How?** Encodings and interactions
2. What constitutes a dataset? Items, attributes, and keys
3. Attribute types: categorical, ordered, and quantitative
4. Analytical tasks as action–target pairs
   - **Actions:** lookup, locate, browse, explore, identify, compare, summarize
   - **Targets:** extremes, trend, outlier, distribution
5. Analytical tasks versus communication goals
   - An analytical task might be to compare agencies or find extremes.
   - A communication goal might be to help a stakeholder decide, discuss, or understand a limit of the evidence.
6. Audiences, stakeholders, and decision-making contexts
7. Connecting audience questions to visual representations

## Reading Discussion Prompts (~20 min)

- Why is knowing the data type insufficient for choosing a chart?
- How is an analytical task different from a communication goal?
- How might two stakeholders ask different questions about the same dataset?
- Is there necessarily a best visualization, or only a visualization that fits a task, an audience, and a decision?

## Tuesday Applied Activity (~40 min)

**What Is This Table, and What Could It Answer?**

Work in pairs, on paper. Each pair gets a handout with this excerpt from <a href="/downloads/data/unc-flock/unc-flock-queries-by-agency-month.csv" download>`unc-flock-queries-by-agency-month.csv`</a>. The full file has 63,878 rows covering 8 UNC campus camera networks.

| unc_network | campus | searching_agency | year_month | searches | month_is_partial |
| --- | --- | --- | --- | ---: | --- |
| UNCA | UNC Asheville | Houston TX PD | 2026-03 | 10666 | no |
| UNCA | UNC Asheville | Buncombe County NC SO | 2026-03 | 1134 | no |
| UNCA | UNC Asheville | Asheville NC PD | 2026-03 | 679 | no |
| UNCA | UNC Asheville | UNC Asheville NC PD | 2026-03 | 156 | no |
| UNCA | UNC Asheville | Houston TX PD | 2026-04 | 10872 | no |
| UNCA | UNC Asheville | Buncombe County NC SO | 2026-04 | 895 | no |
| UNCA | UNC Asheville | Asheville NC PD | 2026-04 | 841 | no |
| UNCA | UNC Asheville | UNC Asheville NC PD | 2026-04 | 31 | no |
| UNCA | UNC Asheville | Houston TX PD | 2026-05 | 11549 | no |
| UNCA | UNC Asheville | Asheville NC PD | 2026-05 | 1012 | no |
| UNCA | UNC Asheville | Buncombe County NC SO | 2026-05 | 719 | no |
| UNCA | UNC Asheville | UNC Asheville NC PD | 2026-05 | 19 | no |

**Part 1. What is the data? (~15 min)**

1. In one sentence, what does one row stand for?
2. For each column, label the attribute type: categorical, ordered, or quantitative.
3. Which columns together identify a row (the keys), and which column is the measured value?
4. Name two things this table cannot tell you.

**Part 2. What could someone want to know? (~15 min)**

5. Write three questions a real person might ask of this table. Name who would ask each one: a student journalist, the campus police chief, a trustee, or a parent.
6. Tag each question with an action and a target from Munzner's vocabulary. Example: "Which agencies searched UNCA most?" is *compare*, with *extremes* as the target.
7. For each question, list the columns you need. Do you have to add rows together first, for example summing the three months?

**Part 3. Toward How (~5 min)**

8. For one of your questions, name a mark and a channel that would answer it. Examples: a ranking with sorted bar length, or change over time with line position. Keep it to one sentence. Thursday's lab turns these into sketches.

**Deliverables:** answers to the eight prompts, on the handout.

**Instructor notes on Part 1:**

- One row is one agency's searches of one campus network in one month. It is not one search, and it is not one camera.
- `year_month` can be read as ordered or as time. `campus` and `unc_network` repeat the same information. `month_is_partial` is a yes/no flag.
- The keys are `unc_network`, `searching_agency`, and `year_month`. The value is `searches`.
- Things the table cannot tell you include which camera was searched, why the search was run, agencies with zero searches (those rows are absent), and, without the flag, whether a month is complete.

## Debrief (~10 min)

- The same 12 rows support two opposite headlines: "UNCA's cameras are searched by police nationwide" and "UNCA's own police barely use them." Which question leads to which headline, and who chose the question?
- Is there a question that would be **invalid** to ask of the full file? (Adding campus totals together is one: each campus released a different time window.)
- Did anyone choose a chart before naming the audience and question?

## Thursday Lab Tie-In

**Lab 2: Drawing Data by Hand** — Paper and markers only. Choose a printed extract of the UNC Flock search data or the NC data center data, and sketch three different charts for two audiences. Annotate what each sketch emphasizes and hides. Bring the sketches to the Week 3 lecture. The lab handout is [Lab 2: Drawing Data by Hand](/assignments/lab02/).
