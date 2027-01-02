# Changelog

Every commit to this repository, newest first. [Bahasa Indonesia](CHANGELOG.id.md)

Status: `A` Added · `M` Modified · `D` Deleted · `R` Renamed

## Contents

- [2027-01-02: Hide the grey scrollbar](#2027-01-02-hide-the-grey-scrollbar)
- [`304faef` (2027-01-01): Show the answers as two gates and give the site its own look](#304faef-2027-01-01-show-the-answers-as-two-gates-and-give-the-site-its-own-look)
- [`4934cf8` (2027-01-01): Check the site before it is published](#4934cf8-2027-01-01-check-the-site-before-it-is-published)
- [`22d7e3b` (2026-12-29): Share the common styles of both pages](#22d7e3b-2026-12-29-share-the-common-styles-of-both-pages)
- [`63707b6` (2026-12-18): Compare emergency fund responses by country](#63707b6-2026-12-18-compare-emergency-fund-responses-by-country)
- [`74fbd1c` (2026-12-18): Avoid duplicate simulator and tooltip updates](#74fbd1c-2026-12-18-avoid-duplicate-simulator-and-tooltip-updates)
- [`209d7bb` (2026-12-16): Manage files location](#209d7bb-2026-12-16-manage-files-location)
- [`81d10e9` (2026-12-14): Add MIT License](#81d10e9-2026-12-14-add-mit-license)
- [`5b4d1cf` (2026-12-13): Remove unused R packages and CSS rules](#5b4d1cf-2026-12-13-remove-unused-r-packages-and-css-rules)
- [`6202ddd` (2026-12-12): Compare in-sample PPOM with the middle category](#6202ddd-2026-12-12-compare-in-sample-ppom-with-the-middle-category)
- [`dcdffba` · 2026-12-08 — Neutral middle step on the response scale and ladder cursor](#dcdffba-2026-12-08-neutral-middle-step-on-the-response-scale-and-ladder-cursor)
- [`870a17e` · 2026-12-07 — Initial analysis and interactive dashboard](#870a17e-2026-12-07-initial-analysis-and-interactive-dashboard)

## 2027-01-02: Hide the grey scrollbar

The grey scrollbar at the right edge of the page is gone. Pages still scroll with the mouse wheel, touch and the keyboard.

### What changed

- **Page and panels (`dashboard/base.css`):** the scrollbar of the page and of every panel that scrolls up and down is hidden.
- **Wide tables (`dashboard/base.css`):** areas that scroll sideways keep a thin bar without arrows, so a mouse user can see that there is more.

### Changed files (3)

- `M` `dashboard/base.css` — hides the scrollbars
- `M` `docs/CHANGELOG.id.md` — this entry, and the hash of the previous one
- `M` `docs/CHANGELOG.md` — this entry, and the hash of the previous one

## `304faef` (2027-01-01): Show the answers as two gates and give the site its own look

The site looked like the dengue site in another colour, and the result that is special to this model, effects that differ between the two category boundaries, was hard to find. That result now opens both pages. No result was recomputed.

### What changed

- **Two gates (`dashboard/gates.js`):** the 5,359 answers are drawn as 100 people split by two gates. The table below shows the odds ratio at each gate with its 95% interval, or says that there is no evidence of a difference.
- **Four parts instead of eight tabs (`dashboard/index.html`):** Two gates, Countries, Try a profile, and Model and data. Links to the earlier tabs still open the part that holds their content.
- **Savings passbook style (`dashboard/base.css`):** a violet menu at the side, copper gates, and one violet scale from light to dark for the three ordered answers. It replaces the red, amber and green scale. Both themes are covered.
- **Landing page (`index.html`):** the gates, the country comparison, and a link to the profile calculator.

### Changed files (8)

- `M` `README.md` — the reading guide for the new pages
- `M` `dashboard/base.css` — the passbook style in both themes
- `A` `dashboard/gates.js` — the two gates figure and table used by both pages
- `M` `dashboard/index.html` — the four-part layout and new texts
- `M` `docs/CHANGELOG.id.md` — this entry, and the hash of the previous one
- `M` `docs/CHANGELOG.md` — this entry, and the hash of the previous one
- `M` `docs/README.id.md` — the reading guide for the new pages
- `M` `index.html` — landing page that opens with the two gates

---

## `4934cf8` (2027-01-01): Check the site before it is published

GitHub now opens the site before publishing it. When something is broken, the publish step does not run and the live site stays as it was.

### What changed

- **Site check (`tests/check_site.py`):** opens the pages at desktop and phone width and clicks every tab. It stops on script errors, missing files, dead links inside the site, empty pages and sideways scrolling.
- **Workflow (`.github/workflows/pages.yml`):** publishing waits for the checks. Pull requests are checked and not published.

### Changed files (6)

- `A` `.github/workflows/pages.yml` — run the checks, then publish
- `M` `README.md` — list the site check
- `M` `docs/CHANGELOG.id.md` — this entry, and the hash of the previous one
- `M` `docs/CHANGELOG.md` — this entry, and the hash of the previous one
- `M` `docs/README.id.md` — list the site check
- `A` `tests/check_site.py` — open pages and tabs in Chrome and report what is broken

---

## `22d7e3b` (2026-12-29): Share the common styles of both pages

The home page and the dashboard each carried the same first 80 lines of styles, so a change could be missed in one of them.

### What changed

- **Shared styles (`dashboard/base.css`):** colours, fonts, top bar and theme icon now live in one file that both pages load. Both pages look the same as before.

### Changed files (7)

- `A` `dashboard/base.css` — the shared styles
- `M` `index.html` — load the shared styles
- `M` `dashboard/index.html` — load the shared styles
- `M` `README.md` — list the shared styles
- `M` `docs/README.id.md` — list the shared styles
- `M` `docs/CHANGELOG.id.md` — this entry in Indonesian, and the hash of the previous one
- `M` `docs/CHANGELOG.md` — this entry, and the hash of the previous one

---

## `63707b6` (2026-12-18): Compare emergency fund responses by country

Start with unweighted response shares. The weighted PPOM, simulator and original analysis tabs remain available.

### What changed

- **`index.html`** Serve the interactive landing page with shortcuts to the full dashboard.
- **`dashboard/index.html`** Match the landing palette, retain the model summary and add a Home link.

### Changed files (6)

- `M` `index.html` — Serve the interactive landing page with shortcuts to the full dashboard.
- `M` `dashboard/index.html` — Match the landing palette, retain the model summary and add a Home link.
- `M` `README.md` — Explain the opening controls in English.
- `M` `docs/README.id.md` — Explain the opening controls in Indonesian.
- `M` `docs/CHANGELOG.md` — Record this change and link the previous commit.
- `M` `docs/CHANGELOG.id.md` — Record this change and link the previous commit.

## `74fbd1c` (2026-12-18): Avoid duplicate simulator and tooltip updates

Changing age updates the simulator once per value. The reference chart is reused while its size stays the same.

### What changed

- **`dashboard/index.html`** Reuse tooltip contents and move the tooltip once per frame.

### Changed files (3)

- `M` `dashboard/index.html` — Reuse tooltip contents and move the tooltip once per frame.
- `M` `docs/CHANGELOG.md` — Record the changes and link the previous commit.
- `M` `docs/CHANGELOG.id.md` — Record the changes and link the previous commit.

## `209d7bb` (2026-12-16): Manage files location

Moved Indonesian README and bilingual changelogs into `docs/`, updated relative documentation links, and pointed `tests/check_data.py` to `docs/README.id.md`.

### Changed files (7)

- `M` `README.md` — Updated relative links and repository structure
- `R` `CHANGELOG.id.md` -> `docs/CHANGELOG.id.md` — Moved from `CHANGELOG.id.md` to `docs/CHANGELOG.id.md`
- `M` `docs/CHANGELOG.id.md` — Backfilled previous commit hash and recorded file reorganization
- `R` `CHANGELOG.md` -> `docs/CHANGELOG.md` — Moved from `CHANGELOG.md` to `docs/CHANGELOG.md`
- `M` `docs/CHANGELOG.md` — Backfilled previous commit hash and recorded file reorganization
- `R` `README.id.md` -> `docs/README.id.md` — Moved from `README.id.md` to `docs/README.id.md`
- `M` `tests/check_data.py` — Adjusted file path resolution for the new locations

---

## `81d10e9` (2026-12-14): Add MIT License

Added an MIT License for the code, so others may reuse it as long as the copyright notice stays with it. Both READMEs now have a License section, which also says that data, images, and libraries from other sources keep their own terms.

### Changed files (5)

- `A` `LICENSE` — MIT License text with the copyright holders
- `M` `README.md` — Added the License section and listed `LICENSE` in the repository structure
- `M` `README.id.md` — Same changes in Indonesian
- `M` `CHANGELOG.md` — Backfilled the previous commit hash and added this entry
- `M` `CHANGELOG.id.md` — Same changes in Indonesian

---

## `5b4d1cf` (2026-12-13): Remove unused R packages and CSS rules

An audit for unused code found R packages that the analysis loads but never calls without a namespace, and CSS rules that no element uses. Removing them changes no estimate, table or chart.

### What changed

- **R packages (`analysis/AnalisisFinancialResilience.Rmd`):** `htmltools` was loaded and never used, so it is gone. `MASS`, `car` and `caret` are only called as `MASS::polr`, `car::vif` and `caret::confusionMatrix`, so their `library()` calls are gone too; the packages are still needed.
- **Report styles (`analysis/AnalisisFinancialResilience.Rmd`):** removed `.badge-var`, `.key-grid`, `.key-card` (with its `.label` and `.value`) and `.small-note`, which no part of the report uses.
- **Dashboard styles (`dashboard/index.html`):** removed the unused `.mono`, `.sr`, `.s6` and `.s8` classes.
- **READMEs (`README.md`, `README.id.md`):** the install command no longer lists `htmltools`.

### Changed files (6)

- `M` `CHANGELOG.id.md` — Recorded this cleanup and the previous commit hash in Indonesian.
- `M` `CHANGELOG.md` — Recorded this cleanup and the previous commit hash.
- `M` `README.id.md` — Dropped htmltools from the install command.
- `M` `README.md` — Dropped htmltools from the install command.
- `M` `analysis/AnalisisFinancialResilience.Rmd` — Removed four unused library() calls and five unused CSS rules.
- `M` `dashboard/index.html` — Removed the unused .mono, .sr, .s6 and .s8 rules.

## `6202ddd` (2026-12-12): Compare in-sample PPOM with the middle category

All metrics refer to the same unweighted estimation sample. Always choosing the middle category guarantees a hit within one level.

### What changed

- **Method (`dashboard/index.html`)** Show exact accuracy, mean ordinal distance and tolerance for both rules.
- **Interpretation (`analysis/AnalisisFinancialResilience.Rmd`)** Name the odds ratio covered by each confidence limit and explain reciprocal bounds.

### Changed files (6)

- `M` `CHANGELOG.id.md` — Record this revision and link the preceding commit.
- `M` `CHANGELOG.md` — Record this revision and link the preceding commit.
- `M` `README.id.md` — Show exact accuracy, mean ordinal distance and tolerance for both rules. Name the odds ratio covered by each confidence limit and explain reciprocal bounds.
- `M` `README.md` — Show exact accuracy, mean ordinal distance and tolerance for both rules. Name the odds ratio covered by each confidence limit and explain reciprocal bounds.
- `M` `analysis/AnalisisFinancialResilience.Rmd` — Name the odds ratio covered by each confidence limit and explain reciprocal bounds. Show exact accuracy, mean ordinal distance and tolerance for both rules.
- `M` `dashboard/index.html` — Show exact accuracy, mean ordinal distance and tolerance for both rules.

## `dcdffba` (2026-12-08): Neutral middle step on the response scale and ladder cursor

Made the middle answer category a true neutral so the brick, grey, pine scale no longer passes through a muddy brown, and added a ladder cursor.

### What changed

- **Diverging scale (`dashboard/index.html`):** **Agak sulit / Somewhat difficult** moved from warm brown-grey (#9A9284 light, #6F6A61 dark) to cool neutral (#A3A8A5 / #5E6663); label text contrast kept.
- **Tooltip (`dashboard/index.html`):** Esc hides the chart tooltip.
- **Custom cursor (`dashboard/index.html`):** SVG data-URI cursor with a hover variant for links and buttons; text fields keep the text cursor and touch screens never show it.

### Changed files (3)

- `M` `CHANGELOG.md` — Backfilled the previous commit hash and added this entry
- `M` `CHANGELOG.id.md` — Backfilled the previous commit hash and added this entry (Indonesian)
- `M` `dashboard/index.html` — Neutral middle colour, ladder cursor, Esc hides tooltip

---

## `870a17e` (2026-12-07): Initial analysis and interactive dashboard

First version of the repository: the R Markdown analysis of financial resilience in six ASEAN countries with a Partial Proportional Odds Model, its results as JSON, and an interactive bilingual dashboard. The Global Findex microdata are not included because of the World Bank's terms; the README explains how to obtain them.

### What changed

- **Analysis (`analysis/AnalisisFinancialResilience.Rmd`):** data cleaning, VIF, PO model, Brant test and per-predictor LRT, ten candidate PPOMs, odds ratios, fit tests, and classification metrics.
- **Results (`data/results.json`):** every table the dashboard shows, taken from the knitted R output, plus the final-model cutpoints from `coef(model_final)` for the simulator.
- **Dashboard (`dashboard/index.html`):** eight tabs (overview, countries, respondent profiles, model choice, odds ratios, simulator, model accuracy, data and method), ID/EN and light/dark toggles, chart/table switch on each card, keyboard-operable tabs, and loading and error states. Plain HTML, CSS, and SVG with no libraries.
- **Check (`tests/check_data.py`):** checks the results for internal consistency and, when the cleaned microdata are present, recomputes the response counts and the confusion matrix from the data.
- **Docs:** English and Indonesian READMEs and changelogs.

<details><summary>Changed files (10)</summary>

- `A` `.gitignore` — ignores the microdata CSV, knitted HTML, and R session files
- `A` `CHANGELOG.id.md` — Indonesian change history
- `A` `CHANGELOG.md` — English change history
- `A` `README.id.md` — Indonesian overview, findings, dashboard guide, and run steps
- `A` `README.md` — English overview, findings, dashboard guide, and run steps
- `A` `analysis/AnalisisFinancialResilience.Rmd` — full analysis in R Markdown
- `A` `dashboard/index.html` — interactive dashboard
- `A` `data/results.json` — model results read by the dashboard
- `A` `index.html` — redirects the site root to the dashboard
- `A` `tests/check_data.py` — consistency check for the results and the dashboard

</details>
