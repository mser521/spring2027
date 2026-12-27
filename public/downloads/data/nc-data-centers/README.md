# North Carolina data centers

This folder has three small tables for Unit 1: 15 North Carolina data center sites, the counties they are in, and Duke Energy's forecasts of large new electricity demand. Figures are as of December 2026.

The site table is not a list of every data center in North Carolina. It is 15 sites chosen to show the range: the five big tech campuses, a few smaller and newer projects, and projects that were blocked or withdrawn. Public trackers count anywhere from 40 to 106 North Carolina sites, depending on what they count as a site.

## Files

- `nc-data-center-sites.csv`: one row per data center campus or proposed project.
- `nc-county-context.csv`: one row per county that has a site in the table, plus a North Carolina row.
- `duke-large-load-forecasts.csv`: one row per Duke Energy resource plan (and scenario) that forecasts large new loads in the Carolinas.

## Site table

| Column | Meaning |
| --- | --- |
| `site`, `company`, `county` | Campus or project name, the company building or running it, and the county. |
| `status` | `operating`, `under_construction`, `announced` (proposed, approved, or bought but not built; includes projects stalled in court), or `withdrawn` (the developer dropped it or the permit was denied for good). |
| `announced_investment_usd` | The headline investment from the announcement, in dollars, usually spread over 5 to 10 years. It is not money spent so far. Land prices, loans, and tenant contracts are not counted, so the field is blank for some sites. |
| `reported_mw` | One published megawatt figure for the site. Read it together with `mw_measures`. |
| `mw_measures` | What `reported_mw` measures: `it_load` (power for the computers), `utility_service` (power the utility agreed to supply), `backup` (emergency generator capacity), or `unclear` (the source does not say). |
| `jobs_promised` | Jobs named in the announcement. For ranges, the low end is used and the range is in `notes`. |
| `jobs_required` | Jobs the company must create to keep its incentives, from the incentive agreement or reporting on it. Blank when no requirement was found. |
| `water_gallons_per_year` | Yearly water withdrawal, only where the company published one. |
| `source_url` | The main source for the row. Other sources are named in `notes`. |
| `notes` | Dates, conflicting figures, and caveats. Read these before charting a column. |

Three things to watch:

- **Megawatts are not one measure.** Amazon's 1,600 MW is diesel backup generation from its air permit application. Digital Realty's 400 MW is planned IT capacity. WhiteFiber Yadkinville's 60 MW is utility service. Adding them gives a number that measures nothing. The big tech operating sites (Google, Apple, Meta) publish no load figure at all.
- **Promised jobs are not required jobs.** Amazon promised at least 500 jobs. Its county agreement requires 50 by the end of 2030, and contractor positions count toward the 50.
- **Investment dates differ.** Google's $600M is from 2007, Meta's $450M from 2010, and Amazon's $10B from 2025. These dollars are not adjusted for inflation, and they cover different numbers of years.

Water use is published for only two sites: Google Lenoir and Meta Forest City. Both figures are for 2025. Google Lenoir withdrew 378.3 million gallons in 2025, 351.7 million in 2024, and 358.1 million in 2023, so one year is not a typical year.

## County table

| Column | Meaning | Source |
| --- | --- | --- |
| `geography`, `county_fips` | County name and five-digit FIPS code. The state row has no FIPS. | |
| `population` | Total population. | ACS 2020-2024 5-year, table B01003 |
| `households` | Occupied housing units. | ACS 2020-2024 5-year, table B11001 |
| `median_household_income` | Dollars, in 2024 dollars. | ACS 2020-2024 5-year, table B19013 |
| `pct_nonwhite` | Percent of residents who are not non-Hispanic white alone. It counts Hispanic residents of any race and people of more than one race. | ACS 2020-2024 5-year, table B03002 |
| `commerce_tier` | NC Commerce 2027 development tier: 1 is most economically distressed, 3 is least. The state row is blank. | NC Department of Commerce, 2027 tier designations |
| `avg_household_kwh_per_year` | The North Carolina average for a residential customer: 1,015.3 kWh per month in 2024, times 12. It is the same on every row because EIA does not publish it by county. | EIA, 2024 Average Monthly Bill, Residential (table 5A) |

ACS figures are survey estimates with margins of error, which are not included here. Small counties such as Yadkin and Richmond have wider margins.

The kWh column lets you compare a site's power with homes. One megawatt running all year is 8,760,000 kWh, or about 720 average North Carolina households. That only works for megawatts that are actually in use. Backup capacity or a utility service limit is not a year of use.

## Duke Energy forecast table

Each row is one Duke Energy Carolinas resource plan, the long-range plan Duke files with the NC Utilities Commission. `large_load_energy_gwh` is the forecast large-load energy in 2035, in gigawatt-hours. The peak columns are filled only where the plan published them. The gas columns are new combined-cycle (`new_gas_cc_mw`) and combustion-turbine (`new_gas_ct_mw`) capacity in the recommended or proposed portfolio.

The rows are not a clean time series:

- Every row covers Duke Energy Carolinas and Duke Energy Progress together, in North and South Carolina. None of these numbers is North Carolina alone.
- The load category changes name and scope across plans: "large site developments" in 2023 and early 2024, and "economic development" in 2025 and 2026. The 2026 category includes manufacturing as well as data centers.
- The 2022 plan reports no separate large-load forecast, so its energy cell is blank, not zero.
- Plot 2035 energy for 2023 through 2026, and keep gas capacity on a separate chart.

### Figures checked against the plans

- **6.7 GW of signed large-load contracts.** Verified in reporting on the NCUC proceeding (WRAL and WFAE, Nov 2026). It covers contracts signed from March 2024 to April 2026 in both Carolinas, and 92% were data centers. It is contracted capacity, not a forecast.
- **"About 8 GW of new demand by 2035."** The 2026 plan forecasts an 8,427 MW winter peak and an 8,578 MW summer peak for economic development load in 2035, across both Carolinas, including manufacturing.
- **New gas.** The 2025 plan proposed about 9.65 GW of new gas. The NCUC approved about 9.45 GW on Nov 16, 2026. The 2026 plan proposes about 11.4 GW. The 9,700 MW "by 2035" in the 2026 plan is battery storage, not gas.
- **"0.9 GW operating out of 6 GW."** No source was found, so this figure is not used.

## Why counts disagree

Trackers disagree about the number of North Carolina data centers because they count different things:

- **Unit:** buildings, campuses, or companies.
- **Status:** whether announced, stalled, or withdrawn projects are included.
- **Size:** whether small server rooms in office buildings are included.
- **Megawatts:** a tracker's total adds whatever megawatt figures it found, often of mixed kinds.

For example, Axios Charlotte (Oct 1, 2026, using Cleanview data) counted at least 54 buildings with 4,258 MW planned, of which 13 were operating.

## Gaps

- No investment figure was found for six sites: WhiteFiber Madison and Yadkinville, Digital Realty Charlotte, New Hill, Eco TIP West, and Project Delta.
- No megawatt figure was found for Google, Apple, Microsoft, Meta, or Project Delta. An 810 MW figure for Microsoft circulates but could not be verified.
- Job requirements were found for only four sites. Microsoft said in July 2026 that it would give up its county tax incentives, so its 50-job requirement may no longer apply.
- Some sources could not be read because of paywalls or automated-access blocks (News & Observer, Charlotte Observer, Business Journals, Data Center Dynamics). They are not used as evidence.
- Statuses change fast. Check the notes and sources before you use a status after spring 2027.

## Sources

Each site row's main source is in `source_url`, and its other sources are named in `notes`. The main sources are county agendas and minutes, company press releases and sustainability reports (Google 2026 Environmental Report; Meta 2026 Sustainability Report; Apple Environmental Progress Report 2026), and local news (WRAL, WFAE, WUNC, The Rant, Carolina Journal, Rocky Mount Telegram, WXII).

- ACS 5-year summary file, 2020-2024: https://www2.census.gov/programs-surveys/acs/summary_file/2024/table-based-SF/data/5YRData/
- NC Commerce 2027 development tiers: https://www.commerce.nc.gov/grants-incentives/county-distress-rankings-tiers
- EIA 2024 Average Monthly Bill, Residential: https://www.eia.gov/electricity/sales_revenue_price/
- Duke Energy resource plans: each row's `source_url` in `duke-large-load-forecasts.csv`

## License notes

The three tables are facts compiled for this course, with citations, and may be reused for class work. Census and EIA data are U.S. government works in the public domain. The articles, reports, and plans linked here remain under their publishers' copyright. Read them at the source; they are not stored in this folder. No rows were copied from independent trackers, because their reuse terms were not checked.
