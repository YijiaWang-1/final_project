# final_project
Final

## Data

The dataset contains 10,531,510 NYC 311 service requests created
between January 1, 2024 and November 9, 2026.

Download the data from the
[data-v1 release](https://github.com/YijiaWang-1/final_project/releases/tag/data-v1).

### Use the cleaned data

Download `requests_clean.rds` and place it in the project's `data` folder. 
Open `final_project.Rproj`, then run:

```r
requests_clean = readRDS("data/requests_clean.rds")
```

Original complaint types are retained in `complaint_type`.
Eight broader categories are provided in `request_group`.
No proportions are precomputed.

### Reproduce the cleaning

Download all 13 original CSV files from the same release.
Preserve their filenames and arrange the folders as follows:

```text
p8105_final/
├── P8105_fianl_data/
│   └── [13 original CSV files]
└── final_project/
    ├── final_project.Rproj
    ├── data_cleaning.Rmd
    └── data/
        └── requests_clean.rds
```

Open `final_project.Rproj` and run all chunks in
`data_cleaning.Rmd` from top to bottom.

The script requires `tidyverse` and `lubridate`.
Knitting the report also requires `rmarkdown` and `knitr`.
Processing the full dataset requires substantial memory.

The cleaning code corresponding to this data version is available
[in the data-v1 tag](https://github.com/YijiaWang-1/final_project/blob/data-v1/data_cleaning.Rmd).

### Analysis notes

- Use `closure_analysis_eligible` for time-to-closure analyses.
- `complete_month` identifies requests created before November 2026.
- Compare matching months across years because 2026 is incomplete.
- Missing geographic information does not remove entire requests.
- ZIP-to-boundary matching requires further validation for maps.