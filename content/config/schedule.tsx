// MSER 521: Visualizing and Communicating Data — Spring 2027
// Edit weeks and meetings below. Legacy module.meetings is derived at export.
// Proposed assignment dates and resources needing revision are draft milestones.

type ScheduleActivity = {
  title: string;
  url?: string;
  colabUrl?: string;
  draft?: number;
};

type ScheduleReading = {
  citation: string;
  url?: string;
};

type ScheduleAssignment = {
  status?: string;
  titleShort: string;
  title: string;
  url?: string;
  draft?: number;
};

type ScheduleMeeting = {
  isoDate?: string;
  date: string;
  type?: string;
  topic: string;
  description?: string;
  activities?: ScheduleActivity[];
  readings?: ScheduleReading[];
  optionalReadings?: ScheduleReading[];
  datasets?: string[];
  milestones?: ScheduleAssignment[];
  holiday?: boolean;
  assigned?: ScheduleAssignment;
  due?: ScheduleAssignment;
};

type ScheduleWeek = {
  id: string;
  number: number | null;
  title: string;
  dateRange: string;
  startDate: string;
  endDate: string;
  meetings: ScheduleMeeting[];
};

type ScheduleModule = {
  id: number;
  title: string;
  short?: string;
  description: string;
  weeks: ScheduleWeek[];
};

const modules: ScheduleModule[] = [
  {
    "id": 1,
    "title": "Science, Data Literacy and Visual Exploration",
    "short": "Science & data literacy",
    "description": "Connect scientific knowledge, public communication, data literacy and visual reasoning. Examine why evidence is collected and shared, who it is for, and how representations shape interpretation and decisions.",
    "weeks": [
      {
        "id": "week-01",
        "number": 1,
        "title": "Why Communicate Science and Data?",
        "dateRange": "Jan 12–14",
        "startDate": "2027-01-12",
        "endDate": "2027-01-14",
        "meetings": [
          {
            "isoDate": "2027-01-12",
            "date": "Tu, Jan 12",
            "type": "lecture",
            "topic": "Why communicate science and data",
            "description": "Introductions and the syllabus. A warm-up shows one low-stakes dataset framed two ways and asks what changed and who chose it. The course's main idea: a chart is an argument made for an audience. No reading is due.",
            "activities": [
              {
                "title": "Week 1 Lecture & Activity Guide: Why Communicate Science and Data?",
                "url": "/activities/module1-week1/",
                "draft": 0
              },
              {
                "title": "Syllabus",
                "url": "/syllabus/",
                "draft": 0
              }
            ]
          },
          {
            "isoDate": "2027-01-14",
            "date": "Th, Jan 14",
            "type": "lab",
            "topic": "Lab 1: Critiquing charts in the wild",
            "description": "No software. In small groups, critique published charts with a shared rubric: audience, message, data, encoding, honesty and what is left out. At least one chart is about license plate readers. This studio models Homework 1.",
            "readings": [
              {
                "citation": "Druckman, J. N., Ellenbogen, K. M., Scheufele, D. A., & Yanovitzky, I. (2025). An Agenda for Science Communication Research and Practice. PNAS, 122(27), e2400932122. Selected sections on the purposes and challenges of science communication.",
                "url": "https://www.pnas.org/doi/epdf/10.1073/pnas.2400932122"
              },
              {
                "citation": "Wilke, C. O. (2019). Fundamentals of Data Visualization. Ch. 1: Introduction.",
                "url": "https://clauswilke.com/dataviz/introduction.html"
              }
            ],
            "optionalReadings": [
              {
                "citation": "Thomas, G., & Durant, J. (1987). Why Should We Promote the Public Understanding of Science?",
                "url": "https://ocw.mit.edu/courses/sts-014-principles-and-practice-of-science-communication-spring-2006/9a2dfa5e9d69b2c0bd06b38606827f1c_durant_promote.pdf"
              },
              {
                "citation": "Wilke, C. O. (2019). Fundamentals of Data Visualization. Ch. 5: Directory of Visualizations (chart reference).",
                "url": "https://clauswilke.com/dataviz/directory-of-visualizations.html"
              }
            ],
            "activities": [
              {
                "title": "Lab 1: Critiquing Charts in the Wild",
                "url": "/assignments/lab01/",
                "draft": 0
              }
            ],
            "milestones": [
              {
                "status": "assigned",
                "titleShort": "Homework 1",
                "title": "Visualization Critique",
                "url": "/assignments/hw01/",
                "draft": 0
              }
            ],
            "assigned": {
              "status": "assigned",
              "titleShort": "Lab 1",
              "title": "Critiquing Charts in the Wild",
              "url": "/assignments/lab01/",
              "draft": 0
            }
          }
        ]
      },
      {
        "id": "week-02",
        "number": 2,
        "title": "From Data to Visual Representation",
        "dateRange": "Jan 19–21",
        "startDate": "2027-01-19",
        "endDate": "2027-01-21",
        "meetings": [
          {
            "isoDate": "2027-01-19",
            "date": "Tu, Jan 19",
            "type": "lecture",
            "topic": "What–Why–How: data, tasks, audiences and visual representations",
            "description": "Introduce data abstraction, variable types, schemas and analytical tasks. Distinguish analytical tasks from broader communication goals. In pairs, abstract an excerpt of the UNC Flock monthly search table: what one row stands for, what each column is, and which questions the table can and cannot answer.",
            "readings": [
              {
                "citation": "Munzner, T. Visualization Analysis and Design, Ch. 2: What: Data Abstraction (video, 27:34).",
                "url": "https://www.youtube.com/watch?v=tBWMOSrASkE"
              },
              {
                "citation": "Munzner, T. Visualization Analysis and Design, Ch. 3: Why: Task Abstraction (video, 14:21).",
                "url": "https://www.youtube.com/watch?v=pHljd-cgICY"
              },
              {
                "citation": "Wilke, C. O. (2019). Fundamentals of Data Visualization. Ch. 2: Visualizing Data: Mapping Data onto Aesthetics.",
                "url": "https://clauswilke.com/dataviz/aesthetic-mapping.html"
              }
            ],
            "optionalReadings": [
              {
                "citation": "Financial Times Visual Vocabulary (chart-selection reference).",
                "url": "https://ft-interactive.github.io/visual-vocabulary/"
              }
            ],
            "activities": [
              {
                "title": "Week 2 Lecture & Activity Guide: From Data to Visual Representation",
                "url": "/activities/module1-week2/",
                "draft": 0
              }
            ],
            "datasets": [
              "unc-flock-queries-by-agency-month.csv (printed excerpt)"
            ]
          },
          {
            "isoDate": "2027-01-21",
            "date": "Th, Jan 21",
            "type": "lab",
            "topic": "Lab 2: Drawing data by hand",
            "description": "Paper and markers only. Choose a printed extract of the UNC Flock search data or the NC data center data. Sketch three different charts for two audiences, and annotate what each sketch emphasizes and what it hides. Tuesday's lecture uses these sketches as cases.",
            "activities": [
              {
                "title": "Lab 2: Drawing Data by Hand",
                "url": "/assignments/lab02/",
                "draft": 0
              }
            ],
            "datasets": [
              "UNC Flock extract (printed)",
              "NC data center extract (printed)"
            ],
            "assigned": {
              "status": "assigned",
              "titleShort": "Lab 2",
              "title": "Drawing Data by Hand",
              "url": "/assignments/lab02/",
              "draft": 0
            },
            "due": {
              "status": "due",
              "titleShort": "Lab 1",
              "title": "Critiquing Charts in the Wild",
              "url": "/assignments/lab01/",
              "draft": 0
            }
          }
        ]
      },
      {
        "id": "week-03",
        "number": 3,
        "title": "Visual Integrity, Trust and Persuasion",
        "dateRange": "Jan 26–28",
        "startDate": "2027-01-26",
        "endDate": "2027-01-28",
        "meetings": [
          {
            "isoDate": "2027-01-26",
            "date": "Tu, Jan 26",
            "type": "lecture",
            "topic": "Visual integrity, trust and persuasion",
            "description": "Examine marks, channels, perception, scales, color and accessibility. Consider framing, trust, persuasion and politicization, including how an accurate chart can still mislead. Use Thursday's hand-drawn sketches as cases, and Tufte's classic examples to name the integrity failures: lie factor, broken scales, uneven intervals and area or 3D encoding.",
            "readings": [
              {
                "citation": "Lupia, A. (2013). Communicating Science in Politicized Environments. PNAS, 110(Suppl. 3), 14048–14054. Selected sections on trust, attention and persuasion.",
                "url": "https://doi.org/10.1073/pnas.1212726110"
              },
              {
                "citation": "Munzner, T. Visualization Analysis and Design, Ch. 5: Marks & Channels I (video, 12:36).",
                "url": "https://www.youtube.com/watch?v=xplSAMwlTmY"
              },
              {
                "citation": "Wilke, C. O. (2019). Fundamentals of Data Visualization. Ch. 3: Coordinate Systems and Axes.",
                "url": "https://clauswilke.com/dataviz/coordinate-systems-axes.html"
              }
            ],
            "optionalReadings": [
              {
                "citation": "Munzner, T. Visualization Analysis and Design, Ch. 5: Marks & Channels II (video, 16:53; technical reference).",
                "url": "https://www.youtube.com/watch?v=xP1J_FKx9JM"
              },
              {
                "citation": "Wilke, C. O. (2019). Fundamentals of Data Visualization. Ch. 4: Color Scales (technical reference).",
                "url": "https://clauswilke.com/dataviz/color-basics.html"
              },
              {
                "citation": "Healey, C. G. Perception in Visualization.",
                "url": "https://www.csc2.ncsu.edu/faculty/healey/PP/"
              }
            ],
            "activities": [
              {
                "title": "Week 3 Lecture & Activity Guide: Visual Integrity, Trust and Persuasion",
                "url": "/activities/module1-week3/",
                "draft": 0
              }
            ],
            "due": {
              "status": "due",
              "titleShort": "Lab 2",
              "title": "Drawing Data by Hand",
              "url": "/assignments/lab02/",
              "draft": 0
            }
          },
          {
            "isoDate": "2027-01-28",
            "date": "Th, Jan 28",
            "type": "lab",
            "topic": "Lab 3: Introduction to Tableau",
            "description": "First half: core Tableau moves with the Superstore sample data, including connecting data, dimensions and measures, bar and line charts, sorting, filtering and color. Second half, \"You try with Flock\": repeat the same moves on the UNC Flock monthly search table and rebuild one chart idea from your sketches.",
            "activities": [
              {
                "title": "Lab 3: Introduction to Tableau",
                "url": "/assignments/lab03/",
                "draft": 0
              }
            ],
            "datasets": [
              "Superstore Sales",
              "unc-flock-queries-by-agency-month.csv",
              "unc-flock-networks.csv"
            ],
            "assigned": {
              "status": "assigned",
              "titleShort": "Lab 3",
              "title": "Introduction to Tableau",
              "url": "/assignments/lab03/",
              "draft": 0
            },
            "milestones": [
              {
                "status": "due",
                "titleShort": "Homework 1",
                "title": "Visualization Critique",
                "url": "/assignments/hw01/",
                "draft": 0
              }
            ],
            "due": {
              "status": "due",
              "titleShort": "Homework 1",
              "title": "Visualization Critique",
              "url": "/assignments/hw01/",
              "draft": 0
            }
          }
        ]
      },
      {
        "id": "week-04",
        "number": 4,
        "title": "Critical Data Studies",
        "dateRange": "Feb 2–4",
        "startDate": "2027-02-02",
        "endDate": "2027-02-04",
        "meetings": [
          {
            "isoDate": "2027-02-02",
            "date": "Tu, Feb 2",
            "type": "lecture",
            "topic": "Critical data studies: what counts as data",
            "description": "Open with a Homework 1 share-out. Then ask what counts as data, who decided the categories, and what is missing. Use the UNC Flock data notes as the case: audit windows that differ by campus, a file cut off at Excel's row limit, redacted search IDs, crowd-sourced camera locations, and searches that cannot be linked to cameras.",
            "readings": [
              {
                "citation": "Gitelman, L., & Jackson, V. (2013). Introduction: Raw Data Is an Oxymoron. MIT Press.",
                "url": "https://dsl.lsu.edu/nehtextualdata/wp-content/uploads/2017/11/RawData.pdf"
              }
            ],
            "optionalReadings": [
              {
                "citation": "Munzner, T. Visualization Analysis and Design, Ch. 11: Interactive Views (video, 25:39; technical reference).",
                "url": "https://www.youtube.com/watch?v=dHSYXZMY96s"
              },
              {
                "citation": "Munzner, T. Visualization Analysis and Design, Ch. 13: Reduce: Aggregation & Filtering (video, 24:40; technical reference).",
                "url": "https://www.youtube.com/watch?v=3KjGpVo6JDU"
              },
              {
                "citation": "D'Ignazio, C., & Klein, L. (2020). Data Feminism, Ch. 6: The Numbers Don't Speak for Themselves (short selected excerpt; optional bridge).",
                "url": "https://direct.mit.edu/books/book/4660/chapter/213291/The-Numbers-Don-t-Speak-for-Themselves"
              },
              {
                "citation": "Kitchin, R. (2014). The Data Revolution, Ch. 1: Conceptualising Data.",
                "url": "https://drive.google.com/file/d/1WkUeYB0mpsoURsy3B8RIYXzG5kqNl1Z2/view?usp=sharing"
              }
            ],
            "activities": [
              {
                "title": "Week 4 Lecture & Activity Guide: Critical Data Studies",
                "url": "/activities/module1-week4/",
                "draft": 0
              },
              {
                "title": "Raw Data Discussion",
                "url": "/activities/data01",
                "draft": 0
              }
            ],
            "datasets": [
              "UNC Flock data README"
            ],
            "due": {
              "status": "due",
              "titleShort": "Lab 3",
              "title": "Introduction to Tableau",
              "url": "/assignments/lab03/",
              "draft": 0
            }
          },
          {
            "isoDate": "2027-02-04",
            "date": "Th, Feb 4",
            "type": "lab",
            "topic": "Lab 4: Fix it, then frame it",
            "description": "Part 1: rebuild one of Tufte's classic flawed charts in Tableau and fix each named problem. Part 2: fix a deliberately flawed chart of NC data center growth, then reframe it for an assigned audience. Write a short design rationale, and finish with a gallery walk grouped by audience.",
            "activities": [
              {
                "title": "Lab 4: Fix It, Then Frame It",
                "url": "/assignments/lab04/",
                "draft": 1
              }
            ],
            "datasets": [
              "Tufte chart CSVs",
              "NC data center sites"
            ],
            "milestones": [
              {
                "status": "assigned",
                "titleShort": "Homework 2",
                "title": "Visualization Redesign",
                "url": "/assignments/hw02/",
                "draft": 0
              }
            ],
            "assigned": {
              "status": "assigned",
              "titleShort": "Homework 2",
              "title": "Visualization Redesign",
              "url": "/assignments/hw02/",
              "draft": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": 2,
    "title": "Data Wrangling with Python",
    "short": "Python",
    "description": "Develop computational skills for purpose-driven data preparation, transformation and reproducible analytical workflows.",
    "weeks": [
      {
        "id": "week-05",
        "number": 5,
        "title": "Getting Started with Python",
        "dateRange": "Feb 9–11",
        "startDate": "2027-02-09",
        "endDate": "2027-02-11",
        "meetings": [
          {
            "isoDate": "2027-02-09",
            "date": "Tu, Feb 9",
            "type": "lecture",
            "topic": "Variables, types, operators, functions",
            "description": "Applied exercise: temperature and unit conversions. Introduce variables, numeric and string types, operators and functions through small environmental data examples, and set up computational notebooks. Ask what a unit conversion reveals or obscures for a reader.",
            "readings": [
              {
                "citation": "Severance, C. Python for Everybody, Ch. 2: Variables, expressions, and statements.",
                "url": "https://www.py4e.com/html3/02-variables"
              },
              {
                "citation": "Severance, C. Python for Everybody, Ch. 4: Functions.",
                "url": "https://www.py4e.com/html3/04-functions"
              },
              {
                "citation": "Python Tutorial, Ch. 3: An Informal Introduction to Python (selected examples).",
                "url": "https://docs.python.org/3/tutorial/introduction.html"
              }
            ],
            "activities": [
              {
                "title": "01. Variables, Data Types & Conversions (.ipynb)",
                "url": "/downloads/activities/week05/01_variables_and_types.ipynb"
              },
              {
                "title": "02. Arithmetic Operators & Functions (.ipynb)",
                "url": "/downloads/activities/week05/02_operators_and_functions.ipynb"
              }
            ]
          },
          {
            "isoDate": "2027-02-11",
            "date": "Th, Feb 11",
            "type": "lab",
            "topic": "Lab 5: Lists, conditionals, loops",
            "description": "Applied exercise: summarizing and filtering monthly climate observations. Practice lists, conditionals and loops on the Maine temperature and precipitation files, and write a small reproducible notebook with code, output and explanatory Markdown.",
            "readings": [
              {
                "citation": "Severance, C. Python for Everybody, Ch. 8: Lists.",
                "url": "https://www.py4e.com/html3/08-lists"
              },
              {
                "citation": "Severance, C. Python for Everybody, Ch. 3: Conditional execution.",
                "url": "https://www.py4e.com/html3/03-conditional"
              },
              {
                "citation": "Severance, C. Python for Everybody, Ch. 5: Iteration.",
                "url": "https://www.py4e.com/html3/05-iterations"
              }
            ],
            "activities": [
              {
                "title": "03. Lists, Indexing & Slicing (.ipynb)",
                "url": "/downloads/activities/week05/03_lists_and_slicing.ipynb"
              },
              {
                "title": "04. Comparisons & Conditionals (.ipynb)",
                "url": "/downloads/activities/week05/04_conditionals.ipynb"
              },
              {
                "title": "05. For Loops, Accumulators & Filtering (.ipynb)",
                "url": "/downloads/activities/week05/05_loops_and_filtering.ipynb"
              },
              {
                "title": "06. Lab 5 (Graded): Maine Climate CSVs (.ipynb)",
                "url": "/downloads/activities/week05/06_lab05_maine_climate.ipynb"
              },
              {
                "title": "Dataset: ME_Avg_Temp.csv",
                "url": "/downloads/activities/week05/ME_Avg_Temp.csv"
              },
              {
                "title": "Dataset: ME_Precipitation.csv",
                "url": "/downloads/activities/week05/ME_Precipitation.csv"
              }
            ],
            "datasets": [
              "ME Avg Temp.csv",
              "ME Precipitation.csv"
            ]
          }
        ]
      },
      {
        "id": "week-06",
        "number": 6,
        "title": "Preparing Data for Analysis",
        "dateRange": "Feb 16–18",
        "startDate": "2027-02-16",
        "endDate": "2027-02-18",
        "meetings": [
          {
            "isoDate": "2027-02-16",
            "date": "Tu, Feb 16",
            "type": "lecture",
            "topic": "Dictionaries, structured records, DataFrames",
            "description": "Applied exercise: representing and importing tabular data. Introduce dictionaries as structured records, then pandas DataFrames, reading CSV files, column selection, filtering and data types. Make a first interactive chart with Plotly. Distinguish legitimate missing data from errors.",
            "activities": [
              {
                "title": "07. Dictionaries & Structured Records (.ipynb)",
                "url": "/downloads/activities/week06/07_dictionaries_and_records.ipynb"
              },
              {
                "title": "08. pandas: Loading, Selecting & Filtering Tables (.ipynb)",
                "url": "/downloads/activities/week06/08_pandas_loading_and_filtering.ipynb"
              }
            ],
            "readings": [
              {
                "citation": "Severance, C. Python for Everybody, Ch. 9: Dictionaries.",
                "url": "https://www.py4e.com/html3/09-dictionaries"
              },
              {
                "citation": "pandas Getting Started Tutorials: What kind of data does pandas handle?; How do I read and write tabular data?; How do I select a subset of a DataFrame?.",
                "url": "https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html"
              },
              {
                "citation": "pandas Getting Started Tutorials: How to create new columns derived from existing columns.",
                "url": "https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html"
              },
              {
                "citation": "pandas Getting Started Tutorials: How to combine data from multiple tables; How to handle time series data with ease.",
                "url": "https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html"
              }
            ],
            "optionalReadings": [
              {
                "citation": "Crawford, K. (2017). The Trouble with Bias (video).",
                "url": "https://www.youtube.com/watch?v=fMym_BKWQzk"
              }
            ]
          },
          {
            "isoDate": "2027-02-18",
            "date": "Th, Feb 18",
            "type": "lab",
            "topic": "Lab 6: pandas, filtering, derived columns, missing values",
            "description": "Applied exercise: cleaning Maine climate data. Skip descriptive metadata rows, parse YYYYMM month codes, filter rows, derive seasonal categories, and check for missing-value codes such as -99.9. Visualize the cleaned data with Plotly and Seaborn, and document each cleaning decision.",
            "activities": [
              {
                "title": "09. Derived Columns, Missing Values & Plotting (.ipynb)",
                "url": "/downloads/activities/week06/09_pandas_derived_columns_missing_values.ipynb"
              },
              {
                "title": "Visualization Examples 01: Amounts (.ipynb)",
                "url": "/downloads/activities/visualization_examples/01_amounts.ipynb"
              },
              {
                "title": "Visualization Examples 02: Distributions (.ipynb)",
                "url": "/downloads/activities/visualization_examples/02_distributions.ipynb"
              },
              {
                "title": "Visualization Examples 03: Proportions (.ipynb)",
                "url": "/downloads/activities/visualization_examples/03_proportions.ipynb"
              },
              {
                "title": "Visualization Examples 04: x-y Relationships (.ipynb)",
                "url": "/downloads/activities/visualization_examples/04_xy_relationships.ipynb"
              },
              {
                "title": "Visualization Examples 05: Geospatial (.ipynb)",
                "url": "/downloads/activities/visualization_examples/05_geospatial.ipynb"
              },
              {
                "title": "Visualization Examples 06: Uncertainty (.ipynb)",
                "url": "/downloads/activities/visualization_examples/06_uncertainty.ipynb"
              },
              {
                "title": "10. Lab 6 (Graded): Cleaning & Exploring Maine Climate Data (.ipynb)",
                "url": "/downloads/activities/week06/10_lab06_maine_climate_cleaning.ipynb"
              },
              {
                "title": "Dataset: ME_Avg_Temp.csv",
                "url": "/downloads/activities/week06/ME_Avg_Temp.csv"
              },
              {
                "title": "Dataset: ME_Precipitation.csv",
                "url": "/downloads/activities/week06/ME_Precipitation.csv"
              }
            ],
            "datasets": [
              "ME Avg Temp.csv",
              "ME Precipitation.csv"
            ]
          }
        ]
      },
      {
        "id": "week-07",
        "number": 7,
        "title": "Restructuring Data for Visualization",
        "dateRange": "Feb 23–25",
        "startDate": "2027-02-23",
        "endDate": "2027-02-25",
        "meetings": [
          {
            "isoDate": "2027-02-23",
            "date": "Tu, Feb 23",
            "type": "lecture",
            "topic": "Grouping, aggregation, joining",
            "description": "Applied exercise: constructing seasonal and annual summaries. Use group-by operations, aggregation functions and joins to combine temperature and precipitation by month and summarize them by season and year. Document transformation decisions and what each summary emphasizes or leaves out.",
            "readings": [
              {
                "citation": "pandas Getting Started Tutorials: How to calculate summary statistics; How to combine data from multiple tables.",
                "url": "https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html"
              },
              {
                "citation": "Plotly Express in Python (overview and chart examples).",
                "url": "https://plotly.com/python/plotly-express/"
              }
            ],
            "activities": [
              {
                "title": "11. Grouping & Aggregation",
                "url": "/downloads/activities/week07/11_pandas_groupby_and_aggregation.ipynb",
                "colabUrl": "https://colab.research.google.com/github/mser521/spring2027/blob/main/public/downloads/activities/week07/11_pandas_groupby_and_aggregation.ipynb"
              },
              {
                "title": "12. Joining & Combining Tables",
                "url": "/downloads/activities/week07/12_pandas_joining_tables.ipynb",
                "colabUrl": "https://colab.research.google.com/github/mser521/spring2027/blob/main/public/downloads/activities/week07/12_pandas_joining_tables.ipynb"
              },
              {
                "title": "Dataset: ME_Avg_Temp.csv",
                "url": "/downloads/activities/week07/ME_Avg_Temp.csv"
              },
              {
                "title": "Dataset: ME_Precipitation.csv",
                "url": "/downloads/activities/week07/ME_Precipitation.csv"
              }
            ],
            "datasets": [
              "ME Avg Temp.csv",
              "ME Precipitation.csv"
            ]
          },
          {
            "isoDate": "2027-02-25",
            "date": "Th, Feb 25",
            "type": "lab",
            "topic": "Lab 7: Reshaping and exporting data",
            "description": "Applied exercise: preparing sea level projections for visualization. Import NOAA's 2022 sea level rise scenarios for three Maine tide gauges from the Future-Total worksheet, reshape year columns into a year field, filter scenarios and percentiles, align the observed tide gauge record to the same baseline, and export a tidy file for Plotly Express or Tableau. Preserve units and projection baselines; document each transformation.",
            "readings": [
              {
                "citation": "pandas Getting Started Tutorials: How to reshape the layout of tables.",
                "url": "https://pandas.pydata.org/docs/getting_started/intro_tutorials/07_reshape_table_layout.html"
              },
              {
                "citation": "Wickham, H. (2014). Tidy Data. Journal of Statistical Software, 59(10).",
                "url": "https://www.jstatsoft.org/article/view/v059i10"
              },
              {
                "citation": "NOAA (2022). Application Guide for the 2022 Sea Level Rise Technical Report (Sections 1-3).",
                "url": "https://cdn.oceanservice.noaa.gov/oceanserviceprod/hazards/sealevelrise/noaa-nos-techrpt02-global-regional-SLR-scenarios-US-application-guide.pdf"
              }
            ],
            "activities": [
              {
                "title": "13. Reading Excel & Reshaping Tables",
                "url": "/downloads/activities/week07/13_pandas_excel_and_reshaping.ipynb",
                "colabUrl": "https://colab.research.google.com/github/mser521/spring2027/blob/main/public/downloads/activities/week07/13_pandas_excel_and_reshaping.ipynb"
              },
              {
                "title": "14. Lab 7 (Graded): Maine Sea Level Reshaping",
                "url": "/downloads/activities/week07/14_lab07_maine_sealevel_reshaping.ipynb",
                "colabUrl": "https://colab.research.google.com/github/mser521/spring2027/blob/main/public/downloads/activities/week07/14_lab07_maine_sealevel_reshaping.ipynb"
              },
              {
                "title": "Dataset: ME_Sealevel_Data.xlsx",
                "url": "/downloads/activities/week07/ME_Sealevel_Data.xlsx"
              },
              {
                "title": "Dataset: ME_Avg_Temp.csv",
                "url": "/downloads/activities/week07/ME_Avg_Temp.csv"
              }
            ],
            "datasets": [
              "ME Sealevel Data.xlsx"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": 3,
    "title": "Applied Quantitative Data Analysis",
    "short": "Quantitative analysis",
    "description": "Apply prerequisite statistics knowledge to real environmental questions, emphasizing interpretation, visualization and defensible claims rather than mathematical derivations.",
    "weeks": [
      {
        "id": "week-08",
        "number": 8,
        "title": "Comparing Distributions and Indicators",
        "dateRange": "Mar 2–4",
        "startDate": "2027-03-02",
        "endDate": "2027-03-04",
        "meetings": [
          {
            "isoDate": "2027-03-02",
            "date": "Tu, Mar 2",
            "type": "lecture",
            "topic": "Exploratory data analysis and meaningful comparisons",
            "description": "Review distributions, variability, outliers and group comparisons. Discuss rates, normalization, sample sizes and uncertainty when comparing environmental indicators. Ask who needs the comparison and what a rate or average can and cannot support.",
            "readings": [
              {
                "citation": "Wilke, C. O. (2019). Fundamentals of Data Visualization. Ch. 5: Directory of Visualizations (focus on distributions and proportions).",
                "url": "https://clauswilke.com/dataviz/directory-of-visualizations.html"
              },
              {
                "citation": "Plotly Python graphing library: statistical charts (histograms, box plots and error bars).",
                "url": "https://plotly.com/python/"
              }
            ],
            "milestones": [
              {
                "status": "due",
                "titleShort": "Homework 2",
                "title": "Visualization Redesign",
                "url": "/assignments/hw02/",
                "draft": 0
              },
              {
                "status": "assigned",
                "titleShort": "Homework 3",
                "title": "Quantitative Investigation",
                "url": "/assignments/hw03/",
                "draft": 0
              }
            ],
            "due": {
              "status": "due",
              "titleShort": "Homework 2",
              "title": "Visualization Redesign",
              "url": "/assignments/hw02/",
              "draft": 0
            },
            "assigned": {
              "status": "assigned",
              "titleShort": "Homework 3",
              "title": "Quantitative Investigation",
              "url": "/assignments/hw03/",
              "draft": 0
            }
          },
          {
            "isoDate": "2027-03-04",
            "date": "Th, Mar 4",
            "type": "lab",
            "topic": "Lab 8: Comparing seasonal climate patterns",
            "description": "Use pandas and Plotly Express to summarize monthly temperature and precipitation, compare seasonal distributions, and interpret patterns using appropriate denominators and uncertainty. Revisit the familiar ANOVA exercise without reteaching ANOVA.",
            "datasets": [
              "ME Avg Temp.csv",
              "ME Precipitation.csv",
              "ANOVA.R"
            ]
          }
        ]
      },
      {
        "id": "spring-break",
        "number": null,
        "title": "Spring Break",
        "dateRange": "Mar 9–11",
        "startDate": "2027-03-09",
        "endDate": "2027-03-11",
        "meetings": [
          {
            "isoDate": "2027-03-09",
            "date": "Tu, Mar 9",
            "type": "holiday",
            "topic": "Spring Break – No class",
            "description": "",
            "holiday": true
          },
          {
            "isoDate": "2027-03-11",
            "date": "Th, Mar 11",
            "type": "holiday",
            "topic": "Spring Break – No class",
            "description": "",
            "holiday": true
          }
        ]
      },
      {
        "id": "week-09",
        "number": 9,
        "title": "Trends, Relationships and Uncertainty",
        "dateRange": "Mar 16–18",
        "startDate": "2027-03-16",
        "endDate": "2027-03-18",
        "meetings": [
          {
            "isoDate": "2027-03-16",
            "date": "Tu, Mar 16",
            "type": "lecture",
            "topic": "Temporal trends, statistical relationships and communicating uncertainty",
            "description": "Review correlation versus causation, regression interpretation, observational trends and scenario-based projections. Distinguish uncertainty intervals from model scenarios and observed data from projections. Ask what assumptions shape the evidence and what a projection can accomplish for a decision-maker.",
            "readings": [
              {
                "citation": "Wilke, C. O. (2019). Fundamentals of Data Visualization. Ch. 12: Visualizing Associations Among Two or More Quantitative Variables.",
                "url": "https://clauswilke.com/dataviz/visualizing-associations.html"
              },
              {
                "citation": "Wilke, C. O. (2019). Fundamentals of Data Visualization. Ch. 16: Visualizing Uncertainty.",
                "url": "https://clauswilke.com/dataviz/visualizing-uncertainty.html"
              }
            ],
            "milestones": [
              {
                "status": "assigned",
                "titleShort": "Final Project",
                "title": "Audience-specific communication product integrating quantitative and qualitative evidence",
                "url": "/assignments/project/",
                "draft": 1
              }
            ],
            "assigned": {
              "status": "assigned",
              "titleShort": "Final Project",
              "title": "Audience-specific communication product integrating quantitative and qualitative evidence",
              "url": "/assignments/project/",
              "draft": 1
            }
          },
          {
            "isoDate": "2027-03-18",
            "date": "Th, Mar 18",
            "type": "lab",
            "topic": "Lab 9: Climate trends and sea level scenarios",
            "description": "Visualize long-term climate trends and relationships. Compare IPCC sea level projection scenarios using median and 17th/83rd percentile estimates; explain what the bands represent and what the data cannot establish.",
            "datasets": [
              "ME Avg Temp.csv",
              "ME Precipitation.csv",
              "ME Sealevel Data.xlsx"
            ],
            "milestones": [
              {
                "status": "assigned",
                "titleShort": "Project Proposal",
                "title": "Question, audience, purpose and preliminary data sources",
                "draft": 1
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": 4,
    "title": "Qualitative Data Analysis",
    "short": "Qualitative analysis",
    "description": "Interpret narrative and visual evidence, examine lived experiences and situated knowledge, and explore how qualitative and quantitative evidence can complement one another.",
    "weeks": [
      {
        "id": "week-10",
        "number": 10,
        "title": "Analyzing Community Narratives",
        "dateRange": "Mar 23–25",
        "startDate": "2027-03-23",
        "endDate": "2027-03-25",
        "meetings": [
          {
            "isoDate": "2027-03-23",
            "date": "Tu, Mar 23",
            "type": "lecture",
            "topic": "Qualitative evidence, coding and thematic analysis",
            "description": "Distinguish qualitative data from quantitative indicators; practice moving from excerpts to descriptive codes and defensible themes. Discuss context, ethics, reflexivity and the limits of generalization. Ask whose perspectives the evidence includes and what a theme reveals or obscures.",
            "readings": [
              {
                "citation": "Braun, V., & Clarke, V. Thematic Analysis: Online Resources (selected process and coding examples).",
                "url": "https://study.sagepub.com/thematicanalysis"
              },
              {
                "citation": "Fan, F. T., & Chen, S. L. (2019). Citizen, Science, and Citizen Science. East Asian Science, Technology and Society, 13(2), 181–193.",
                "url": "https://www.tandfonline.com/doi/full/10.1215/18752160-7542643"
              }
            ],
            "optionalReadings": [
              {
                "citation": "Van Wart, S. J., Lanouette, K., & Parikh, T. S. (2020). Scripts and Counterscripts in Community-Based Data Science. Journal of the Learning Sciences.",
                "url": "https://www.researchgate.net/profile/Kathryn-Lanouette/publication/337550012_Scripts_and_Counterscripts_in_Community-Based_Data_Science_Participatory_Digital_Mapping_and_the_Pursuit_of_a_Third_Space/links/5de1bc73299bf10bc3314696/Scripts-and-Counterscripts-in-Community-Based-Data-Science-Participatory-Digital-Mapping-and-the-Pursuit-of-a-Third-Space.pdf"
              }
            ],
            "milestones": [
              {
                "status": "due",
                "titleShort": "Homework 3",
                "title": "Quantitative Investigation",
                "url": "/assignments/hw03/",
                "draft": 0
              },
              {
                "status": "assigned",
                "titleShort": "Homework 4",
                "title": "Qualitative Investigation",
                "url": "/assignments/hw04/",
                "draft": 0
              }
            ],
            "due": {
              "status": "due",
              "titleShort": "Homework 3",
              "title": "Quantitative Investigation",
              "url": "/assignments/hw03/",
              "draft": 0
            },
            "assigned": {
              "status": "assigned",
              "titleShort": "Homework 4",
              "title": "Qualitative Investigation",
              "url": "/assignments/hw04/",
              "draft": 0
            }
          },
          {
            "isoDate": "2027-03-25",
            "date": "Th, Mar 25",
            "type": "lab",
            "topic": "Lab 10: Coding Helene oral histories",
            "description": "Work with selected, appropriately permitted community interview excerpts. Develop and compare codes, construct themes, select supporting quotations and discuss what the narratives reveal that quantitative records may not.",
            "activities": [
              {
                "title": "Come Hell or High Water – Oral Histories & Audio",
                "url": "https://helenehistory.omeka.net/collections/show/8",
                "draft": 0
              }
            ]
          }
        ]
      },
      {
        "id": "week-11",
        "number": 11,
        "title": "Visual Evidence and Mixed Methods",
        "dateRange": "Mar 30–Apr 1",
        "startDate": "2027-03-30",
        "endDate": "2027-04-01",
        "meetings": [
          {
            "isoDate": "2027-03-30",
            "date": "Tu, Mar 30",
            "type": "lecture",
            "topic": "Photography, representation and mixed-methods evidence",
            "description": "Analyze what photographs, captions and contextual information reveal and omit. Examine the ethics of representing people and places, and consider how multiple forms of evidence interact. Return to the course questions about audience, evidence and the limits of a representation.",
            "readings": [
              {
                "citation": "D'Ignazio, C., & Klein, L. (2020). Data Feminism, Ch. 6: The Numbers Don't Speak for Themselves.",
                "url": "https://direct.mit.edu/books/book/4660/chapter/213291/The-Numbers-Don-t-Speak-for-Themselves"
              },
              {
                "citation": "Gill, S. L. (2024). About Research – Qualitative Data Collection: Photo Elicitation. Journal of Human Lactation, 40(4).",
                "url": "https://doi.org/10.1177/08903344241273863"
              }
            ],
            "milestones": [
              {
                "status": "due",
                "titleShort": "Project Proposal",
                "title": "Question, audience, purpose and preliminary data sources",
                "draft": 1
              }
            ]
          },
          {
            "isoDate": "2027-04-01",
            "date": "Th, Apr 1",
            "type": "lab",
            "topic": "Lab 11: Constructing a mixed-methods visual narrative",
            "description": "Analyze selected archival photographs and community accounts. Create an annotated visual narrative or thematic display integrating a relevant quantitative indicator. Attend to permissions, source context and distinctions between illustration and evidence.",
            "activities": [
              {
                "title": "Come Hell or High Water Community Memory Project",
                "url": "https://helenehistory.omeka.net/",
                "draft": 0
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": 5,
    "title": "Visual Communication and Storytelling",
    "short": "Visual storytelling",
    "description": "Translate evidence into clear, accurate, audience-appropriate communication through narrative, visual design, public engagement and iterative feedback.",
    "weeks": [
      {
        "id": "week-12",
        "number": 12,
        "title": "Science Communication and Audience Strategy",
        "dateRange": "Apr 6–8",
        "startDate": "2027-04-06",
        "endDate": "2027-04-08",
        "meetings": [
          {
            "isoDate": "2027-04-06",
            "date": "Tu, Apr 6",
            "type": "lecture",
            "topic": "Communicating science: audience, trust, framing and purpose",
            "description": "Revisit Druckman and colleagues (Week 1) and Lupia (Week 3) as foundations for an applied communication strategy. Examine audience knowledge, values, trust and goals. Compare informing, engaging and persuading; distinguish ethical framing from misleading claims.",
            "readings": [
              {
                "citation": "Druckman, J. N., Ellenbogen, K. M., Scheufele, D. A., & Yanovitzky, I. (2025). An Agenda for Science Communication Research and Practice. PNAS, 122(27), e2400932122. Revisit selected sections for project communication strategy.",
                "url": "https://www.pnas.org/doi/epdf/10.1073/pnas.2400932122"
              },
              {
                "citation": "Lupia, A. (2013). Communicating Science in Politicized Environments. PNAS, 110(Suppl. 3), 14048–14054. Revisit selected sections on trust and persuasion.",
                "url": "https://doi.org/10.1073/pnas.1212726110"
              }
            ],
            "optionalReadings": [
              {
                "citation": "Thomas, G., & Durant, J. (1987). Why Should We Promote the Public Understanding of Science?",
                "url": "https://ocw.mit.edu/courses/sts-014-principles-and-practice-of-science-communication-spring-2006/9a2dfa5e9d69b2c0bd06b38606827f1c_durant_promote.pdf"
              },
              {
                "citation": "Tyson, A., Funk, C., & Kennedy, B. (2023). What the Data Says About Americans' Views of Climate Change. Pew Research Center.",
                "url": "https://www.pewresearch.org/short-reads/2023/08/09/what-the-data-says-about-americans-views-of-climate-change/"
              }
            ],
            "activities": [
              {
                "title": "Science Communication Discussion Questions",
                "url": "/activities/communication01/",
                "draft": 0
              },
              {
                "title": "Politicized Science Communication Activity",
                "url": "/activities/communication02/",
                "draft": 0
              }
            ],
            "milestones": [
              {
                "status": "due",
                "titleShort": "Homework 4",
                "title": "Qualitative Investigation",
                "url": "/assignments/hw04/",
                "draft": 0
              },
              {
                "status": "assigned",
                "titleShort": "Homework 5",
                "title": "Communication Strategy",
                "url": "/assignments/hw05/",
                "draft": 0
              }
            ],
            "due": {
              "status": "due",
              "titleShort": "Homework 4",
              "title": "Qualitative Investigation",
              "url": "/assignments/hw04/",
              "draft": 0
            },
            "assigned": {
              "status": "assigned",
              "titleShort": "Homework 5",
              "title": "Communication Strategy",
              "url": "/assignments/hw05/",
              "draft": 0
            }
          },
          {
            "isoDate": "2027-04-08",
            "date": "Th, Apr 8",
            "type": "lab",
            "topic": "Workshop: Designing a communication strategy",
            "description": "Analyze an environmental communication campaign, identify its audience and goals, and create a communication plan for the final project. Select a format suited to the audience rather than defaulting to a website."
          }
        ]
      },
      {
        "id": "week-13",
        "number": 13,
        "title": "Visual Design and Narrative",
        "dateRange": "Apr 13–15",
        "startDate": "2027-04-13",
        "endDate": "2027-04-15",
        "meetings": [
          {
            "isoDate": "2027-04-13",
            "date": "Tu, Apr 13",
            "type": "lecture",
            "topic": "Narrative visualization, visual hierarchy and presentation design",
            "description": "Translate analytical findings into a focused narrative. Use visual hierarchy, annotations, accessible design, slide structure and consistent graphical choices to guide attention and communicate evidence. Ask what the narrative emphasizes, what it leaves out, and what it can accomplish for the audience.",
            "readings": [
              {
                "citation": "Norman, D. A. (1994). Things That Make Us Smart. Ch. 3: The Power of Representation.",
                "url": "https://hci.ucsd.edu/220/representation.pdf"
              },
              {
                "citation": "Segel, E., & Heer, J. (2010). Narrative Visualization: Telling Stories with Data. IEEE Transactions on Visualization and Computer Graphics, 16(6), 1139–1148.",
                "url": "https://cpb-us-e1.wpmucdn.com/sites.northwestern.edu/dist/3/3481/files/2015/02/Narrative_Visualization.pdf"
              }
            ],
            "optionalReadings": [
              {
                "citation": "Knaflic, C. N. Storytelling with Data: teaching examples and chapter resources (especially focusing attention).",
                "url": "https://www.storytellingwithdata.com/book/downloads"
              }
            ],
            "activities": [
              {
                "title": "Narrative Visualization & Storytelling",
                "url": "/resources/narrative-visualization",
                "draft": 0
              }
            ],
            "milestones": [
              {
                "status": "due",
                "titleShort": "Homework 5",
                "title": "Communication Strategy",
                "url": "/assignments/hw05/",
                "draft": 0
              }
            ],
            "due": {
              "status": "due",
              "titleShort": "Homework 5",
              "title": "Communication Strategy",
              "url": "/assignments/hw05/",
              "draft": 0
            }
          },
          {
            "isoDate": "2027-04-15",
            "date": "Th, Apr 15",
            "type": "lab",
            "topic": "Workshop: Presentation development and visual redesign",
            "description": "Develop an audience-specific narrative and presentation with accurate visualizations, a clear argument, source attribution and appropriate uncertainty. Critique draft slides in pairs."
          }
        ]
      },
      {
        "id": "week-14",
        "number": 14,
        "title": "Public Engagement and Iterative Refinement",
        "dateRange": "Apr 20–22",
        "startDate": "2027-04-20",
        "endDate": "2027-04-22",
        "meetings": [
          {
            "isoDate": "2027-04-20",
            "date": "Tu, Apr 20",
            "type": "holiday",
            "topic": "Undergraduate Research Symposium – No class",
            "description": "Independent project development and preparation for Thursday's workshop.",
            "holiday": true
          },
          {
            "isoDate": "2027-04-22",
            "date": "Th, Apr 22",
            "type": "lab",
            "topic": "Workshop: Presentation rehearsal and peer feedback",
            "description": "Examine communication as dialogue. Rehearse final presentations, solicit audience feedback on clarity, credibility and design, and revise the communication product. Ask what the presentation can accomplish and what remains outside its reach.",
            "readings": [
              {
                "citation": "Reincke, C. M., Bredenoord, A. L., & van Mil, M. H. (2020). From Deficit to Dialogue in Science Communication. EMBO Reports, 21(9), e51278.",
                "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7506985/"
              }
            ],
            "optionalReadings": [
              {
                "citation": "Stilgoe, J., Lock, S. J., & Wilsdon, J. (2014). Why Should We Promote Public Engagement with Science? Public Understanding of Science, 23(1), 4–15.",
                "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5753839/"
              }
            ]
          }
        ]
      },
      {
        "id": "final-presentations",
        "number": null,
        "title": "Final Presentations",
        "dateRange": "Apr 27",
        "startDate": "2027-04-27",
        "endDate": "2027-04-27",
        "meetings": [
          {
            "isoDate": "2027-04-27",
            "date": "Tu, Apr 27",
            "type": "presentation",
            "topic": "Final Project Presentations",
            "description": "Present an audience-specific, evidence-based communication product integrating quantitative and qualitative evidence. Explain key findings, design choices and limitations.",
            "milestones": [
              {
                "status": "due",
                "titleShort": "Final Project",
                "title": "Audience-specific communication product integrating quantitative and qualitative evidence",
                "url": "/assignments/project/",
                "draft": 1
              }
            ],
            "due": {
              "status": "due",
              "titleShort": "Final Project",
              "title": "Audience-specific communication product integrating quantitative and qualitative evidence",
              "url": "/assignments/project/",
              "draft": 1
            }
          }
        ]
      }
    ]
  }
];

export const baseTopics: {
  id: number;
  title: string;
  short?: string;
  description: string;
  weeks: ScheduleWeek[];
  meetings: ScheduleMeeting[];
}[] = modules.map((module) => ({
  id: module.id,
  title: module.title,
  short: module.short,
  description: module.description,
  weeks: module.weeks,
  meetings: module.weeks.flatMap((week): ScheduleMeeting[] => week.meetings),
}));
