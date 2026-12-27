---
title: "Week 4: Critical Data Studies"
type: "activity"
draft: 0
---

**Tuesday format:** ~30 min Homework 1 share-out · 15 min lecture · 20 min reading discussion · 30 min applied activity · 5 min synthesis

**Theory:** Data are made, not found. Provenance, classification, measurement choices, missing perspectives, and situated knowledge shape what a dataset can support. Filtering, grouping, and aggregation are part of that making, not neutral steps after it.  
**Readings:** Gitelman & Jackson, *Raw Data Is an Oxymoron*. Optional technical references: Munzner, Ch. 11 (*Interactive Views*) and Ch. 13 (*Reduce: Aggregation and Filtering*) videos. Optional bridge: a short selected excerpt from Data Feminism, Ch. 6.

## Course Questions

- **Purpose:** Why are we collecting and communicating these data?
- **Audience:** Who needs this information, and why?
- **Evidence:** What assumptions and decisions shape the data?
- **Representation:** What is revealed, emphasized or obscured?
- **Impact:** What can this communication accomplish, and what are its limitations?

## Homework 1 Share-Out (~30 min)

Each student shows the weak chart from [Homework 1](/assignments/hw01/) in about two minutes:

1. The chart's audience and message.
2. The most important problem you found.
3. One thing the data behind the chart could not show.

As students present, collect recurring problems on the board in two lists: **design problems** (scales, encodings, color) and **data problems** (missing context, unclear source, hidden aggregation). Close by pointing out that the second list is today's topic.

## Slide Sequence (~15 min)

1. What critical data studies asks
   - What counts as data?
   - Who decided the categories?
   - What is missing, and whose knowledge is absent?
2. "Raw data" as a claim, not a starting point
3. The UNC Flock files as a case. Every one of these facts comes from the [data README](/downloads/data/unc-flock/README.md):
   - The campuses released different audit windows, so campus totals cannot be added together.
   - UNC Charlotte's April file stops at Excel's row limit and contained 452,574 blank rows.
   - UNC Charlotte redacted search IDs, and three other campuses did not provide them.
   - Camera locations are a mix of official records and crowd-sourced OpenStreetMap points.
   - A search names the agency and the time, but not the camera, so searches cannot be linked to cameras.
4. Grouping and aggregation as interpretive decisions
5. Why this comes before Python: cleaning a file does not make its categories neutral

## Reading Discussion Prompts (~20 min)

Use the [Raw Data discussion](/activities/data01) with these questions:

- What does Gitelman mean by questioning the notion of "raw data"?
- Where does interpretation enter the Flock files before anyone draws a chart?
- How can a classification, such as "searching agency" or "partial month," look natural once it is in the table?
- Whose knowledge or experience is missing from a search log?
- Optional: how does the Data Feminism excerpt connect "the numbers" to the people and decisions behind them?

## Tuesday Applied Activity (~30 min)

**What Had to Be Decided Before This Table Existed**

Use the [data README](/downloads/data/unc-flock/README.md) and <a href="/downloads/data/unc-flock/unc-flock-networks.csv" download>`unc-flock-networks.csv`</a>.

1. List **three decisions** that had to be made before the course tables could exist. Examples: converting search times to UTC months, dropping blank rows, keeping or dropping repeated search IDs, using an 80-meter buffer around campus boundaries for map points, or leaving out map points tagged to a store.
2. Take one claim a public audience might make: "UNC-Chapel Hill's cameras are searched far less than other campuses'."
3. Produce **two versions** of the evidence for that claim: total searches by campus, and searches per day of each campus's audit window. Chapel Hill released a 30-day window, while most campuses released about three months. Write the claim each version appears to support, and how much "far less" shrinks.
4. Name one limit that both versions share. For example, the windows also fall in different seasons, and Chapel Hill's covers the start of a semester.

**Deliverables:** the three decisions, two versions of the evidence, the claim each supports, and one shared limitation.

## Synthesis (~5 min)

- Which decision in the Flock tables would be easiest to overlook because it looks like "just the data"?
- Preview Thursday with one number: public trackers count North Carolina data centers as 106, 95, 92, 63, or 40 sites. What would have to be decided to get each number?

## Thursday Lab Tie-In

**Lab 4: Fix It, Then Frame It** — Part 1: rebuild one of Tufte's flawed charts in Tableau and fix each named problem. Part 2: fix a deliberately flawed chart of North Carolina data center sites, then reframe it for an assigned audience, with a short design rationale and a gallery walk. [Homework 2](/assignments/hw02/) is assigned Thursday. The lab handout is [Lab 4: Fix It, Then Frame It](/assignments/lab04/).
