---
title: "How to Install Anaconda"
group_order: 6
group: "Python"
order: 1
draft: 0
---

Anaconda is a free package that installs Python, JupyterLab (the notebook environment used in this course), and the data science libraries we use. Install it once, and you can open and run every course notebook on your own computer.

**Before you start:** the Anaconda installer is about 1 GB, and the full install takes several gigabytes of free disk space. Avoid installing into a folder that is synced by OneDrive or iCloud.

## Step 1: Download the installer

Go to [anaconda.com/download](https://www.anaconda.com/download) and click the download button for your computer.

* **Mac:** Check which chip your Mac has (Apple menu > About This Mac). Choose **Apple Silicon** for M1, M2, M3, or newer chips, or **Intel** for older Macs.
* **Windows:** Choose the **64-bit Graphical Installer** (this is the right choice for most computers).

## Step 2: Run the installer

* Accept the default options.
* On Windows, keep **Just Me** selected.
* Leave **Add Anaconda to my PATH** unchecked. You will use **Anaconda Prompt** instead.

## Step 3: Open Anaconda Navigator

* **Mac:** open Launchpad or the Applications folder, then open **Anaconda-Navigator**.
* **Windows:** open the Start menu and search for **Anaconda Navigator**.

Give it a minute to load.

## Step 4: Launch JupyterLab

In Anaconda Navigator, click **Launch** under **JupyterLab**. A browser tab opens. Use the file browser on the left to find your course folder, and double-click a `.ipynb` file to open it.

## Step 5: Install Plotly (one time)

Plotly is not included in the default install, so you'll add it from the command line:

* **Mac:** open the **Terminal** app.
* **Windows:** open **Anaconda Prompt** from the Start menu.

Type the following and press Enter:

```
pip install plotly nbformat
```

Wait until you see a message that says the packages were successfully installed.

## Step 6: Test your setup

In JupyterLab, choose **File > New > Notebook** and select the **Python 3** kernel. Paste this into the first cell and press **Shift + Enter**:

```python
import pandas as pd
import plotly
print("pandas", pd.__version__)
print("plotly", plotly.__version__)
```

If you see two version numbers, your setup is ready.

## Troubleshooting

* **`pip` is not recognized (Windows):** use **Anaconda Prompt**, not Command Prompt or PowerShell.
* **"Mime type rendering requires nbformat" when a Plotly chart runs:** run `pip install nbformat` in the terminal, then restart the notebook kernel (**Kernel > Restart Kernel**).
* **JupyterLab won't open:** close Anaconda Navigator completely and open it again.
