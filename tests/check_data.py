import csv
import json
import math
import pathlib
import sys

root = pathlib.Path(__file__).resolve().parents[1]
d = json.loads((root / "data/results.json").read_text(encoding="utf-8"))
s, b, n = d["sim"], d["sim"]["beta"], d["sim"]["nominal"]
logit = lambda x: 1 / (1 + math.exp(-x))


def probs(r):
    xb = b.get(r["economy"], 0) + b["age"] * r["age"] + (b["inc%d" % r["inc_q"]] if r["inc_q"] > 1 else 0) \
        + b["outlf"] * (r["emp_in"] == 2) + b["saved"] * (r["saved"] == 1)
    z = lambda j: n["urban"][j] * (r["urbanicity_f2f"] == 2) + n["educ2"][j] * (r["educ"] == 2) \
        + n["educ3"][j] * (r["educ"] == 3) + n["noint"][j] * (r["internetaccess"] == 2)
    c1, c2 = logit(s["cut"][0] + z(0) - xb), logit(s["cut"][1] + z(1) - xb)
    return [c1, c2 - c1, 1 - c2]


checks = {
    "confusion matrix rows match the response counts": [sum(r) for r in d["confusion"]] == d["response"],
    "accuracy matches the confusion matrix": round(sum(d["confusion"][i][i] for i in range(3)) / d["meta"]["n"], 4) == d["metrics"]["acc"],
    "OR = exp(estimate) for every parameter": all(abs(math.exp(r[2]) - r[3]) < 0.002 for r in d["ppom"]),
    "final OR = 1 / raw OR for non-proportional rows": all(abs(r[4] * r[3] - 1) < 0.003 for r in d["ppom"] if r[1]),
    "simulator uses the reported estimates": all(abs(b[k] - v) < 0.0006 for k, v in [("Vietnam", 1.223), ("inc5", 1.126), ("saved", 0.540), ("outlf", -0.392)])
        and abs(n["noint"][0] - 0.618) < 0.0006 and abs(n["educ3"][1] + 0.988) < 0.0006,
    "PPOM_top3 has the smallest AIC": min(d["candidates"], key=lambda c: c[2])[0] == "PPOM_top3",
    "no em dash in dashboard or READMEs": all("—" not in (root / f).read_text(encoding="utf-8") for f in ["dashboard/index.html", "README.md", "docs/README.id.md"]),
}

# The microdata are not in the repo (World Bank terms). With the cleaned file in analysis/, the model is checked against it.
data = root / "analysis/global_findex_asean_clean.csv"
if data.exists():
    rows = []
    with open(data, encoding="utf-8") as f:
        for r in csv.DictReader(f, delimiter=";"):
            try:
                v = {k: float(r[k]) for k in ["fin24a", "age", "educ", "inc_q", "emp_in", "urbanicity_f2f", "saved", "internetaccess", "wgt"]}
            except ValueError:
                continue
            if v["fin24a"] in (1, 2, 3) and v["educ"] in (1, 2, 3) and v["internetaccess"] in (1, 2):
                v["economy"] = r["economy"]
                rows.append(v)
    conf = [[0] * 3 for _ in range(3)]
    for r in rows:
        p = probs(r)
        conf[int(r["fin24a"]) - 1][p.index(max(p))] += 1
    eco = {e[0]: e[1:] for e in d["xtab"]["economy"]}
    checks["5359 observations after cleaning"] = len(rows) == d["meta"]["n"]
    checks["response counts match the data"] = [sum(1 for r in rows if r["fin24a"] == k) for k in (1, 2, 3)] == d["response"]
    checks["country table matches the data"] = all(eco[k] == [sum(1 for r in rows if r["economy"] == k and r["fin24a"] == j) for j in (1, 2, 3)] for k in eco)
    checks["simulator reproduces the confusion matrix from the data"] = conf == d["confusion"]
else:
    print("SKIP microdata checks (analysis/global_findex_asean_clean.csv not present)")

for name, ok in checks.items():
    print(("PASS " if ok else "FAIL ") + name)
if not all(checks.values()):
    sys.exit(1)
print("OK: data and dashboard checks passed")
