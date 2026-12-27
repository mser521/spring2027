"""Build the printable Unit 1 handouts (HTML + PDF) from the course CSVs.

Usage: python3 scripts/build-unit1-handouts.py [--flock-network UNCP]

Outputs go to public/downloads/labs/lab02/ and public/downloads/labs/lab04/.
PDFs are printed with headless Google Chrome; if Chrome is missing, only the
HTML files are written (open them in a browser and print to PDF).
"""

from __future__ import annotations

import argparse
import html
import shutil
import subprocess
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "public" / "downloads" / "data"
LAB02 = ROOT / "public" / "downloads" / "labs" / "lab02"
LAB04 = ROOT / "public" / "downloads" / "labs" / "lab04"
SITES_CSV = DATA / "nc-data-centers" / "nc-data-center-sites.csv"
DATA_CENTERS_AS_OF = "December 2026"

CHROME_CANDIDATES = [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    shutil.which("google-chrome") or "",
    shutil.which("chromium") or "",
]

CSS = """
@page { size: letter; margin: 0.5in; }
* { box-sizing: border-box; }
body { font-family: "Helvetica Neue", Arial, sans-serif; color: #111; font-size: 10.5pt; line-height: 1.35; margin: 0; }
h1 { font-size: 17pt; margin: 0 0 2pt; }
h2 { font-size: 12pt; margin: 12pt 0 4pt; }
.sub { color: #444; margin: 0 0 8pt; }
table { border-collapse: collapse; width: 100%; margin: 4pt 0 6pt; }
th, td { border: 1px solid #999; padding: 3pt 5pt; text-align: left; vertical-align: top; }
th { background: #e6e6e6; }
td.num, th.num { text-align: right; font-variant-numeric: tabular-nums; }
table.compact { font-size: 9pt; }
table.compact th, table.compact td { padding: 2pt 4pt; }
.notes { border-top: 2px solid #111; margin-top: 10pt; padding-top: 4pt; font-size: 9pt; }
.notes li { margin-bottom: 2pt; }
.write { border: 1px solid #999; min-height: 0.9in; margin: 3pt 0 8pt; }
.write.tall { min-height: 1.6in; }
.label { font-weight: bold; }
.cards { display: grid; grid-template-columns: 1fr 1fr; gap: 0.25in; }
.card { border: 2px dashed #555; padding: 0.2in; min-height: 4.6in; page-break-inside: avoid; }
.card h2 { margin-top: 0; font-size: 15pt; }
.card .role { font-size: 9pt; text-transform: uppercase; letter-spacing: 0.08em; color: #555; }
.small { font-size: 9pt; color: #444; }
"""


def page(title: str, body: str) -> str:
    return (
        "<!doctype html><html><head><meta charset='utf-8'>"
        f"<title>{html.escape(title)}</title><style>{CSS}</style></head>"
        f"<body>{body}</body></html>"
    )


def fmt_int(value) -> str:
    return "" if pd.isna(value) else f"{int(value):,}"


def write_handout(out_dir: Path, stem: str, title: str, body: str, chrome: str | None) -> None:
    out_dir.mkdir(parents=True, exist_ok=True)
    html_path = out_dir / f"{stem}.html"
    html_path.write_text(page(title, body), encoding="utf-8")
    if chrome:
        pdf_path = out_dir / f"{stem}.pdf"
        subprocess.run(
            [
                chrome,
                "--headless=new",
                "--disable-gpu",
                "--no-pdf-header-footer",
                f"--print-to-pdf={pdf_path}",
                html_path.as_uri(),
            ],
            check=True,
            capture_output=True,
        )
    print("wrote", html_path.relative_to(ROOT), "(+ pdf)" if chrome else "")


# ---------------------------------------------------------------- Lab 2: Flock


def flock_extract(network: str) -> tuple[str, str]:
    monthly = pd.read_csv(DATA / "unc-flock" / "unc-flock-queries-by-agency-month.csv")
    networks = pd.read_csv(DATA / "unc-flock" / "unc-flock-networks.csv")
    rows = monthly[monthly["unc_network"] == network]
    meta = networks[networks["unc_network"] == network].iloc[0]
    campus = meta["campus"]

    months = (
        rows.groupby(["year_month", "month_is_partial"])["searches"].sum().reset_index().sort_values("year_month")
    )
    month_cols = months["year_month"].tolist()
    partial = dict(zip(months["year_month"], months["month_is_partial"] == "yes"))

    def month_label(ym: str) -> str:
        return f"{ym}*" if partial[ym] else ym

    top = rows.groupby("searching_agency")["searches"].sum().sort_values(ascending=False).head(10).index
    pivot = (
        rows[rows["searching_agency"].isin(top)]
        .pivot_table(index="searching_agency", columns="year_month", values="searches", aggfunc="sum")
        .reindex(index=top, columns=month_cols)
    )

    month_table = "".join(
        f"<tr><td>{month_label(r.year_month)}</td><td class='num'>{fmt_int(r.searches)}</td>"
        f"<td>{'yes' if partial[r.year_month] else 'no'}</td></tr>"
        for r in months.itertuples()
    )
    agency_head = "".join(f"<th class='num'>{month_label(m)}</th>" for m in month_cols)
    agency_rows = "".join(
        f"<tr><td>{html.escape(agency)}</td>"
        + "".join(f"<td class='num'>{fmt_int(pivot.loc[agency, m])}</td>" for m in month_cols)
        + f"<td class='num'><b>{fmt_int(pivot.loc[agency].sum())}</b></td></tr>"
        for agency in top
    )

    total = int(meta["search_count"])
    agencies = int(meta["distinct_searching_agencies"])
    body = f"""
<h1>Flock license plate reader searches: {html.escape(campus)}</h1>
<p class="sub">Searches of the {html.escape(campus)} camera network by police agencies, by month.
Audit window: {meta['window_start']} to {meta['window_end']}. Lab 2 data extract.</p>

<h2>Searches of the network, all agencies, by month</h2>
<table><tr><th>Month</th><th class="num">Searches</th><th>Partial month?</th></tr>{month_table}</table>

<h2>The 10 agencies that searched this network most</h2>
<table><tr><th>Searching agency</th>{agency_head}<th class="num">Total</th></tr>{agency_rows}</table>

<div class="notes"><b>Notes</b><ul>
<li><b>One row of the source table</b> is one agency's searches of this campus network in one month. A search is a query by an officer, not a camera read, and searches cannot be linked to individual cameras.</li>
<li><b>* Partial month.</b> The released records start on {meta['window_start']} and end on {meta['window_end']}, so starred months cover only part of the month. A low number in a starred month is not a decline.</li>
<li><b>Audit windows differ by campus.</b> Each UNC campus released a different date range, so do not compare or add campus totals without accounting for the window.</li>
<li>In the full window, {agencies:,} different agencies ran {total:,} searches of this network. The 10 agencies above are a small slice.</li>
<li>Source: Flock Safety network audit records released by {html.escape(campus)}, archived at {html.escape(meta['source_url'])}. Course file: unc-flock-queries-by-agency-month.csv.</li>
</ul></div>
"""
    return f"flock-extract-{network.lower()}", body


# ---------------------------------------------------------- Lab 2: data centers

STATUS_LABEL = {
    "operating": "Operating",
    "under_construction": "Under construction",
    "announced": "Announced",
    "withdrawn": "Withdrawn",
}
MW_LABEL = {"utility_service": "utility service", "it_load": "IT load", "backup": "backup generators", "unclear": "not stated"}


def fmt_mw(value) -> str:
    return "" if pd.isna(value) else f"{value:,.0f}" if value == int(value) else f"{value:,.1f}"


def fmt_usd(value) -> str:
    if pd.isna(value):
        return ""
    return f"${value / 1e9:,.1f}B" if value >= 1e9 else f"${value / 1e6:,.0f}M"


def datacenter_extract(sites: pd.DataFrame, as_of: str) -> tuple[str, str]:
    order = {"operating": 0, "under_construction": 1, "announced": 2, "withdrawn": 3}
    sites = sites.assign(_o=sites["status"].map(order)).sort_values(["_o", "county", "site"])
    rows = "".join(
        f"<tr><td>{html.escape(r.site)}</td><td>{html.escape(r.company)}</td><td>{html.escape(r.county)}</td>"
        f"<td>{STATUS_LABEL.get(r.status, r.status)}</td>"
        f"<td class='num'>{fmt_usd(r.announced_investment_usd)}</td>"
        f"<td class='num'>{fmt_mw(r.reported_mw)}</td>"
        f"<td>{'' if pd.isna(r.reported_mw) else MW_LABEL.get(r.mw_measures, r.mw_measures)}</td></tr>"
        for r in sites.itertuples()
    )
    body = f"""
<h1>North Carolina data center sites</h1>
<p class="sub">{len(sites)} sites with public figures, as of {html.escape(as_of)}. Lab 2 data extract.</p>
<table class="compact"><colgroup><col style="width:27%"><col style="width:17%"><col style="width:11%"><col style="width:12%">
<col style="width:11%"><col style="width:8%"><col style="width:14%"></colgroup>
<tr><th>Site</th><th>Company</th><th>County</th><th>Status</th><th class="num">Announced investment</th>
<th class="num">Reported MW</th><th>What the MW measures</th></tr>{rows}</table>
<div class="notes"><b>Notes</b><ul>
<li><b>One row</b> is one data center campus or announced project. This is not every data center in North Carolina. Public trackers count anywhere from 40 to 106 sites, depending on what they count as a site.</li>
<li><b>Megawatts measure different things.</b> "Utility service" is the power the utility agreed to supply, "IT load" is the power the computers use, and "backup generators" is emergency capacity. These are not comparable on one scale. A blank means no figure was published.</li>
<li><b>Status matters.</b> Announced projects may change size, move, or never be built, and withdrawn projects are cancelled. Adding them to operating sites counts plans as if they were facts.</li>
<li><b>Investment</b> is the headline figure from the announcement, usually spread over many years. It is not what has been spent so far.</li>
<li>Most sites do not disclose water use, so it is not on this sheet.</li>
<li>Source: county records, state filings, company announcements, and news reports. Full table with sources: nc-data-center-sites.csv.</li>
</ul></div>
"""
    return "nc-data-centers-extract", body


# ------------------------------------------------------------- Lab 4 handouts

CHECKLIST = """
<h1>Lab 4, Part 1: Problem checklist</h1>
<p class="sub">Chart option: ______ &nbsp;&nbsp; Name(s): ______________________________________</p>
<table>
<tr><th style="width:18%">Problem</th><th style="width:30%">What it looks like</th><th style="width:22%">How to check your fix</th><th style="width:8%">Applies?</th><th>Your sentence: "The original ...; my version ..."</th></tr>
<tr><td class="label">Lie factor</td><td>The size of the effect in the graphic does not match the size of the effect in the data.</td><td>(effect in graphic) / (effect in data) should be close to 1.</td><td></td><td></td></tr>
<tr><td class="label">Truncated or broken scale</td><td>A bar's baseline is not zero, or the axis is cut.</td><td>Bars start at zero. A non-zero axis uses points or lines and is labeled.</td><td></td><td></td></tr>
<tr><td class="label">Inconsistent intervals</td><td>Time steps change size partway along the axis.</td><td>Equal time spans take equal space, or the change is clearly marked.</td><td></td><td></td></tr>
<tr><td class="label">Area or 3D encoding</td><td>Values are shown by area, volume, or depth.</td><td>Values are shown by position or length on a common scale.</td><td></td><td></td></tr>
<tr><td class="label">Chartjunk</td><td>Decoration that carries no data: pictures, heavy gridlines, textures.</td><td>Every ink element is data, a label, or a needed reference.</td><td></td><td></td></tr>
</table>
<h2>Lie factor worksheet (if it applies)</h2>
<p>Effect in the data = (second value - first value) / first value = ____________</p>
<p>Effect in the graphic = (second length or area - first) / first = ____________</p>
<p>Lie factor = effect in graphic / effect in data = ____________</p>
<p class="small">Tufte's example: the fuel economy standard rises 53% (18 to 27.5 mpg), but the line representing it grows 783% (0.6 to 5.3 inches). Lie factor = 783 / 53, about 14.8.</p>
<h2>Values marked "estimated"</h2>
<p class="small">Some CSV values were read off the image because the chart does not print them. They are marked <b>estimated</b> in the <code>value_source</code> column. Say so in your caption if your chart depends on them.</p>
"""

CARDS = [
    (
        "County commissioner",
        "You will vote next month on a 15-year property tax incentive for a proposed data center in your county.",
        [
            "How many jobs will it bring, and how many is the company required to keep?",
            "How big is it compared with other sites in the state?",
            "Is it likely to be built, or is it still just an announcement?",
        ],
    ),
    (
        "Duke Energy residential customer",
        "Your electric bill went up this year, and you have read that data centers are driving new power plants.",
        [
            "How much electricity are these sites expected to use?",
            "How does that compare with the homes in your area?",
            "Which sites exist now, and which are only planned?",
        ],
    ),
    (
        "Neighbor of a proposed site",
        "A data center campus has been proposed about a mile from your house.",
        [
            "How large is this site compared with others in North Carolina?",
            "What do we know, and not know, about its power and water use?",
            "How sure is it that it will be built?",
        ],
    ),
    (
        "State economic developer",
        "Your job is recruiting large investments to North Carolina, especially to rural counties.",
        [
            "How much investment have data centers brought or promised?",
            "Which counties are getting it?",
            "How does North Carolina's pipeline compare from site to site?",
        ],
    ),
]


def audience_cards() -> str:
    cards = "".join(
        f"""<div class="card"><div class="role">Lab 4 audience card</div><h2>{html.escape(name)}</h2>
<p>{html.escape(situation)}</p><p><b>Questions on your mind:</b></p><ul>{''.join(f'<li>{html.escape(q)}</li>' for q in qs)}</ul>
<p class="small">Make a second version of your corrected chart for this reader. Change at least one of the title, comparison, filter, or unit, and keep it honest.</p></div>"""
        for name, situation, qs in CARDS
    )
    return f"<div class='cards'>{cards}</div>"


RATIONALE = """
<h1>Lab 4, Part 2: Rationale</h1>
<p class="sub">Name: ______________________________ &nbsp;&nbsp; Audience card: ______________________________</p>
<p><span class="label">1. Audience.</span> Who is this chart for, and what are they deciding?</p><div class="write"></div>
<p><span class="label">2. Message.</span> The one thing you want them to take away, in one sentence.</p><div class="write"></div>
<p><span class="label">3. Emphasized.</span> What you made easy to see, and how (title, comparison, filter, unit, sort, color).</p><div class="write"></div>
<p><span class="label">4. Left out.</span> What you removed or downplayed, and why that is defensible.</p><div class="write"></div>
<p><span class="label">5. Cannot show.</span> What this chart still cannot show (for example, water use, which most sites do not disclose).</p><div class="write"></div>
<h2>What I changed from the flawed chart</h2><div class="write tall"></div>
"""


def flawed_chart(sites: pd.DataFrame, out: Path) -> float:
    import matplotlib

    matplotlib.use("Agg")
    import matplotlib.pyplot as plt

    plotted = sites.dropna(subset=["reported_mw"]).sort_values("site")
    total_gw = plotted["reported_mw"].sum() / 1000
    fig, ax = plt.subplots(figsize=(10, 6), dpi=150)
    colors = plt.cm.rainbow([i / max(len(plotted) - 1, 1) for i in range(len(plotted))])
    ax.bar(plotted["site"], plotted["reported_mw"], color=colors)
    ax.set_title(f"NORTH CAROLINA'S DATA CENTER BOOM: {total_gw:.1f} GW!", fontsize=16, fontweight="bold")
    ax.set_ylabel("Megawatts")
    ax.tick_params(axis="x", rotation=60)
    plt.setp(ax.get_xticklabels(), ha="right", fontsize=8)
    ax.grid(axis="y", color="#999", linewidth=1)
    fig.tight_layout()
    fig.savefig(out)
    plt.close(fig)
    return total_gw


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--flock-network", default="UNCP", help="unc_network code for the Lab 2 Flock extract")
    args = parser.parse_args()

    chrome = next((c for c in CHROME_CANDIDATES if c and Path(c).exists()), None)
    if not chrome:
        print("Chrome not found: writing HTML only")

    stem, body = flock_extract(args.flock_network)
    write_handout(LAB02, stem, "Lab 2 Flock extract", body, chrome)

    write_handout(LAB04, "tufte-problem-checklist", "Lab 4 problem checklist", CHECKLIST, chrome)
    write_handout(LAB04, "audience-cards", "Lab 4 audience cards", audience_cards(), chrome)
    write_handout(LAB04, "rationale-template", "Lab 4 rationale", RATIONALE, chrome)

    if SITES_CSV.exists():
        sites = pd.read_csv(SITES_CSV)
        stem, body = datacenter_extract(sites, DATA_CENTERS_AS_OF)
        write_handout(LAB02, stem, "Lab 2 data center extract", body, chrome)
        total = flawed_chart(sites, LAB04 / "flawed-data-center-chart.png")
        print(f"wrote public/downloads/labs/lab04/flawed-data-center-chart.png (headline total {total:.1f} GW)")
    else:
        print("skipped data center extract and flawed chart: no", SITES_CSV.relative_to(ROOT))


if __name__ == "__main__":
    main()
