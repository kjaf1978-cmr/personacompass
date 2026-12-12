# PersonaCompass – validation by persona simulation (v2.5.0)

**Date:** 10 December 2026 · **Simulated test-takers:** 4,000 per run · **Code under test:** the app's own scoring, type assignment and quality checks, executed inside the app page (`tests/sim.js`, `tests/run_sim.py`).

## What was done and why

Real norm data from real users does not exist for this app yet. To check whether its results are *consistent with what research says*, synthetic test-takers were generated from a latent-trait model whose structure comes from published studies, then they "took" every test item by item and were scored by the app. Three questions:

1. **Recovery** – does the app's score track the true (latent) trait?
2. **Convergent validity** – do the app's methods relate to each other the way published studies report?
3. **Fairness across populations** – do typical answering styles in different world regions change a person's result even when their personality is identical?

## Benchmarks used

| Relationship | Published value | Source |
|---|---|---|
| MBTI E–I with Big Five Extraversion | −.74 (E pole +.74) | McCrae & Costa (1989), *J Pers* 57 |
| MBTI S–N with Openness | .72 (N pole) | McCrae & Costa (1989) |
| MBTI T–F with Agreeableness | .44 (F pole) | McCrae & Costa (1989) |
| MBTI J–P with Conscientiousness | −.49 (P pole) | McCrae & Costa (1989) |
| DISC/colours with Big Five | D: E .34, A −.39, O .19 · I: E .54, O .16 · S: A .43, E −.28, O −.17 · C: E −.62, O −.20 | 123test DISC vs Big Five report (n > 9,000) |
| RIASEC with Big Five | A–O .48, E–E .41, I–O .28, S–E .29, S–A .19, C–C .25, R ≈ 0 | Larson, Rottinghaus & Borgen (2002); Barrick, Mount & Gupta (2003) |
| Sex differences | Women higher in N, A, E, C across most of 55 nations | Schmitt et al. (2008), *JPSP* 94 |
| Age trends | C and A rise, N falls across adulthood | Srivastava et al. (2003); Soto et al. (2011) |
| Answering styles | Midpoint use higher in East Asia, extreme answers higher in the US; agreeing regardless of content strongest where harmony/similarity is valued | Chen, Lee & Stevenson (1995); Smith et al. (2016) |

## Simulated population (world-weighted)

| Region | Weight | Agreeing bias | Extreme answers | Midpoint use |
|---|---|---|---|---|

| East Asia | 0.21 | +0.05 | -0.30 | 0.25 |
| South-East Asia | 0.09 | +0.25 | -0.10 | 0.15 |
| South Asia | 0.25 | +0.30 | +0.15 | 0.06 |
| Sub-Saharan Africa | 0.14 | +0.40 | +0.30 | 0.05 |
| Middle East & North Africa | 0.07 | +0.30 | +0.30 | 0.05 |
| Latin America | 0.08 | +0.35 | +0.35 | 0.04 |
| North America | 0.05 | +0.05 | +0.25 | 0.05 |
| Western Europe | 0.06 | +0.00 | +0.00 | 0.08 |
| Eastern Europe & Russia | 0.05 | +0.10 | +0.10 | 0.08 |

Each person also gets individual variation in style, a sex (50/50), an age (18–75) with the published mean shifts above, and a small left/right slider position bias. Style magnitudes are *stylised* from the literature, not measured values; they test robustness, not national differences.

## 1. Recovery (correlation of app score with the true trait)

| Scale | r |
|---|---|
| B5 O | 0.92 |
| B5 C | 0.92 |
| B5 E | 0.92 |
| B5 A | 0.92 |
| B5 N | 0.92 |
| MBTI EI | 0.91 |
| MBTI SN | 0.91 |
| MBTI TF | 0.90 |
| MBTI JP | 0.90 |
| Colour R | 0.84 |
| Colour Y | 0.83 |
| Colour G | 0.84 |
| Colour B | 0.83 |
| RIASEC R | 0.85 |
| RIASEC I | 0.86 |
| RIASEC A | 0.86 |
| RIASEC S | 0.86 |
| RIASEC E | 0.85 |
| RIASEC C | 0.85 |
| Aspects (mean) | 0.86 |
| Graves (mean) | 0.84 |
| Motives (mean) | 0.81 |

All scales are in the range expected for short questionnaires (.80–.92). Big Five and type dimensions recover best; 3-item motive scales are weakest.

## 2. Convergent validity against published benchmarks

| Pair | App | Published | Verdict |
|---|---|---|---|
| MBTI E% × Big Five E | +0.64 | +0.74 | ✔ same sign, 87 % of target |
| MBTI S% × Big Five O | -0.64 | -0.72 | ✔ same sign, 89 % of target |
| MBTI T% × Big Five A | -0.41 | -0.44 | ✔ same sign, 94 % of target |
| MBTI J% × Big Five C | +0.42 | +0.49 | ✔ same sign, 87 % of target |
| Colour R × Big Five O | +0.16 | +0.19 | ✔ same sign, 86 % of target |
| Colour R × Big Five E | +0.28 | +0.34 | ✔ same sign, 83 % of target |
| Colour R × Big Five A | -0.37 | -0.39 | ✔ same sign, 94 % of target |
| Colour Y × Big Five O | +0.11 | +0.16 | ✔ same sign, 71 % of target |
| Colour Y × Big Five E | +0.48 | +0.54 | ✔ same sign, 88 % of target |
| Colour G × Big Five O | -0.14 | -0.17 | ✔ same sign, 83 % of target |
| Colour G × Big Five E | -0.22 | -0.28 | ✔ same sign, 78 % of target |
| Colour G × Big Five A | +0.40 | +0.43 | ✔ same sign, 93 % of target |
| Colour B × Big Five O | -0.14 | -0.20 | ✔ same sign, 68 % of target |
| Colour B × Big Five E | -0.54 | -0.62 | ✔ same sign, 87 % of target |
| RIASEC I × Big Five O | +0.21 | +0.28 | ✔ same sign, 76 % of target |
| RIASEC A × Big Five O | +0.39 | +0.48 | ✔ same sign, 82 % of target |
| RIASEC S × Big Five E | +0.21 | +0.29 | ✔ same sign, 73 % of target |
| RIASEC S × Big Five A | +0.14 | +0.19 | ✔ same sign, 73 % of target |
| RIASEC E × Big Five E | +0.34 | +0.41 | ✔ same sign, 84 % of target |
| RIASEC C × Big Five C | +0.23 | +0.25 | ✔ same sign, 91 % of target |

Every relationship has the right sign and 70–95 % of the published size. The shortfall equals the expected attenuation from measurement error of short scales (r_observed ≈ r_true × √(rel₁·rel₂)), so the app's instruments **measure what the research says these models measure**.

## 3. Fairness across answering styles – before and after the fixes

Same simulated person, answering once with their region's style and once neutrally (identical random noise):

| Region | N shift before → after | O shift before → after | 'Careless' warning before → after | Strongest motives (style vs neutral) before → after | Type changes before → after |
|---|---|---|---|---|---|
| East Asia (CN/JP/KR) | -1.1 → -1.5 | +1.4 → +1.1 | 18.8 % → 4 % | 3.3 vs 5.2 → 3.2 vs 3.8 | 34.4 % → 30 % |
| South-East Asia | +2.4 → -0.2 | +2.5 → +0.8 | 3.6 % → 0.4 % | 5.6 vs 5.4 → 3.5 vs 3.8 | 22.4 % → 16.4 % |
| South Asia | +4.3 → +0.9 | +1.8 → -0.4 | 2.4 % → 2.4 % | 7 vs 5.3 → 3.8 vs 3.8 | 19.2 % → 16.4 % |
| Sub-Saharan Africa | +5.1 → +0.1 | +3.4 → +0.0 | 5.6 % → 5.6 % | 7.8 vs 5.3 → 4 vs 3.7 | 18.4 % → 16 % |
| Middle East & North Africa | +4.2 → +0.3 | +3.0 → +0.5 | 2.8 % → 2.8 % | 7.3 vs 5.3 → 3.9 vs 3.8 | 22.4 % → 18.4 % |
| Latin America | +5.1 → +1.0 | +2.7 → -0.0 | 4 % → 4 % | 7.5 vs 5.2 → 3.9 vs 3.7 | 15.6 % → 17.2 % |
| North America | +0.2 → -0.4 | -0.5 → -0.8 | 2.8 % → 2.8 % | 5.7 vs 5.3 → 3.8 vs 3.7 | 15.1 % → 12.8 % |
| Western Europe | +0.1 → +0.0 | +0.4 → +0.3 | 0 % → 0 % | 4.9 vs 5.3 → 3.7 vs 3.8 | 14.8 % → 17.2 % |
| Eastern Europe & Russia | +1.3 → +0.3 | +1.2 → +0.4 | 1.1 % → 0 % | 5.6 vs 5.2 → 3.7 vs 3.7 | 18.7 % → 18.2 % |

(The 'before' motive figures in this table already use the identical-noise comparison; with the old absolute rule the strongest-motive count ranged from 3.3 in East Asia to 7.8 in Sub-Saharan Africa for identical personalities.)

## 4. Other checks

- **Type letters vs true preference:** EI 89.4 %, SN 89.6 %, TF 89.1 %, JP 89.7 % correct. About 28 % of letters per dimension are near-ties (within ±6 points of 50).
- **First-letter share** (should mirror the population, here ≈ 50 %): before EI 52.4 %, SN 59.3 %, TF 48.9 %, JP 59.8 % → after EI 49.1 %, SN 53.1 %, TF 45.5 %, JP 56.5 %. The remaining T/J tilt reflects the simulated population (higher agreeableness and conscientiousness with age and in women), not the instrument.
- **Retest stability** (same person, two sittings): same type 57.2 %, same letter per dimension 86.6–88.4 %, same Big Five band 80 %, same main colour 73.3 %, same Graves main colour 61.5 %, same 3-letter Holland code only 19.1 %. Type retest stability is in line with published MBTI retest findings (roughly half of people get the same four letters on retest).
- **Demographics recovered:** women vs men (Cohen's d) O +0.01, C +0.10, E +0.07, A +0.25, N +0.35; age change per decade O -0.4 pts, C +1.7 pts, E -0.7 pts, A +1.6 pts, N -1.0 pts – the direction of every published effect is reproduced.
- **Careless answering detected:** all-same answers 100 %, all-neutral 100 %, purely random answers 58.3 %.

## Improvements made because of this validation

1. **Agreement-bias correction (Big Five and facets).** The item keying of the public-domain IPIP scales is unbalanced (Neuroticism 8 positive : 2 reversed, Openness 7 : 3). People who tend to agree regardless of content therefore scored higher on N and O. The app now estimates each person's agreement tendency from balanced item pairs and removes it before scoring. Stored results are rescored once automatically.
2. **Relative ('within-person') interpretation of motives, motivation colours and interests.** These scales have no reversed items, so answering style moved all scores up or down together. 'Strongest' and 'least important' motives and the development priorities now use the person's own profile (mean 50, SD 20) instead of fixed cut-offs.
3. **Fair quality checks.** A mostly-neutral answering pattern (common in East Asia) no longer triggers the 'careless answering' warning; it gets a respectful note instead. False alarms for attentive East-Asian-style respondents fell from 19 % to 4 %.
4. **Counterbalanced type sliders.** All eight S–N items had S on the left. Seven items are now shown with poles swapped so that each dimension has four items per side, cancelling left/right position bias (answers are stored unchanged).
5. **Unbiased tie-breaking.** Exact 50/50 type scores (~4 % per dimension) no longer default to E, S, T or J; they are decided by the person's own most recent clear answer on that dimension.
6. **Honest uncertainty.** Near-tie type letters and near-equal interest scores are now flagged in the results and in the personal portrait, so users do not over-interpret letters that would likely change on a retest.

## Limitations

- Synthetic data can show whether the app *reproduces* published relationships and is robust to answering styles; it cannot replace real norm data. Percentile norms per country remain a future step (opt-in anonymous data collection).
- No public benchmarks exist for the Graves motivation colours or the 16-motive profile, so those were tested only for recovery and style robustness.
- Translations have not been psychometrically validated (measurement invariance across languages is untested).

## v2.8.0 – accuracy review (realistic-population simulation, `tests/sim2.js`)

The first validation (above) assumed that every questionnaire item averages a neutral 3. Real populations do not answer like that. In the 50-item IPIP Big Five, the average person answers 3.87 on Agreeableness and 3.91 on Openness (Open-Source Psychometrics Project, n = 18,062). The new simulation reproduces these published item means, standard deviations and reliabilities. It compares the app with simulated external tests:
- a norm-referenced Big Five app (an independent sitting of the same questionnaire, scored as percentiles);
- a Big Five-based type app in the style of 16Personalities;
- a longer MBTI-style type instrument;
- a 25-frame ranked colour instrument in the style of Insights.

| Check (3,000 simulated people) | v2.7 | v2.8 |
|---|---|---|
| Big Five: low/average/high same as a norm-based app | 54.0 % | 67.8 % (69.4 % with the aspects test) |
| Big Five: share labelled "high" on Openness / Agreeableness | 66.7 % / 63.7 % | 30.8 % / 29.3 % (≈ ⅓ as intended) |
| Big Five accuracy vs true trait (realistic answers) | – | r = .86 → .88 with the aspects test |
| Main colour correct (vs true preference) | 81.7 % | 84.4 % (20 word groups), 85.1 % with Big Five evidence |
| Main colour the same on retest | 73.5 % | 76.0 % |
| Motive scales: accuracy vs true motive | r = .81 | r = .84 (4 items per motive) |
| Type letters vs 16Personalities-style app | 66.8 % | 69.6 % |
| Type letters vs MBTI-style instrument | 85.1 % | 85.1 % (unchanged; Big Five only decides near-ties) |
| Cross-method check: "consistent" / "mixed" | 25.7 % / 36.6 % | 47.3 % / 17.4 % |

The ceiling for Big Five label agreement between two separate sittings of the same 50-item test is about 70 %, so 68–69 % is close to the maximum.

**Changes made**
1. **Norm-referenced Big Five.** Scores are percentiles against the published norms. Each score has a 68 % range derived from the scale's reliability. Aspect scores use their parent trait's norms (approximate: no published norms exist for the 4-item forms). 360° observer ratings are put on the same norms.
2. **Pooling related answers.** With the aspects test, every trait uses 18 instead of 10 answers (Spearman–Brown α ≈ .85 → .91).
3. **Type letters.** The 32 type questions decide. The Big Five adds evidence with regression weights derived from the published MBTI–Big Five correlations (E .25, O .25, A .10, C .11), which in practice flips only near-ties. The report also shows what a Big Five-based app would display.
4. **Colour.** 20 instead of 12 word groups, plus a small Big Five adjustment of the colour order (weight 0.5, chosen in simulation).
5. **Motives.** 4 instead of 3 statements per motive.
6. **Cross-method check.** Every method is converted to a population percentile before comparing, and a combined estimate is shown. A fourth dimension was added (Openness / intuition).

In the original simulation (`tests/sim.js`, neutral item means) Big Five Openness and Agreeableness show lower Pearson recovery after the change. This is a floor effect of that unrealistic set-up: almost everyone falls below the real population mean there. Rank order is unchanged, because a percentile is a monotonic function of the same score.

## v2.9.0 – 99 % certainty calibration (`tests/sim3.js`)
**Goal.** No questionnaire can place every person correctly with more than 99 % accuracy. People close to a boundary (for example at the 64th percentile when "high" starts at the 65th) can never be classified with certainty, whatever the number of questions. Our simulation of the existing tests gave: 10 items per trait → 77 % correct bands, 18 → 82 %, 86 → 92 %, and even 2,000 items → 98 %. The achievable and honest target is therefore: **every result stated as certain must be correct in at least 99 % of cases; everything else is shown as a range or alternatives.**

**Method.** A Bayesian posterior for every result:
- Big Five: normal true-score model with the norm means and reliabilities. The 99 % interval is shown on the chart.
- Type letters: per-letter posterior with a Big Five prior (correlations from published MBTI–Big Five studies).
- Colour: bootstrap over the word groups.
- Graves, RIASEC and motives: parametric within-person standard errors.

The certainty is calibrated against simulated true values. Adaptive follow-up items are then given only for uncertain results.

**Results.** "Accuracy of certain claims" is the share of results stated as certain that matched the simulated truth. "Stated certain" is the share of results that reached 99 %.

| Result | Accuracy of certain claims | Stated certain: base tests | Stated certain: after follow-up |
|---|---|---|---|
| Big Five band | 99.5–99.7 % | 9.5 % | 19.6 % |
| Big Five 99 % range contains truth | 99.7 % | – | – |
| Type letters | 99.7–99.9 % | 43 % | 58.5 % |
| Colour (primary) | 99.4–99.8 % | 30 % | 43 % |
| RIASEC order | 100 % | 3 % | – |
| Motives (strong) | 99.8 % | – | – |
| Graves top level | 100 % (N = 8,000); 95.7 % on only 23 claims (N = 2,000) | 1.2 % | – |

Simulations used N = 2,000 people for the adaptive procedure and N = 8,000 people for the base tests. On average, the adaptive follow-up added 34 Big Five items, 12 type pairs and 5 colour groups.

**Interpretation.** Certain statements are now right in about 99.5 % of cases or more. The price is honesty: many people really are in between, and the report now says so instead of guessing. Graves levels are rarely stated as certain because the seven levels sit close together for most people.

## v2.10.0 – motivation colours: adaptive comparison questions (`tests/sim3.js`)
**Problem.** With 4 statements per colour, the leading motivation colour reached 99 % certainty for only 1–2 % of people: the top two of seven colours are usually close, and a 1–5 agreement scale produces many ties. Simulations showed that adding more agreement statements helps slowly (40 statements per colour would still give only 30 %), while direct comparisons between the leading colours are about twice as efficient.

**Method.** Up to 24 forced-choice comparisons (5-point slider) between the current top contenders, chosen adaptively (leader vs. second, leader vs. third, …; each pair asked in up to four wordings). Each answer adds evidence to both colours (±0.85 per step from the middle) in the same pooled-error model. The weight was chosen by calibration: 1.0 gave 25.2 % stated at 99.6 % accuracy, 0.85 gave 23.7 % at 99.7 %; 0.85 keeps a safety margin.

| Threshold | Stated (agreement statements only) | Stated (with comparisons) | Accuracy of stated results | Average comparisons |
|---|---|---|---|---|
| 99 % | 1.5 % | 23.7 % | 99.7 % | 19.8 |
| 90 % | 9.1 % | 52.5 % | 97.2 % | 14.9 |
| 75 % | 23.0 % | 72.9 % | 89.4 % | 10.6 |

The simulated answer model for comparisons is an assumption (same noise as an agreement item, applied to the difference between two colours); real-world data may differ, so the weight should be re-checked once real answers are available.

## v2.11.0 – the "likely" level (75–99 %)
Accuracy of results in the 75–99 % band, derived from the 75 % and 99 % calibration runs (results ≥ 75 % minus results ≥ 99 %), after the adaptive follow-ups: Big Five band about 81 %, type letters about 85 %, colour about 87 %, motivation colour about 84 %. This is consistent with the stated probabilities (each "likely" result is 75–99 % probable) and is reported to users as "about 8 times in 10".

## v2.13.0 – set statements, exact leader probabilities, interest comparisons (`tests/sim3.js`)
For "which one leads" results (motivation colours, interests, colours) the app now states the smallest set of leading options whose probability reaches 99 % ("certain") or 75 % ("likely"), up to three options, and shows that set's probability. Leader probabilities are computed by numerical integration (∫ φ_k(x) Π_{j≠k} Φ((x−μ_j)/σ_j) dx) of the same pooled-error model.

| Result (after follow-ups, N = 4,000) | Certain | correct | Likely | correct | Open |
|---|---|---|---|---|---|
| Motivation colours (≈ 20 comparisons) | 30.4 % | 99.3 % | 67.9 % | 89.6 % | 1.7 % |
| Interests (≈ 11 comparisons) | 22.9 % | 99.5 % | 76.5 % | 92.5 % | 0.5 % |
| Motivation colours, base test only (N = 8,000) | 3.8 % | 99.3 % | 93.7 % | 89.8 % | 2.5 % |
| Interests, base test only (N = 8,000) | 8.0 % | 100 % | 91.1 % | 90.4 % | 0.9 % |

Single-winner claims at 99 % (N = 8,000, base tests): motivation colours 1.3 % stated, 100 % correct; interests 3.2 %, 100 % correct. Other methods unchanged (Big Five 99.2–99.4 %, type letters 99.7–99.9 %, colours 99.6–99.8 %, motives 99.7 %).

## v2.14.0 – validated follow-up item pools
Sources: IPIP-NEO-120 item table (Johnson 2014, J. Res. Pers. 51, 78–89; 116 of 120 items, facet O6 omitted; 34 already in the app, 82 added) and the O*NET Interest Profiler Short Form (60 items, 10 per RIASEC area).
Item selection for the Big Five follow-up was re-tuned because a larger pool exposed a weakness: asking about the least certain trait first spent all questions on people who sit on a band boundary. Results (N = 1,500 each, cap 40 questions): least-certain-first, 8 per trait 19.5 % certain; closest-to-certain-first, 8 per trait 19.1 %; 12 per trait 22.8 % (99.3 % correct); 16 per trait 24.8 % but only 98.5 % correct (rejected).

| Result (N = 4,000, all follow-ups) | Certain | correct | Likely | correct | Open |
|---|---|---|---|---|---|
| Big Five band (per trait) | 22.7 % | 99.2 % | – | – | – |
| Interests (O*NET follow-up, ≈ 15 items) | 17.1 % | 99.4 % | 82.3 % | 92.7 % | 0.5 % |
| Motivation colours (≈ 20 comparisons) | 32.3 % | 99.6 % | 65.8 % | 89.2 % | 1.9 % |

Limitation: the simulation treats the new items like the existing ones. Item difficulty differs between the O*NET activities and the app's own interest items, so real-world calibration should be checked with collected answers.

## v2.15.0–v2.16.0 – further validated item sources
- **Values (TwIVI):** Sandy, Gosling, Schwartz & Koelkebeck (2016); 20 items, two per value, scoring key Conformity 1/11, Tradition 2/12, Benevolence 3/13, Universalism 4/14, Self-Direction 5/15, Stimulation 6/16, Hedonism 7/17, Achievement 8/18, Power 9/19, Security 10/20; scores centred on the person's mean.
- **Type follow-up:** 20 pairs from the OEJTS development item pool (Jorgenson 2014), only pairs with unambiguous direction loading on one dimension. Selection limit of 6 per letter kept (8–10 would add only 2–3 points of certainty for 3–5 more questions).
- **Motive follow-up (16mrs):** 42 items, Table S5 of Dörendahl et al. (2021). N = 4,000 simulation: 8.3 follow-ups on average; certain strong-motive statements 14.9 % (before 9.6 %), 99.85 % correct. Limitation: the simulation assumes the 16mrs items measure the same motives as the app's base items; real-world correlations between the two should be checked with collected answers.

## v2.18.0 – motive follow-up on the 16mrs base; cross-method check re-evaluated (`tests/sim3.js`, options `mv2`, `agree`)

**Motives.** After the 50-item base test (v2.17), borderline motives (relative score ≥ 60, below 99 % certainty) receive up to 4 of the earlier self-written statements each (agree scale 1–5), at most 24. N = 1,500:

| | Base only | Base + follow-up |
|---|---|---|
| Strong motives stated as certain | 8.3 % | 15.0 % |
| Accuracy of certain claims | 99.75 % | 99.8 % |
| Average extra questions | – | 12.2 |

**Cross-method check.** New simulation on the full procedure; the Order motive was simulated with r = .5 to Conscientiousness (assumption). "Error-free" = the same rule applied to the simulated true values.

| N = 1,500 × 4 dimensions | Base tests only | With follow-ups |
|---|---|---|
| Verdicts: consistent / partly / mixed (app) | 46.3 / 36.4 / 17.3 % | 48.7 / 36.3 / 15.1 % |
| Verdicts with error-free measurement | 50.6 / 35.2 / 14.2 % | same |
| App verdict = error-free verdict | 59.1 % | 64.1 % |
| "Mixed" although truly consistent | 17.5 % | 13.0 % |
| Most probable verdict (new) = error-free | 60.7 % | 65.5 % |
| Verdicts ≥ 75 % probable / their accuracy | 19.0 % / 85.3 % | 19.9 % / 87.9 % |

Correlations between methods (app vs error-free): E–E/I .69 vs .76, O–N .60 vs .70, A–F .37 vs .43, C–J .37 vs .46. The methods measure related but different things, so the overall rate of mixed results cannot be removed by better measurement. The probability model treats each method's score as accuracy × true value + noise. The accuracy values are measured in the simulation on base tests only (Big Five .83–.92, type letters .94, colour .72–.81, Order motive .83), so the stated probabilities are conservative. The combined estimate correlates .93–.96 with the combined true value (best single method .79–.88), so the report presents it as the most reliable value.

## v2.19.0 – translations
All v2.9–v2.18 additions are translated into the 11 other languages. Checks: completeness of every key and item count against English, identical placeholders, a full simulated session per language (all base tests, all adaptive follow-ups incl. values and motive v2, report, Word export) without script errors, no English fragments in any report. Limitation: the translated items (IPIP-NEO-120, O*NET Interest Profiler, TwIVI, OEJTS, 16mrs outside German) are not validated in these languages; measurement invariance across languages is untested, as for the earlier translated items.

## v2.20.0 – re-evaluation of stored results
Tested with saved profiles from v2.10–v2.19 (English, German, Arabic): the offer appears for older data and not after a fresh session; re-evaluation runs without errors; undo restores all stored scores byte-for-byte; "Not now" hides the offer. With deliberately outdated stored scores, re-evaluation corrected and listed Big Five, type, motive and values results. Colour, motivation-colour and interest results are always computed from the answers when shown, so re-evaluation leaves them unchanged.
