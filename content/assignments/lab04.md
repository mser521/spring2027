---
title: "Fix It, Then Frame It"
num: "4"
date: "2027-02-04"
assigned_date: "2027-02-04"
type: "lab"
due_date: "2027-02-10"
draft: 0
---

This lab has two parts. In Part 1, you correct a chart against a list of known problems, so there is a right answer. In Part 2, you start from a flawed chart, fix it, and then discover that a correct chart still requires choices. Different audiences need different charts, and more than one of them can be honest.

{% no-number %}
## Materials
The instructor will post these before class:

* Five small CSV files, one for each Tufte chart below, with values transcribed from the original graphics. Values read off an image rather than from a source table are marked `estimated`: <a href="/downloads/labs/lab04/tufte-1-facebook-likes.csv" download>option 1</a>, <a href="/downloads/labs/lab04/tufte-2-opec-yearly-quarterly.csv" download>option 2</a>, <a href="/downloads/labs/lab04/tufte-3-oil-barrels.csv" download>option 3</a>, <a href="/downloads/labs/lab04/tufte-4-fuel-economy.csv" download>option 4</a>, <a href="/downloads/labs/lab04/tufte-5-mining-company.csv" download>option 5</a>.
* The [problem checklist](/downloads/labs/lab04/tufte-problem-checklist.pdf) for Part 1.
* A Tableau workbook with a deliberately flawed chart of North Carolina data center sites ([image of the flawed chart](/downloads/labs/lab04/flawed-data-center-chart.png)).
* The NC data center site table used by that chart: <a href="/downloads/data/nc-data-centers/nc-data-center-sites.csv" download>`nc-data-center-sites.csv`</a>, with county figures in <a href="/downloads/data/nc-data-centers/nc-county-context.csv" download>`nc-county-context.csv`</a>. Read the [README](/downloads/data/nc-data-centers/README.md) before you chart a column.
* [Audience cards](/downloads/labs/lab04/audience-cards.pdf), handed out in class, and the [rationale template](/downloads/labs/lab04/rationale-template.pdf).

{% no-number %}
## Part 1. Fix a Tufte Chart (about 35 minutes)

You saw these five charts in the Week 3 lecture. Each one has at least one well-known problem.

| Option | Chart |
| --- | --- |
| 1 | Facebook likes for UK party leaders, with a broken bar |
| 2 | OPEC oil prices, mixing yearly and quarterly intervals |
| 3 | "In the Barrel": oil prices drawn as 3D barrels |
| 4 | Fuel economy standards, 1978-1985 (Tufte's lie factor example) |
| 5 | A mining company's revenues and income drawn with photographs |

<img class="w-full max-w-[600px]" src="/images/activities/chart-redesign/option4.png" alt="Fuel economy standards chart, option 4" />

The other four images are on the [Chart Redesign Activity](/activities/vis02) page.

## Rebuild and Correct
Pick one chart. Load its CSV into Tableau and rebuild the chart so that it fixes every problem on the checklist below that applies to it.

| Problem | What it looks like | How to check your fix |
| --- | --- | --- |
| **Lie factor** | The size of the effect in the graphic does not match the size of the effect in the data. | Tufte's lie factor is (size of effect in graphic) / (size of effect in data). Yours should be close to 1. |
| **Truncated or broken scale** | A bar's baseline is not zero, or the axis is cut. | Bars start at zero. If you use a non-zero axis, the mark is a point or line, not a bar, and the axis is labeled. |
| **Inconsistent intervals** | Time steps change size partway along the axis. | Equal time spans take equal space, or the change is clearly marked. |
| **Area or 3D encoding** | Values are shown by area, volume, or depth, so readers misjudge them. | Values are shown by position or length on a common scale. |
| **Chartjunk** | Decoration that carries no data, such as pictures, heavy gridlines, or textures. | Every ink element is data, a label, or a needed reference. |

**Deliverable for Part 1:** one corrected Tableau sheet, plus one sentence for each problem you fixed: "The original [problem]; my version [fix]."

{% no-number %}
## Part 2. Frame the Data Center Data (about 45 minutes)

Open the flawed data center workbook. The chart has built-in mistakes, including:

* Megawatt figures that measure different things (utility service capacity, IT load, and backup generators) on one axis as if they were comparable.
* Operating, under-construction, announced, and even withdrawn sites added into one total.
* Alphabetical sorting, rainbow color, and a "4.4 GW" headline with no comparison.

## Fix the Chart
Make a corrected version on a new sheet. Fix every mistake you can find, not only the three above. Keep a short list of what you changed.

## Frame It for Your Audience
Draw an audience card. Each card names one reader:

* A **county commissioner** voting on a tax incentive for a new data center.
* A **Duke Energy residential customer** worried about electricity rates.
* A **neighbor** of a proposed data center site.
* A **state economic developer** recruiting new investment.

Make a second version of the corrected chart for your reader. Change at least one of these:

* **Title:** a full-sentence headline that states the message for this reader.
* **Comparison:** what the sites are compared against, such as each other, county size, or households.
* **Filter:** which sites are included, such as operating only versus everything announced.
* **Unit:** for example, megawatts versus an estimate of equivalent households. If you convert units, state your assumption on the chart.

Both versions must stay honest. Reframing changes emphasis, not the data.

## Write Your Rationale
Write about five sentences under your framed chart:

1. **Audience:** who this is for and what they are deciding.
2. **Message:** the one thing you want them to take away.
3. **Emphasized:** what you made easy to see, and how.
4. **Left out:** what you removed or downplayed, and why that is defensible.
5. **Cannot show:** what this chart still cannot show, such as water use, which most sites do not disclose.

## Gallery Walk (about 15 minutes)
Post your framed chart, grouped by audience card. Walk the room. For each audience group, note one way the charts differ and one thing they all share. Then compare groups: which differences come from the audience rather than the data?

{% no-number %}
## What to Turn In
Publish your workbook to Tableau Public and submit the link in Canvas. It should include the corrected Tufte sheet with your problem sentences, the fixed data center chart with your list of changes, and the framed version with your rationale.

{% no-number %}
## Evaluation Criteria
- The Tufte rebuild fixes every checklist problem that applies to its chart, with one sentence per fix.
- The fixed data center chart separates or labels megawatt types and site status, uses meaningful sorting and color, and has an accurate headline.
- The framed version changes at least one of title, comparison, filter, or unit for the assigned audience, and stays honest.
- The rationale covers audience, message, what is emphasized, what is left out, and what the chart cannot show.
