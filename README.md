# PersonaCompass v2.8.0

Offline personality profiling and development app (single-page PWA).

## Languages
English, Français, Deutsch, 中文, Español, Italiano, Português (Brasil), Bahasa Indonesia, Kiswahili, العربية (right-to-left), Русский, हिन्दी (12 languages). The phone language is detected and proposed on first start; change it any time under **Me → Language**.

## Modules
- **Big Five (OCEAN)** – IPIP 50-item Big-Five Factor Markers (public domain)
- **Myers-Briggs-style 16 types** with -A/-T suffix (items adapted from the open-source OEJTS; not the licensed MBTI®)
- **Four colours / DISC** – Insights-style colour wheel (independent approximation; not Insights Discovery®)
- **7 motivation colours** after Clare W. Graves (Purple, Red, Blue, Orange, Green, Yellow, Turquoise)
- **16-motive profile** after Reiss, **career interests (RIASEC)** after Holland
- **Full battery + synthesis**, communication-culture profile (Hall / Meyer), scenario training, gamified growth path with trend feedback, per-person history log, backup/restore

## New in v2.0
- **Big Five aspects** deep dive (10 sub-traits, DeYoung et al. 2007) with error bands
- **Answer-quality check** (too fast, same answer, contradictions) and **change since last test** with noise thresholds
- **Profile type** on the colour wheel (8 types × 14 chapters: strengths, blind spots, communication do's & don'ts, under pressure, value to team, how to manage me, leadership, careers…)
- **16 types expanded** with cognitive functions (dominant → inferior)
- **Leadership profile** (Goleman's 6 styles, situational leadership, how to lead each colour / value system) + 8 leadership scenarios
- **360° feedback** via invitation and response codes or files — works offline, no server
- **Team maps** from share codes: team wheel, balance, gaps, watch-outs, meeting tips, pair advice
- **WOOP goals**, strengths plan, GROW coaching questions, weekly reflection, calendar reminders (.ics), next-best-step
- **Downloadable printable report** (HTML → print to PDF)

All v2 content (profile chapters, leadership, team, 360° feedback, WOOP, reflection, facets) is fully translated into all 9 languages (v2.1.0).

### v2.2.0 – usability
- **Quick profile** (Big Five + Four Colours, ≈ 12 min) as the recommended start; the app then suggests the missing methods.
- Communication-culture questionnaire: one question per screen with large answer buttons.
- Overall report: summary first, jump bar, collapsible sections (≈ 2 screens instead of 10).
- Android share sheet for invitation, feedback and profile codes, the report and the backup file.
- 48 px tap targets, navigation icons, readable badges, screen-reader labels for charts and progress bars.
- Backup reminder on the home screen (after 3 days with results, then every 30 days) and a one-tap backup file.

## Install on an Android phone
1. Enable GitHub Pages: repo **Settings → Pages → Source: Deploy from a branch → `main` / root**.
2. Open `https://kjaf1978-cmr.github.io/<repo-name>/` in Chrome on the phone.
3. Chrome menu (⋮) → **Add to home screen / Install app**. After the first load it works offline.

All data stays in the phone's browser storage. Use **Me → Backup** to copy it out.

Not a clinical or diagnostic tool.

### v2.3.0 – reset and data deletion
- **Me → Reset the app**: *Export and delete* (saves a backup file, then asks for confirmation) or *Delete all data* (with confirmation). Afterwards the app is in the state of a fresh installation (language selection).
- New *Restore from a backup* on the first screen, so a backup can be loaded right after a reset or on a new phone.

### v2.5.0 – personal portrait and validation
- **Personal portrait**: an 8-chapter narrative (who you are, thinking and deciding, you and others, work, drive, pressure, how the pieces fit, growth) written from all current results, in all 9 languages; Big Five results gain an "In plain words" section.
- **Validated by persona simulation** against published benchmarks (MBTI–Big Five, DISC–Big Five, RIASEC–Big Five, sex and age differences, cross-cultural answering styles). See [VALIDATION.md](VALIDATION.md). Resulting fixes: agreement-bias correction, within-person interpretation of motives/interests, fair quality checks for neutral answering styles, counterbalanced type sliders, unbiased tie-breaking, explicit near-tie notes.

### v2.6.0 – teams, careers, readability
- **Shared team space without a server**: share a team file (code or file); members and co-facilitators import it and see the same team map. Re-share after changes; imports merge by member.
- **Team report** (download or share): members, team wheel, colour balance, strengths, gaps, meeting rules, opposite-colour pairs and the workshop plan.
- **Facilitator guide**: a 90-minute workshop plan generated from the team's profiles (preparation, 7 timed steps, debrief questions).
- **Career matches**: 63 occupations with O*NET-style Holland codes, ranked by congruence with the person's interest profile; shown on the interest result, in the report and in the portrait.
- **Readability**: minimum text size 14 px; personal portrait collapsed by default on phones; navigation labels fit 360 px screens in all languages.
- Persona test and rescoring scripts: `tests/personas.py`, `tests/rescore.py`.

### v2.7.0 – Portuguese, Indonesian, Hindi
- Full translations into **Brazilian Portuguese** (v2.6.1), **Indonesian** (v2.6.2) and **Hindi** (v2.7.0): interface, all six questionnaires, reports, personal portrait, scenarios, leadership, team report and facilitator guide, 63 occupations.
- Local crisis lines in the safety note (Brazil: CVV 188; Indonesia: Sejiwa 119 ext. 8; India: Tele-MANAS 14416).
- Phones set to these languages pick them automatically on first start.
- As with the other translations, the questionnaires were translated for this app and not separately validated; compare results within one language.

### v2.8.0 – accuracy, charts, Word/PDF export
- **Big Five as percentiles** against published norms (≈18,000 people), with a likely-range band. The old 0–100 scale labelled two thirds of average people "high" on Openness and Agreeableness.
- **More precise scores:** the aspects test refines the Big Five (18 answers per trait), the colour test has 20 word groups, motives have 4 statements each, and borderline type letters use Big Five evidence. Results are shown next to what a Big Five-based app such as 16Personalities would display.
- **Cross-method check** on one common scale, with a combined estimate, plus a new Openness / intuition dimension.
- **Personal portrait:** a nutshell summary, lead-ins for each chapter, percentiles in the text, decision and communication style, ideal environment and team contribution, and 8 coloured charts with explanations.
- **Export:** Word (.docx, editable, with all charts) and PDF (print → Save as PDF), both built offline. The report is about 18 pages.
- See VALIDATION.md, section v2.8.0, for the simulation results.

### v2.9.0 – 99 % certainty, adaptive questions, longer Growth missions
- **Only results that are at least 99 % certain are stated as fact.** For every result (each Big Five trait, each type letter, colour, Graves level, RIASEC order, strong motives) the app calculates how sure it is, based on how many answers there are and how consistent they are. Anything below 99 % is shown honestly as a range ("between average and high"), as alternatives ("blue or green"), or as an "x" letter with the most likely type named underneath.
- **Adaptive follow-up questions:** when results are still borderline, the app adds short extra blocks: up to 40 Big Five statements, 24 type pairs and 8 colour word groups. It asks only about the traits that are still uncertain and stops as soon as they are settled. A "Settle uncertain results" button lets you continue later.
- **New "How certain are your results?" table** in the synthesis and the report.
- **Growth missions are longer:** each mission now has 18 challenges in 6 levels instead of 6. A challenge is mastered after three attempts rated 4 or 5. The next level unlocks when two challenges of the previous level are mastered, and a mission is complete only when all 18 are mastered.
- See VALIDATION.md, section v2.9.0, for the calibration results.

### v2.9.1 – downloads inside the Claude viewer
- Word report, HTML report, text and backup files can now be saved when the app is opened on its claude.ai page (the viewer asks you to confirm each save). The GitHub-hosted and installed app keep the normal download.

### v2.9.2 – report review: gaps and inconsistencies fixed
- **Lead-in sentences** such as "Where effort is most likely to pay off for you:" are now followed directly by their text; the chart comes after it (previously the colon led into a chart, and the growth chapter repeated itself).
- **Uncertain results are no longer stated as fact anywhere:** the type portrait adds a tendency note when letters are uncertain; motivation colour, colour/DISC style, RIASEC and motives show the alternatives; "clearest Big Five features" lists only settled traits; the cross-method chapter only reports contradictions when both sides are clear, and no longer claims agreement when unclear results were left out.
- **Certainty table:** uncertain type letters show both options ("T or F"), uncertain motives show "between average and high", and the total of borderline results is given once.
- **Corrections:** motive test text now says four statements per desire (was three); the Big Five note names the right source of extra answers (follow-up questions or aspects test); Growth note says 18 challenges in 6 levels; the occupations heading is no longer duplicated; colour labels give the DISC letter for both alternatives; the priority chart shows the same numbers as the list.
- **Language consistency:** German now uses "du" throughout, Chinese 你 throughout, and Portuguese the Brazilian variant throughout; English uses "average" consistently for the middle band.

### v2.10.0 – motivation colours: comparison questions (English first)
- **New adaptive follow-up for the motivation colours.** When your leading colour is not yet clear, the app asks up to 24 short comparison questions between the colours that are still close: "Which matters more to you?", "Which describes you better?", "Which gives you more energy?", "Which bothers you more?". It stops as soon as the leading colour is 99 % certain. The comparisons use each colour's existing theme, description, energisers and drainers.
- **Effect (simulation, 4,000 people):** the leading motivation colour is stated as certain for 23.7 % of people instead of 1.5 %, and 99.7 % of those statements are correct. At lower thresholds: 90 % sure for 52 % of people (before 9 %), 75 % sure for 73 % (before 23 %). About 20 comparison questions are needed on average.
- The colour scores shown afterwards include the comparison answers; a "settle with extra questions" button appears on the result page and in the certainty table.
- **Available in English only for now.** In the other languages the motivation colours work as before; the comparison questions will appear once the question texts are translated (4 short sentences plus the test name).

### v2.11.0 – "certain" and "likely" results (English first)
- Every result now has three levels: **certain** (99 % or more, stated as fact), **likely** (75–99 %, marked "likely", e.g. "likely low", "likely ENTJ", "likely Blue") and **open** (below 75 %, shown as a range or alternatives).
- Applies to the summary, the portrait, every result page, the certainty table (with a count of certain / likely / open results) and the Word/PDF report.
- In simulations, "likely" results were right about 8 times in 10; "certain" results stay above 99 %.
- **English only for now.** Other languages keep the two-level display (certain or range) until the 8 new texts are translated.

### v2.12.0 – readable reports after a single test (English first)
- **When only one method has been completed, the portrait is now a narrated report** instead of a few keyword lines:
  - an opening paragraph on what the method measures, what one method can and cannot say, and which method to take next;
  - **Motives:** the strongest desire with what energises and frustrates you, the other important desires, the weakest ones and what that means in everyday life, and how to use the profile when choosing tasks;
  - **Motivation colours:** the leading colour (or the two that are level), the second and the weakest colour, and what motivates you — without repeating the same sentence three times;
  - **Interests (RIASEC):** the top three interests with their activities, how well they combine on Holland's hexagon, suitable occupations and fields, the least appealing interest and practical advice;
  - **Type:** strengths, blind spots, team role, work needs, leadership style, typical fields and growth tips;
  - **Colours:** the second colour, typical triggers and your stretch; **Big Five:** how to read continuous traits and percentiles.
- **Growth priority:** when a priority comes from one of your objectives, the report now says so instead of giving a trait-based reason; without Big Five results, priorities are derived from the type results instead of default values.
- **Printed report:** sections that would only say "take test X to see this" are left out.
- English only for now; other languages keep the previous single-test portrait until the new texts are translated.

### v2.13.0 – meaningful certainty numbers; comparison questions for interests (English first)
- **The percentage shown now belongs to the statement shown.** Before, "Yellow or Red" could appear with "28 % sure", which was the chance that Yellow alone leads. Now the app states the smallest set of options it is sure about and shows that set's probability, e.g. "likely Red or Green · 88 %", "Yellow: 99 % sure".
- **Exact leader probabilities** for motivation colours and interests (numerical integration of the statistical model instead of a pairwise approximation).
- **Type:** the overall line shows "2 certain · 1 likely · 1 open" letters instead of a multiplied probability; an open letter reads "S or N, leaning S".
- **Interests (RIASEC):** "How sure each letter belongs in your top three" replaces the exact-position percentages, and there are **new adaptive comparison questions** ("Which would you rather do?", "Which kind of work appeals to you more?", up to 16, about 11 on average).
- **Big Five ranges** such as "between low and average" show the probability of that range.
- Simulation (4,000 people, all follow-ups): motivation colours — 30 % certain, 68 % likely, 2 % open; interests — 23 % certain, 77 % likely, 0.5 % open; certain statements correct in 99.3–99.5 %, likely ones in about 90 %.
- English only for now (other languages keep the previous display and have no interest comparisons yet).

### v2.14.0 – validated follow-up questions instead of self-written ones (English first)
- **Big Five:** the follow-up pool grows from 40 to 122 questions with **82 further items of the IPIP-NEO-120** (Johnson 2014, public domain), taken verbatim from the published item table and covering all 30 sub-aspects. The four "Liberalism" items (voting for liberal/conservative candidates, "tough on crime") are left out as politically loaded and US-specific. One existing follow-up item ("Find it difficult to approach others") is now scored on Emotional sensitivity, as in the validated source, instead of Extraversion. At most 40 follow-up questions are asked, as before; the app now asks first about traits that are close to certain (up to 12 per trait) instead of spending all questions on one borderline trait.
- **Interests:** the follow-up now uses the **60 work activities of the O*NET Interest Profiler Short Form** (USDOL/ETA), verbatim and in their original like/dislike format, instead of comparison questions built from the app's own descriptions. At most 16 are asked, only for the interest areas that are still close.
- **Not changed:** type, colours, motivation colours and motives. Their validated originals are commercial and cannot be copied; no self-written questions were added.
- Simulation (4,000 people): Big Five results stated as certain 22.7 % (before 19.6 %), correct 99.2 %; interests 17 % certain and 82 % likely (correct 99.4 % / 92.7 %), 0.5 % open; average follow-ups: Big Five 39, interests 15.
- **Credits:** IPIP-NEO-120 items: public domain, ipip.ori.org. O*NET Interest Profiler items: O*NET Career Exploration Tools, U.S. Department of Labor, Employment and Training Administration (USDOL/ETA), used verbatim under CC BY-ND 4.0; O*NET® is a trademark of USDOL/ETA. Translations will fall under the O*NET Tools Developer License, which allows modified versions with attribution and a note that USDOL/ETA has not approved them.

### v2.15.0 – Values test (TwIVI) and validated type follow-up pairs (English first)
- **New test: Values (10 basic values)** using the **Twenty Item Values Inventory** (TwIVI; Sandy, Gosling, Schwartz & Koelkebeck 2016), which its authors release for any use. 20 short portraits rated on a 6-point scale (about 3 minutes). Scores are compared within the person's own profile (centred on their mean), as in Schwartz's method. The result shows the ten values as bars, the three most and two least important values with explanations, and the two big contrasts of the value circle (openness to change vs. conservation, caring for others vs. personal success). It appears in the summary and the Word/PDF report and is included in the full battery. Wording uses the gender-neutral "they" form, as the authors recommend adapting pronouns. It is shown alongside the motivation colours, not mapped onto them, because such a mapping would not be validated.
- **Type follow-up:** 20 further item pairs from the **OEJTS development item pool** (Jorgenson 2014, CC BY-NC-SA 4.0), chosen only where the direction is unambiguous and the item does not load on two dimensions. They are asked before the earlier self-written pairs. Simulation: same length (about 12 questions) and the same share of certain letters (59.5 %, 99.8 % correct); asking more per letter would add only 2–3 points.
- English only for now. Other languages keep the previous behaviour; the values test is hidden there until translated (authorised translations of the underlying Schwartz items exist in all 12 app languages).

### v2.16.0 – validated motive follow-up (16mrs), English and German
- **Motives:** new follow-up questions from the **16 Motives Research Scales** (16mrs; Dörendahl, Greiff & Niepel 2021, Frontiers in Psychology, CC BY 4.0), taken verbatim from the authors' supplementary Table S5. 42 items of the 14 motives that match the app's motives (Curiosity, Acceptance, Power/Dominance, Status, Saving/Retention, Independence/Autonomy, Social contact/Participation, Honour/Morality, Idealism, Order/Structure, Tranquillity/Safety, Physical activity, Eating/Food enjoyment, Family). The Revenge and Sex scales are not used because their content differs from the app's "Competition" and "Beauty & romance". Original 6-point format (0 = does not apply at all … 5 = applies completely), converted to the app's 1–5 scale for scoring.
- Asked only for strong motives that are not yet certain, at most 12 (about 8 on average). Simulation (4,000 people): strong motives stated as certain rise from 9.6 % to 14.9 % of all motive results, 99.85 % correct.
- **German uses the validated original items**; English uses the authors' translation, which they note is not yet validated. Other languages keep the previous behaviour until translated.

### v2.17.0 – validated motive test (16mrs as base), English and German
- The motive test's 64 self-written statements are replaced by the **48-item 16 Motives Research Scales minus the Revenge and Sex scales**: 42 validated statements for 14 desires (3 each), rated 0–5 ("does not apply at all" … "applies completely"). **Competition** and **Beauty & romance** keep their 4 previous statements (not validated), so no motive disappears from results and reports. 50 questions instead of 64.
- German uses the validated originals; English uses the authors' translation (not yet validated in English). Other languages keep the previous 64-statement version until translated.
- Results taken earlier are stored with their version and keep being scored the old way. The separate 16mrs follow-up is not offered after the new version, because its questions are already part of the test.
- Simulation (3,000 people): strong motives stated as certain 8.4 % (old test plus follow-up: 14.9 %), 99.8 % correct; the difference comes from fewer questions per motive (3 instead of 4–7). The simulation cannot show the gain in validity from using validated items; the remaining results are shown as "likely" or as a range.

### v2.18.0 – more certainty for motives, cross-method check re-evaluated (English; motives also German)
- **Motive follow-up questions with the new test.** After the validated 16mrs test, motives that are still borderline get up to 4 of the app's earlier statements each (at most 24, about 12 on average; not validated, marked as such). Competition and Beauty & romance have no statements left to add. Simulation (1,500 people): strong motives stated as certain 8.3 % → 15.0 %, 99.8 % of them correct. Total about 62 questions instead of about 72 before v2.17.
- **Cross-method check, re-evaluated on the full procedure (base tests + follow-ups).** The share of "mixed" verdicts (15.1 %) matches what error-free measurement would give (14.2 %): mixed results mostly reflect real differences between what the methods measure, not test error. The verdict for one person is uncertain, though, because scores often sit near the category limits. English reports now give each verdict with its probability ("Likely (82 %): …" or "Not decidable with certainty … Chances: consistent 54 %, partly 46 %, mixed 0 %") and point to the combined estimate, which tracks the true value at r = .93–.96 (single methods .79–.88). Other languages keep the previous wording until translated.

### v2.19.0 – all additions translated into the other 11 languages
- Everything added since v2.9 (likely/certain tiers, comparison questions for motivation colours and interests, narrated single-test reports, values test, 16mrs motive test with follow-up, more Big Five / type / interest follow-up questions, probabilistic cross-method verdicts) is now available in French, German, Spanish, Italian, Portuguese, Russian, Chinese, Indonesian, Swahili, Arabic and Hindi (`i18n/xx8.js`, generated from `tests/translations/xx.json` by `tests/translations/gen.js`, which checks completeness and placeholders).
- Item translations were made for this app and are **not psychometrically validated**, which is stated in each test's source note. German keeps the validated original 16mrs items.
- Fix (English): the leader sentence for types now reads "As a leader: …" (it was ungrammatical for half the types).

### v2.20.0 – re-evaluate existing results after an update (all 12 languages)
- When a new version is installed and a person has results from an earlier version, the home page offers: "New version …: re-evaluate your results with the methods and settings of this version?" (**Re-evaluate now** / **Not now**). "Not now" hides the offer until the next version. The profile page (Me) has a permanent **Re-evaluate results** card.
- Re-evaluation recalculates every stored result from the saved answers with the current scoring, certainty and follow-up methods. Answers are never changed; nothing has to be answered again.
- A summary shows what changed (each main result "before → after"), how many results are now certain / likely / open, and what is newly available for more certainty (new tests, follow-up questions, the validated motive test for results from the earlier motive version, whose answers cannot be converted).
- **Undo** restores the previous scores exactly; tests taken after the re-evaluation are kept.
- New results are stamped with the version that evaluated them, so the offer only appears for older data.

### v2.20.1 – updates arrive immediately; re-evaluation card always visible
- The installed app now loads a new version on the first opening after an update (it reloads itself once when the new version has downloaded), instead of showing the old cached version until the next opening.
- The **Re-evaluate results** card on the profile page (Me) is always shown: with the number of results from earlier versions, or, when this device has no results, a note that results are stored per device and web address and can be moved with a backup.
