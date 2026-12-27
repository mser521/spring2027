# UNC System Flock camera locations and searches

This folder covers the eight UNC System campuses that released a Flock Network Audit: UNC Asheville, App State, NC A&T, UNC Charlotte, UNC Pembroke, UNC-Chapel Hill, Winston-Salem State, and Western Carolina. Other campus plate readers are not included.

A Network Audit row is one search of a campus camera network. It names the searching agency and the time of the search. It does not name the camera. The search files cannot be joined to the camera file.

The audit windows differ. One search can also appear in more than one campus file. Do not add the campus totals into one statewide number.

## Files

- `unc-flock-cameras.csv`: camera locations for the eight networks. The `source` column says whether a row comes from the official report or from OpenStreetMap.
- `unc-flock-camera-coverage.csv`: for each of the eight networks, whether locations are an official release or a crowd-sourced map extract.
- `searches-unca.csv.gz`, `searches-app.csv.gz`, `searches-ncat.csv.gz`, `searches-uncc.csv.gz`, `searches-uncp.csv.gz`, `searches-uncch.csv.gz`, `searches-wssu.csv.gz`, `searches-wcu.csv.gz`: one row per search. Columns are `unc_network`, `searching_agency`, `search_time_utc`, and `search_id`.
- `unc-flock-networks.csv`: campus window, search count, and distinct searching agencies counted from the search files.
- `unc-flock-queries-by-agency-month.csv`: searches by agency, campus network, and UTC month. A row exists only when that agency searched that network in that month.

The search files keep the agency name and the search time only. They do not keep officer names, license plates, case numbers, reasons, or free-text prompts.

`search_time_utc` is the Flock `Search Time` field, converted to UTC. It is not the `Time Frame` field. `Time Frame` is the date range the searcher asked to look through.

`search_id` is blank when the released file did not keep a usable Flock search ID. UNC Charlotte redacted that field. The UNC Asheville, App State, and UNC-Chapel Hill workbooks used here did not provide one.

## Camera locations

When a campus report named the cameras, those official locations are kept.

- NC A&T released 16 cameras with names and GPS coordinates.
- UNC Pembroke released 10 cameras as place descriptions, with no coordinates. Four of those descriptions match an OpenStreetMap Flock point, and those rows use the map coordinates: the two cameras at the University Road / Old Main Road entrance, the Lot 31 camera beside Courtyard Apartments, and the Lot 8 camera beside Railroad Street. The other six descriptions have no map point at the named entrance, so their coordinates stay blank.

When a campus report did not name the cameras, the file uses OpenStreetMap points from the December 26, 2026 North Carolina extract. A point is kept when it is branded Flock Safety and falls on the campus or within 80 meters of the mapped campus boundary. Points tagged to a store or another agency are left out. These map points are crowd-sourced. Except for Chapel Hill points whose operator is `UNC Chapel Hill Police Department`, the map does not name the campus as the operator.

- UNC Asheville: 4 map points.
- App State: 5 map points, including 1 on a mapped App State property away from the main Boone campus.
- UNC Charlotte: 19 map points.
- UNC-Chapel Hill: 24 map points. 14 are tagged `UNC Chapel Hill Police Department`. The university stated 23 cameras.
- Winston-Salem State: 15 map points. The contract lists 8 Falcon cameras, so the map count is not an official inventory.
- Western Carolina: 1 map point. The police Flock system has 2 cameras.

Camera locations from OpenStreetMap: DeFlock volunteers and OpenStreetMap contributors (ODbL), via FlockHopper (dontgetflocked.com). Map extract used by the course file: downloaded 2026-12-26 from the North Carolina camera table in the parent folder.

## Search counts

| Network | Window | Course search rows | Notes |
| --- | --- | ---: | --- |
| UNCA | 2026-03-01 to 2026-05-31 | 1,280,229 | Matches the published total. |
| APP | 2026-03-01 to 2026-05-31 | 1,511,722 | Matches the published total. |
| NCAT | 2026-03-01 to 2026-05-31 | 1,390,776 | Matches the published row count. 17,159 search IDs repeat with the same agency and time. |
| UNCC | 2026-03-01 to 2026-05-31 | 3,322,560 | The six September 4 CSV files contain 3,775,134 rows. The April 15-30 file stops at Excel's limit of 1,048,575 rows and includes 452,574 blank rows. Those blank rows are omitted. The named-agency count is 3,805. |
| UNCP | 2026-04-24 to 2026-07-24 | 1,529,812 | The released files contain 1,529,853 rows. 41 repeated search IDs with the same agency and time were dropped. |
| UNCCH | 2026-08-25 to 2026-09-24 | 206,411 | Matches the published total. |
| WSSU | 2026-05-30 to 2026-08-28 | 1,430,185 | Matches the published total. 7,356 search IDs repeat with the same agency and time. |
| WCU | 2026-04-01 to 2026-07-31 | 15 | Matches the published total. Every search was run by Western Carolina's own police. |

`unc-flock-queries-by-agency-month.csv` uses the UTC month of `search_time_utc`. A month is marked partial when the campus audit does not cover that whole month. June is partial for NC A&T and UNC Charlotte because those audits end on May 31, and a few search times fall on June 1 or June 2 UTC. For each network, the monthly counts add up to the course search-row count in the table above.

## Sources

- UNC Asheville: https://archive.org/details/deflockilm-unc-asheville-alpr-2026
- App State: https://archive.org/details/deflockilm-appstate-alpr-2026
- NC A&T: https://archive.org/details/deflockilm-nc-at-alpr-2026
- UNC Charlotte: https://archive.org/details/deflockilm-unc-charlotte-alpr-2026
- UNC Pembroke: https://archive.org/details/deflockilm-unc-pembroke-alpr-2026
- UNC-Chapel Hill: https://archive.org/details/deflockilm-uncch-alpr-2026
- Winston-Salem State: https://archive.org/details/deflockilm-wssu-alpr-2026
- Western Carolina: https://archive.org/details/deflockilm-wcu-alpr-2026
- Campus records summary: https://deflockilm.org/unc-system-license-plate-readers/
- Records scorecard: https://deflockilm.org/nc-records-repository/

The raw audit files were used only to build these tables. They are not stored in this folder.
