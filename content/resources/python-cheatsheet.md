---
title: "Python Cheatsheet"
group_order: 6
group: "Python"
order: 3
draft: 0
---

A quick reference for the core Python, `pandas`, and `plotly` patterns used in this course.

## Variables & Data Types

Store values in variables with `=`. Python infers the type automatically.

```python
station = "Bangor, ME"   # str (text)
year = 2024              # int (whole number)
avg_temp = 44.8          # float (decimal)
is_warm = True           # bool (True or False)

type(avg_temp)           # <class 'float'>
```

### Type Conversion

Convert between types when reading text data or formatting output:

```python
int("2024")              # 2024
float("44.8")            # 44.8
str(2024)                # "2024"
```

### f-Strings (Formatted Text)

Put `f` before a string and wrap variables or expressions in `{}`:

```python
print(f"{station} ({year}): {avg_temp:.1f}°F")
# Bangor, ME (2024): 44.8°F
```

## Operators

| Category | Operators | Example |
|---|---|---|
| Arithmetic | `+`, `-`, `*`, `/`, `//` (floor), `%` (remainder), `**` (power) | `10 / 4` → `2.5`, `2 ** 3` → `8` |
| Comparison | `==`, `!=`, `<`, `<=`, `>`, `>=` | `avg_temp > 40` → `True` |
| Logical | `and`, `or`, `not` | `avg_temp > 40 and year >= 2000` |

> **Watch out:** `=` assigns a variable; `==` checks whether two values are equal.

## Lists & Slicing

Lists hold an ordered sequence of values. Indexing starts at `0`, and negative indices count from the end.

```python
temps = [18.2, 21.5, 30.1, 42.6, 54.0]

temps[0]          # 18.2 (first item)
temps[-1]         # 54.0 (last item)
temps[1:4]        # [21.5, 30.1, 42.6] (index 1 up to, not including, 4)
len(temps)        # 5

temps.append(63.4)   # add to the end
min(temps)           # smallest value
max(temps)           # largest value
sum(temps)           # total
```

## Conditionals (`if` / `elif` / `else`)

Run code only when a condition is `True`. Indentation (4 spaces) defines what belongs inside each block.

```python
if anomaly > 1.5:
    label = "Much warmer than normal"
elif anomaly > 0:
    label = "Warmer than normal"
else:
    label = "Cooler than or near normal"
```

## Loops (`for`)

Repeat an action for every item in a list or range:

```python
for t in temps:
    print(t)
```

### Accumulator Pattern (Counting or Summing)

```python
warm_months = 0
for t in temps:
    if t > 40:
        warm_months += 1
```

### Filtering into a New List

```python
above_freezing = []
for t in temps:
    if t > 32:
        above_freezing.append(t)
```

### Looping over a List of Lists

When each row is a list (like rows read from a CSV), access values by index or unpack them directly:

```python
rows = [
    ["202401", 18.2, 2.1],
    ["202407", 68.4, 1.9],
    ["202412", 24.5, -0.4],
]

# Access by index
for row in rows:
    print(f"{row[0]}: {row[1]}°F")

# Unpack each row into named variables
warm_dates = []
for date, temp, anomaly in rows:
    if anomaly > 1.5:
        warm_dates.append(date)
```

### Looping over a List of Dictionaries

When each record is a dictionary, access values by key name:

```python
stations = [
    {"name": "Bangor", "state": "ME", "temp": 44.8},
    {"name": "Asheville", "state": "NC", "temp": 56.2},
    {"name": "Duluth", "state": "MN", "temp": 39.1},
]

# Print a field from each record
for s in stations:
    print(f"{s.get('name')}, {s.get('state')}: {s.get('temp')}°F")

# Filter records and compute an average
cold_stations = []
for s in stations:
    if s.get("temp", 0) < 45:
        cold_stations.append(s.get("name"))

avg_temp = sum(s.get("temp", 0) for s in stations) / len(stations)
```

## Functions

Define reusable blocks of code with `def`. Use `return` to send a result back to the caller.

```python
def c_to_f(celsius):
    return (celsius * 9 / 5) + 32

temp_f = c_to_f(20)   # 68.0
```

- **Parameter:** the variable name in the `def` line (`celsius`).
- **Argument:** the actual value passed when calling the function (`20`).
- **`print()` vs `return`:** `print()` displays text on screen; `return` hands back a value you can store in a variable or reuse.

## Dictionaries

Dictionaries store `key: value` pairs—useful for structured records or lookup tables.

```python
record = {
    "station": "Bangor",
    "year": 2024,
    "temp": 44.8,
}

record.get("station")          # "Bangor"
record.get("precip", 0.0)      # 0.0 (safe default if key is missing)
record["temp"] = 45.1          # update a value (assignment uses brackets)
```

## Working with Data (`pandas`)

```python
import pandas as pd
```

### Loading & Inspecting

```python
df = pd.read_csv("ME_Avg_Temp.csv", skiprows=3)

df.head()          # first 5 rows
df.shape           # (rows, columns)
df.columns         # column names
df.info()          # column types and non-null counts
df.describe()      # summary statistics for numeric columns
```

### Selecting & Filtering

```python
df["Value"]                                     # single column (Series)
df[["Date", "Value"]]                           # multiple columns (DataFrame)

warm = df[df["Anomaly"] > 2.0]                  # filter by one condition
recent_warm = df[(df["year"] >= 2000) & (df["Anomaly"] > 2.0)]  # multiple conditions
```

> Inside `pandas` filters, use `&` (and), `|` (or), and `~` (not), and wrap each condition in parentheses `(...)`.

### Dates & Derived Columns

```python
df["date"] = pd.to_datetime(df["Date"].astype(str), format="%Y%m")
df["year"] = df["date"].dt.year
df["month"] = df["date"].dt.month
df["decade"] = (df["year"] // 10) * 10
```

### Missing Values

```python
df.isna().sum()                   # count missing values per column
df.dropna()                       # drop rows with any missing value
df["Value"].fillna(0)             # replace missing values
```

### Grouping & Summarizing

```python
# Average temperature by year
annual = df.groupby("year", as_index=False)["Value"].mean()

# Multiple summary stats
summary = df.groupby("decade", as_index=False).agg(
    mean_temp=("Value", "mean"),
    max_temp=("Value", "max"),
    n_months=("Value", "count"),
)
```

## Quick Charts (`plotly.express`)

```python
import plotly.express as px
```

```python
# Line chart (time series)
fig = px.line(annual, x="year", y="Value", title="Annual Average Temperature")
fig.show()

# Bar chart
fig = px.bar(summary, x="decade", y="mean_temp", title="Average Temperature by Decade")
fig.show()

# Scatter plot
fig = px.scatter(df, x="Value", y="Anomaly", color="decade", title="Temp vs. Anomaly")
fig.show()

# Histogram (distribution)
fig = px.histogram(df, x="Value", nbins=25, title="Temperature Distribution")
fig.show()

# Box plot (compare distributions)
fig = px.box(df, x="month", y="Value", title="Temperature by Month")
fig.show()
```

### Common Customizations

```python
fig.update_layout(
    xaxis_title="Year",
    yaxis_title="Temperature (°F)",
    template="plotly_white",
)
fig.show()
```
