# Plan: NC Data Center Dataset and Unit 1 Handouts

Status: **first pass built Dec 27, 2026; needs instructor spot-checking** before students see the numbers.
Rolled in from tasks 5 (`datacenter-data`) and 6 (`handouts`) of the Unit 1 eight-day plan.

## What was built

- `public/downloads/data/nc-data-centers/`: `nc-data-center-sites.csv` (15 sites, core columns only), `nc-county-context.csv` (13 counties plus a state row), `duke-large-load-forecasts.csv` (6 rows), and `README.md`.
- Handouts from `scripts/build-unit1-handouts.py`: `labs/lab02/nc-data-centers-extract.pdf` and `labs/lab02/flock-extract-uncp.pdf` (UNC Pembroke, because its partial April and July months teach the Lab 2 question; `--flock-network UNCA` switches it), plus `labs/lab04/flawed-data-center-chart.png` and the Lab 4 checklist, audience cards, and rationale template.
- Lab 1 shortlist: `plans/lab1-charts-shortlist.md`.
- `lab02.md` and `lab04.md` now link these files.
- Still to do by hand: build the flawed Tableau workbook from the site table (the PNG shows the intended chart), and print the Lab 1 charts.

Changes from the plan below:

- `status` gained a fourth value, `withdrawn`, for 3 cancelled projects that trackers may still count. `mw_measures` gained `unclear`.
- The flawed chart's headline is **4.4 GW**, the sum of every reported MW in the table, so `lab04.md` now says "4.4 GW," not "6 GW."
- Several figures below did not check out. See "Figures checked against the plans" in the folder README. In short: Amazon's "about 1.2 GW" has no source (its only clear MW figure is 1,600 MW of backup diesel). "8 GW by 2035" is an 8.4-8.6 GW peak across both Carolinas, including manufacturing. "9.7 GW of new gas" is the 2026 plan's batteries (gas is about 9.45 GW approved, 11.4 GW proposed). "0.9 GW operating of 6 GW" has no source and is dropped. Google's 378 million gallons is 2025 only.

This doc covers three deliverables:

1. **The NC data center dataset**: three small CSVs and a README in `public/downloads/data/nc-data-centers/`.
2. **Printable extracts** for Lab 2: one Flock page and one data center page.
3. **Charts from the wild** for the Lab 1 critique studio. These are not about data centers, but they were part of task 6, so they are tracked here.

## Deadlines

| Deliverable | Needed by | Class meeting |
| --- | --- | --- |
| Lab 1 critique charts (3 for groups + 1 model) | **Th Jan 14** | Lab 1: Critiquing Charts in the Wild |
| Flock extract and data center extract (printed) | Th Jan 21 | Lab 2: Drawing Data by Hand |
| Data center site table (for the flawed chart) | Th Feb 4, ideally a week earlier so the workbook can be built | Lab 4: Fix It, Then Frame It |
| County context and Duke forecast tables | Optional for Feb 4 | Lab 4 reframing options |

The Lab 1 charts are the most urgent item here, even though they are the smallest.

## Pages that already depend on this

These pages are written and published as if the materials exist. Update them if the plan changes.

- `content/assignments/lab01.md`: three published charts per group, at least one about license plate readers, plus one chart the instructor models aloud.
- `content/assignments/lab02.md`: the extract table promises the data center extract has 10-15 sites with county, status (operating, under construction, or announced), announced investment, and reported megawatts, with **notes printed at the bottom**. The audiences are a county commission weighing a tax incentive and residents near a proposed site.
- `content/assignments/lab04.md` (draft): a flawed Tableau workbook built from the site table, and the site table itself as a download.
- `content/activities/module1-week4.md`: previews the tracker counts (106, 95, 92, 63, or 40 sites).
- `content/config/schedule.tsx`: lists "NC data center extract (printed)" on Jan 21 and "NC data center sites" on Feb 4.

## Part 1: The dataset

### Why three tables

No official statewide dataset exists. North Carolina keeps no inventory of data center water use, and most companies do not publish power or water figures. A site table on its own only describes the sites. The contested charts come from comparisons, so the other two tables supply what each site gets compared against.

### Table 1: `nc-data-center-sites.csv`

**Start with 12-15 well-documented sites** and expand later only if needed.

Core columns (build these first):

| Column | Notes |
| --- | --- |
| `site` | Campus or project name |
| `company` | Operator or developer |
| `county` | Joins to the county table |
| `status` | `operating`, `under_construction`, or `announced` |
| `announced_investment_usd` | As announced; note the year in `notes` |
| `reported_mw` | Blank if not reported |
| `mw_measures` | `utility_service`, `it_load`, or `backup`. This column is what makes the Lab 4 flaw visible. |
| `jobs_promised` | From the announcement |
| `jobs_required` | The minimum written into the incentive deal; blank if no deal |
| `water_gallons_per_year` | Blank when not disclosed (most sites) |
| `source_url` | One primary source per row; put others in `notes` |
| `notes` | Caveats, conflicting figures, "as of" date |

Second-pass columns: `acres`, `incentive_type`, `incentive_terms`.

Sites to cover first, because they have the most public reporting:

- Amazon, Richmond County ($10B, about 1.2 GW; 500 jobs promised vs. 50 required by 2030 in the county deal)
- Google, Lenoir (Caldwell County; one of the few disclosed water figures, about 378 million gallons per year)
- Apple, Catawba County
- Microsoft, Catawba County
- Meta, Forest City (Rutherford County)

### Table 2: `nc-county-context.csv`

Only counties that have sites, plus a statewide row.

| Column | Source |
| --- | --- |
| `county` | |
| `population`, `households`, `median_household_income` | Census ACS 5-year |
| `commerce_tier` | NC Commerce county tier list (1 = most distressed) |
| `pct_nonwhite` | Census ACS (second pass) |
| `avg_household_kwh_per_year` | EIA state average. County-level figures are not published, so every row uses the state value. Say so in the README. |

### Table 3: `duke-large-load-forecasts.csv`

A few rows: the 2035 large-customer demand forecast from each Duke resource plan (2023, 2024, 2025, 2026), plus planned new gas capacity.

Each plan reports differently: Carolinas-wide vs. NC-only, and peak demand vs. annual energy. Record which one each row is in a `measure` column, or the "growing forecast" chart will compare unlike numbers.

Figures to re-verify against the filings: 6.7 GW of signed large-load contracts (92% data centers) from the NCUC order in Duke's rate case; 8 GW of large-customer demand by 2035 from the 2026 resource plan; about 9.7 GW of new gas.

### Sources

Use primary sources for values and trackers only as a cross-check.

- **Independent trackers (cross-check only):** [dcmap.us](https://dcmap.us/states/north-carolina/) (106 sites, 6.0 GW, CSV download), [ZipDataMaps](https://www.zipdatamaps.com/en/data-centers/us/state/north-carolina) (95), [DEPLOY](https://registry.deploy.report/datacenters/states/north-carolina) (92), [suedatacenters.org](https://suedatacenters.org/states/north-carolina) (63, with water and subsidy fields), [Civitar](https://civitar.org/state/NC) (40). Reuse licenses are not checked, so do not copy tracker rows into the table.
- **Utility and regulator filings:** Duke resource plans and NCUC orders.
- **Incentives:** the NC Commerce JDIG annual report shows only two data center grants (Google in 2006, later withdrawn; Apple in 2021). Most incentives are county property-tax rebates, found in county commission agendas and news coverage.
- **Company announcements and news** for the large sites.

### README for the folder

Match the structure of `public/downloads/data/unc-flock/README.md`:

- What each file contains and what one row stands for
- Column definitions, especially `mw_measures` and `status`
- Sources, with an "as of" date
- Known gaps: undisclosed water, megawatts that measure different things, announced sites that may never be built, and the state-average kWh column
- Why tracker counts disagree (how "a site" is defined)
- License notes: the data is compiled from public records and reporting; trackers were used only to cross-check

### Charts the tables should support

Each can be framed more than one defensible way. Check that the finished tables can produce all of them.

- **Promised vs. required jobs:** jobs per million dollars, or the gap between promised and required.
- **Megawatts as households:** 1.2 GW is roughly a million NC homes' average use, but capacity is not actual use.
- **Where the sites go:** megawatts by county against commerce tier and income ("jobs for struggling counties" vs. "burdens on rural counties").
- **The growing forecast:** each resource plan raised the 2035 number, which justifies new gas that ratepayers may share.
- **What is undisclosed:** a chart that shows the blank water column.
- **Announced vs. built:** sites by status, including withdrawn projects. Only 4 of 15 sites are operating, and the operating big-tech sites publish no MW figure.

## Part 2: Printable extracts for Lab 2

One page each, letter size, readable when photocopied in grayscale.

**Data center extract:** 10-15 rows from the site table with county, status, announced investment, and reported megawatts. Notes printed at the bottom must cover what "reported megawatts" measures (and that the types differ), that announced sites may never be built, and the "as of" date.

**Flock extract:** monthly searches of one campus network, plus its top 10 searching agencies, from `unc-flock-queries-by-agency-month.csv`. Notes at the bottom must cover partial months and the campus's audit window. This piece does not depend on the data center work and can be done any time.

## Part 3: Charts from the wild for Lab 1

Four published charts: one the instructor models aloud, and three that groups rotate through. At least one must be about license plate readers. Aim for a mix of verdicts (accurate and clear, accurate but misleading, inaccurate) so groups disagree. Print one set per group, with the source and date under each chart.

## Effort estimate

| Piece | Effort |
| --- | --- |
| Site table, 12-15 sites, core columns | Largest piece, about 60% of the work. Mostly finding and checking sources. |
| County context table | Small. Census and NC Commerce lookups. |
| Duke forecast table | Medium. Few rows, but definitions must line up. |
| Folder README | Small |
| Two printable extracts | Small, once the site table exists |
| Lab 1 charts | Small, but needs instructor judgment |

Plan on about half a day of research and drafting, plus 1-2 hours of instructor spot-checking before students see the numbers.

## Open questions

- Ship the county and Duke tables for Lab 4, or only the site table?
- Should the site table download link go live on the site, or stay a printed handout until verified? (`lab04.md` is still a draft, but `lab02.md` is published and now links the CSV and extract.)
- Expand past 15 sites, or add the second-pass columns (`acres`, `incentive_type`, `incentive_terms`)? Not started; waiting on instructor go-ahead.
