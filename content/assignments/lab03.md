---
title: "Introduction to Tableau"
num: "3"
date: "2027-01-28"
assigned_date: "2027-01-28"
type: "lab"
due_date: "2027-02-03"
draft: 0
---

This lab has two halves. In the first half, you learn the core Tableau moves with the Superstore sample data, which comes with Tableau and has beginner tutorials built around it. In the second half, you repeat the same moves on real data: the UNC Flock search table you abstracted in Week 2 and sketched in Lab 2. At the end, compare the tool with paper.

{% no-number %}
## Reference Materials
* The first half follows this video: <a href="https://www.youtube.com/watch?v=Br7oyg9-jbM" target="_blank">Tutorial: Tableau Public for ULTRA Beginners</a>. If you get stuck, go back to the video.
* <a href="https://public.tableau.com/app/learn/sample-data" target="_blank">Tableau Public sample datasets</a>. Use **Superstore Sales**.
* [Tableau Public Cheat Sheet](/resources/data-tableau).
* The UNC Flock data folder and its [README](/downloads/data/unc-flock/README.md).

{% no-number %}
## Before You Begin
Register for a Tableau Public account and install the desktop software. The cheat sheet has the setup steps. Make a `lab03` folder for today's files.

{% no-number %}
## Part 1. Superstore (about 45 minutes)

The charts do not have to look exactly like the screenshots.

## Load Your Data
Download **Superstore Sales** from the <a href="https://public.tableau.com/app/learn/sample-data" target="_blank">Tableau Public sample data page</a>. The file is named `sample_-_superstore.xls`. Save it in your `lab03` folder, then load it into Tableau.

<img class="screenshot" src="/images/assignments/lab01/upload-data.png" />

Drag the **Orders** sheet into the main panel:

<img class="screenshot" src="/images/assignments/lab01/orders-sheet.png" />

Then click the **Sheet 1** tab at the bottom.

## Make a Bar Chart: Sales by Region
The fields on the left are divided into dimensions and measures. Tableau places dimensions on top and measures below.

**Dimensions** are categories, such as Region, Product, or Order Date. They group the rows.

**Measures** are numeric fields, such as Sales, Profit, or Quantity. Tableau adds or averages them.

<img class="screenshot" src="/images/assignments/lab01/variables.png" />

Double-click **Sales** and **Region**. Tableau should create a bar chart:

<img class="screenshot" src="/images/assignments/lab01/bar1.png" />

Sort the bars from largest to smallest with the sort button in the toolbar. Then open **Show Me** in the upper right, try another chart type, and return to the bar chart.

## Make a Line Chart of Monthly Sales by Region in 2015
On a new sheet, make a line chart of monthly sales, with one line or panel for each region. Filter the sheet to 2015.

<img class="screenshot !max-w-4xl" src="/images/assignments/lab01/challenge1.png" />

## Make a Map of Total Profit by State in 2015
On a new sheet, make a map of profit by state for 2015. Look at the color legend. Tableau chose a diverging palette because profit can be negative. Would a sequential palette tell a different story?

<img class="screenshot !max-w-4xl" src="/images/assignments/lab01/challenge2.png" />

{% no-number %}
## Optional: Treemap, Dual Axis, and Dashboard
If you finish early, try the remaining tutorial charts: a treemap of returns by region and state (relate the Returns sheet to Orders), a dual-axis chart of profit and sales by week (video **10:40** to **12:33**), and a dashboard with a working filter.

<img class="screenshot !max-w-4xl" src="/images/assignments/lab01/dashboard.png" />

{% no-number %}
## Part 2. You Try with Flock (about 45 minutes)

Download these two files into your `lab03` folder:

* <a href="/downloads/data/unc-flock/unc-flock-queries-by-agency-month.csv" download>`unc-flock-queries-by-agency-month.csv`</a>: searches by agency, campus network, and month.
* <a href="/downloads/data/unc-flock/unc-flock-networks.csv" download>`unc-flock-networks.csv`</a>: one row per campus network, with its audit window and total searches.

Before you chart anything, remember three things from Week 2:

1. One row of the monthly table is one agency's searches of one campus network in one month. It is not one search, and it is not one camera.
2. Each campus released a different time window. **Do not add campus totals together** into one statewide number.
3. Some months are partial. The `month_is_partial` column says which.

## Flock: Who Searched One Campus Most?
Load `unc-flock-queries-by-agency-month.csv`. Filter `unc_network` to one campus. Make a horizontal bar chart of total `searches` by `searching_agency`, sorted from largest to smallest. Keep only the top 15 agencies: drag `searching_agency` to Filters, open the **Top** tab, and choose the top 15 by sum of searches.

Give the sheet a title that states what the chart shows, not just the field names.

## Flock: How Did Searches Change by Month?
On a new sheet, make a line chart of total `searches` by `year_month` for the same campus. `year_month` is written as text like `2026-03`. That format sorts correctly, so it is fine to leave it as text.

Drag `month_is_partial` to **Color** or **Shape** so a reader can see which points are incomplete months. If your campus has a partial month, add an annotation that explains it: right-click the point and choose **Annotate**.

## Flock: Rebuild One of Your Sketches
Pick one chart idea from your Week 2 question list or your Lab 2 sketches. Rebuild it in Tableau with the Flock files. If you sketched the data center extract in Lab 2, choose a Flock idea from Week 2 instead.

It is fine if Tableau cannot do exactly what you drew. Get as close as you can, and note what you had to give up.

{% no-number %}
## Challenge: Compare Campuses Fairly
Load `unc-flock-networks.csv`. A bar chart of `search_count` by campus is misleading, because the audit windows have different lengths. Create a calculated field for searches per day:

```
[search_count] / (DATEDIFF('day', [window_start], [window_end]) + 1)
```

Make one chart of total searches and one of searches per day. Does the ranking of campuses change? How does the gap between UNC-Chapel Hill, which released only 30 days, and the other campuses change?

## Reflection
On a new sheet or in a text box, write two sentences:

* One thing Tableau made easier than paper.
* One thing Tableau made harder than paper, or did not let you do.

{% no-number %}
## What to Turn In
Publish your workbook to Tableau Public and submit the link in Canvas. The workbook should include the three Superstore sheets, the three Flock sheets, and your reflection.

{% no-number %}
## Evaluation Criteria
- The Superstore bar, line, and map sheets are present, and the 2015 sheets are filtered to that year.
- The Flock bar chart is filtered to one campus, sorted, limited to the top 15, and has a descriptive title.
- The Flock line chart shows which months are partial.
- The rebuilt sketch is present, along with a note on what changed from paper.
- The reflection names one thing the tool made easier and one thing it made harder.
- The published link opens the workbook.
