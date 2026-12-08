# NYC / 311 — editorial website update

This bundle retains the original R analysis, cleaning scripts, map, figures, and report outputs. The homepage, navigation, and styling have been redesigned. The homepage map cover is a static SVG derived from the existing `nyc_311_map.html` polygon coordinates, per-ZIP fill colors and labels (not a new analysis). It is a decorative overview; the original interactive map includes full count information. If the dataset or map is regenerated, update the cover and homepage summary values to match the new output.

## Preview without R

Extract the entire folder and open `index.html` in a browser. Keep all directories together. Some browsers restrict local interactive content; if necessary use a local static web server. Leaflet basemap tiles require internet access. The included HTML files are updated versions of the existing rendered pages; their widget data is unchanged.

## Update your existing RStudio project

1. Pull the latest commits. Back up or commit your current local work before copying files.
2. Copy the following source files and assets into your existing project root: `index.Rmd`, `_site.yml`, `styles.css`, `site-ui.js`, `_site-footer.html`, `images/nyc311-zip-cover.svg`. Preserve the `images` folder path.
3. Copy the five updated generated pages (`index.html`, `spatial_analysis.html`, `temporal_analysis.html`, `data_sources.html`, `proposal.html`) if you want to preview immediately without rerunning the analysis. Keep all original `site_libs`, `_files` and `nyc_311_map.html` assets.
4. To rebuild the homepage in RStudio, open the project and run `rmarkdown::render_site(input = "index.Rmd")`. The home page uses existing figures and the map cover; it does not rerun statistical analysis.
5. To rebuild the full site, install the original dependencies and restore the original data described in README.md. Run `rmarkdown::render_site()`. **Note:** `data_cleaning.Rmd` may also render and needs original raw CSVs at the documented location; individual page renders are preferable if the data are not present. Make sure the generated map and figures have not been changed or removed.
6. Review changes with `git status` and `git diff`, commit, push, and inspect the deployed GitHub Pages site.

## Scope and limitations

- Original analysis Rmd files are unchanged. The page code-fold controls only hide source code from the default reading view; outputs and charts remain in the document. The report and screencast were not in the provided archive; add their real links when completed. Complaints and Closure link to the existing Spatial Analysis sections, not new independent analyses.
- No additional data modeling was performed. No R runtime or full source data was available here. Existing HTML was updated without a new R knit; the homepage source was checked with Pandoc. Static browser previews were made with local assets inlined. Full live widget and deployed-page behavior still need verification in a regular browser.
