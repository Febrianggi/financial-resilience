# Financial Resilience in Six ASEAN Countries: A Partial Proportional Odds Model

**English** · [Bahasa Indonesia](docs/README.id.md)

How easily can adults in Cambodia, Indonesia, Lao PDR, Malaysia, Singapore, and Vietnam raise emergency funds within 30 days? This repository models the answer (very difficult, somewhat difficult, not difficult at all) with ordinal logistic regression on Global Findex 2021 microdata. The proportional odds assumption fails, so the final model is a Partial Proportional Odds Model (PPOM) in which education, area of residence, and internet access act differently at each category boundary. It holds the R Markdown analysis, the model results, and an interactive bilingual dashboard.

- **Interactive dashboard:** https://febrianggi.github.io/financial-resilience/
- **Analysis:** [`analysis/AnalisisFinancialResilience.Rmd`](analysis/AnalisisFinancialResilience.Rmd)

## Key findings

- **Most respondents are financially fragile.** Of 5,359 respondents, 32.5% say raising emergency funds would be very difficult, 39.1% somewhat difficult, and only 28.4% not difficult at all.
- **Country context matters after controls.** Relative to Cambodia, Vietnam has the highest odds of a more resilient answer (OR **3.40**, 95% CI 2.72 to 4.25) and Lao PDR the lowest (OR **0.42**). Singapore is higher (1.32); Indonesia (0.67) and Malaysia (0.80) are lower.
- **Income rises step by step.** Against the poorest 20%, the OR is 1.33, 1.45, 2.08, and **3.08** for the second, middle, fourth, and richest quintile.
- **Saving and work.** Respondents who saved in the past 12 months have OR **1.72**; respondents outside the labour force have OR 0.68. Each extra year of age adds about 1.8% to the odds (OR 1.018).
- **Three effects change across boundaries (non-proportional).**
  - No internet access lowers the odds of leaving "very difficult" (final OR **0.54**) more than the odds of reaching "not difficult at all" (0.68).
  - Tertiary education raises the odds at both boundaries (2.42 and 2.69).
  - Living in an urban area helps only at the first boundary (1.19, `p` = 0.029); at the second boundary it is not significant.
- **Why a PPOM.** The Brant test rejects the proportional odds assumption (omnibus chi-square **191.46**, df 16, `p` < 0.001). Freeing area, education, and internet access lowers the AIC from 10,214.50 (PO) to **10,192.18** (LR = 30.32, df 4, `p` < 0.001).
- **Fit and accuracy.** Joint LR test 1,625.52 (df 20, `p` < 0.001); McFadden pseudo R² 0.138, Nagelkerke 0.293. The unweighted in-sample comparison uses the same 5,359 estimation rows. PPOM achieves 52.45% exact accuracy, 0.525 mean absolute ordinal distance (MAD) and 95.04% within one level. Always choosing the middle category gives 39.15%, 0.609 and 100%, respectively. With three categories the last criterion is automatic for that baseline. Generalization remains untested.

All results are associations from observational survey data, not causal effects.

## How to read the dashboard

The landing page draws the 5,359 answers as 100 people, split by two gates. **Gate 1** separates "very difficult" from the other answers, and **Gate 2** separates "not difficult" from the rest. They are the two category boundaries of the model. The table below the figure shows how strongly internet access, education and area of residence relate to passing each gate. A figure below 1× means the gate is harder to pass than for the reference group. **Where is the first gate hardest to pass?** compares the countries: pick an answer and a country.

The menu at the side opens the [dashboard](https://febrianggi.github.io/financial-resilience/dashboard/). **ID / EN** and the moon or sun button switch language and theme. Most cards have a **Chart / Table** switch, and hovering over a bar, point or cell shows its exact values. The dashboard has four parts:

1. **Two gates:** the landing page figure and table, then **Every effect in the model**, a forest plot of all parameters on a log scale. Filter it by **Group**, tick **Significant only**, or tick **Compare with the PO model** to overlay the odds ratios of the initial PO model.
2. **Countries:** the answers in each country with **Sort** (**A to Z**, **Hardest first**, **Most resilient first**), and the country odds ratios from the final model.
3. **Try a profile:** choose a country, age, education, income quintile, work status, area, saving and internet access to see the predicted chance of each answer, next to a fixed reference profile. **Example vulnerable profile**, **Example resilient profile** and **Back to reference profile** fill the form in one click. **Answers by group** below it shows the sample by characteristic, as **Percent** or **Count**.
4. **Model and data:** the proportional odds tests (**LRT per predictor** or **Brant**), the multicollinearity check (adjusted GVIF), the candidate models ranked by **AIC** or **BIC**, the model fit and confusion matrix, the data cleaning, variables, equations, limits and references.

Answer shares in **Countries** and **Answers by group** are unweighted sample counts. The model uses the survey weight `wgt`.

## Data

Source: World Bank, *Global Financial Inclusion (Global Findex) Database 2021*, World Bank Microdata Library, https://doi.org/10.48529/jq97-aj70. Six ASEAN economies, adults aged 15 and over; fieldwork in 2021 (Vietnam in 2022).

The microdata are not redistributed here. To rerun the analysis, register at the Microdata Library, download the Global Findex 2021 data, and save the cleaned six-country file as `analysis/global_findex_asean_clean.csv` (semicolon-separated; columns `economy`, `economycode`, `year`, `fin24a`, `age`, `educ`, `inc_q`, `emp_in`, `urbanicity_f2f`, `saved`, `internetaccess`, `wgt`). The dashboard only uses the model results in [`data/results.json`](data/results.json).

| Variable | Role | Description | Reference category |
|---|---|---|---|
| `fin24a` (financial resilience) | Response | Difficulty of raising emergency funds within 30 days: very difficult, somewhat difficult, not difficult at all | |
| `economy` | Control | Country | Cambodia |
| `age` | Predictor | Age in years | |
| `educ` | Predictor | Primary or less, secondary, tertiary or more | Primary or less |
| `inc_q` | Predictor | Within-country income quintile | Poorest 20% |
| `emp_in` | Predictor | In or out of the labour force | In workforce |
| `urbanicity_f2f` | Predictor | Rural or urban | Rural |
| `saved` | Predictor | Saved in the past 12 months | No |
| `internetaccess` | Predictor | Has internet access | Yes |

Cleaning: 5,424 observations; answers other than codes 1 to 3 (don't know, refused), education codes 4 and 5, and internet code 3 are treated as missing; 5,359 complete observations remain.

## Method

1. **Multicollinearity:** adjusted GVIF for every predictor (all between 1.02 and 1.31).
2. **Proportional odds model:** cumulative logit, `logit P(Y <= j | x) = alpha_j - x'beta`, weighted, fitted with `ordinal::clm` (and `MASS::polr` for the Brant test).
3. **Assumption check:** Brant test and a likelihood ratio test per predictor (PO model against the same model with that predictor non-proportional).
4. **Partial proportional odds model:** non-proportional predictors `z` get their own coefficients at each boundary, `logit P(Y <= j | x, z) = alpha_j + z'gamma_j - x'beta`. Ten candidate sets are compared, and the smallest AIC is chosen (`PPOM_top3`: area, education, internet access).
5. **Inference and fit:** joint LR test against the null model, Wald tests, odds ratios with 95% confidence intervals, McFadden, Cox and Snell, and Nagelkerke pseudo R², and a grouped deviance G² test.
6. **Classification:** each respondent is assigned the category with the highest predicted probability; exact accuracy, within-one-level accuracy, and mean ordinal distance. All metrics are unweighted and in-sample.

For non-proportional effects, `ordinal::clm` puts the coefficient on the threshold side, so the dashboard shows the final OR `exp(-estimate)` to read it in the same direction as the proportional effects, together with the inverted confidence interval. The cutpoints of the final model are not printed in the report; the simulator uses the values from `coef(model_final)`, which a separate refit reproduced together with the AIC (10,192.18) and every reported coefficient.

## How to run locally

### 1. Dashboard

The dashboard reads `data/results.json` with `fetch`, so serve the repository root over HTTP rather than opening the file directly:

```bash
python -m http.server 8000
```

Open http://localhost:8000/ for the landing page and http://localhost:8000/dashboard/ for the dashboard. Stop the server with `Ctrl+C`.

### 2. Check

```bash
python tests/check_data.py
```

The last line reads `OK: data and dashboard checks passed`. When `analysis/global_findex_asean_clean.csv` is present, the check also recomputes the response counts, the country table, and the full confusion matrix from the microdata with the simulator coefficients.

### 3. Reproduce the analysis in R

Install R (4.3 or later) and the packages:

```r
install.packages(c("tidyverse", "MASS", "ordinal", "car", "caret", "scales", "knitr", "kableExtra", "brant", "rmarkdown"))
```

Put the cleaned data next to the R Markdown file, then knit:

```bash
Rscript -e 'rmarkdown::render("analysis/AnalisisFinancialResilience.Rmd")'
```

## Repository structure

| Path | Contents |
|---|---|
| [`dashboard/index.html`](dashboard/index.html) | Interactive dashboard (no build step, no libraries) |
| [`dashboard/base.css`](dashboard/base.css) | Styles shared by the landing page and the dashboard |
| [`dashboard/gates.js`](dashboard/gates.js) | The two gates figure and table, shared by both pages |
| [`index.html`](index.html) | Landing page: the two gates and the country comparison |
| [`analysis/AnalisisFinancialResilience.Rmd`](analysis/AnalisisFinancialResilience.Rmd) | Full analysis in R Markdown (Indonesian) |
| [`data/results.json`](data/results.json) | Model results used by the dashboard |
| [`tests/check_data.py`](tests/check_data.py) | Consistency check for the results and the dashboard |
| [`tests/check_site.py`](tests/check_site.py) | Opens every page and tab in Chrome; runs before each deploy |
| [`docs/CHANGELOG.md`](docs/CHANGELOG.md) ([Bahasa Indonesia](docs/CHANGELOG.id.md)) | Commit-by-commit change history |
| [`LICENSE`](LICENSE) | MIT License for the code |

## Limitations

- Observational cross-sectional data: the odds ratios are associations, not causal effects.
- One survey wave (2021; Vietnam 2022), collected during the COVID-19 pandemic.
- Non-proportional effects must be read per boundary; their size differs between boundaries.
- The descriptive distributions are unweighted, while the model is weighted.
- The model chosen by AIC (`PPOM_top3`) has the highest BIC of all candidates; BIC prefers `PPOM_top1`.

## References

- Demirgüç-Kunt, A., Klapper, L., Singer, D., & Ansar, S. (2022). *The Global Findex Database 2021: Financial inclusion, digital payments, and resilience in the age of COVID-19*. World Bank.
- Esquivias, M. A., Sethi, N., Ramandha, M. D., & Jayanti, A. D. (2021). Financial inclusion dynamics in Southeast Asia: An empirical investigation on three countries. *Business Strategy & Development, 4*(2), 203–215.
- McCullagh, P. (1980). Regression models for ordinal data. *Journal of the Royal Statistical Society: Series B, 42*(2), 109–142.
- Peterson, B., & Harrell, F. E. (1990). Partial proportional odds models for ordinal response variables. *Journal of the Royal Statistical Society: Series C, 39*(2), 205–217.
- Williams, R. (2006). Generalized ordered logit/partial proportional odds models for ordinal dependent variables. *The Stata Journal, 6*(1), 58–82.
- Wang, H. (2024). Ordinal logistic regression analysis in effective teaching practices. *Journal of Mathematics and Statistics, 20*(1), 13–17.

## License

The code in this repository is released under the [MIT License](LICENSE). Data, images, and libraries from other sources keep their own licenses and terms.
