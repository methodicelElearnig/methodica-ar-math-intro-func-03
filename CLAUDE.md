# Unit: methodica-math-intro-func-03

720 MATH unit, Hebrew RTL, generator engine (`unit-js/engine.js`, `quiz-engine.js`, `questions.js`,
`unit.js`, `motion.js`, `report-modal.js`). Seven component folders
`methodica-math-intro-func-03-01…07` + shared `unit-js/`, `unit-css/`, `unit-assets/`.
Built by the producer (Elad), final client QA round `4e268f2` (30.11.2026).

**Status (01.12.2026):** optimized, reporting + issue report + resume built in, live on the CDN
(`deployments/2026-12-01`, built at `20d5a66`), the seven components **published** in Kata, live rounds
19/19 (`docs-and-tools/LIVE-VERIFICATION-2026-12-01.md`). All PRs #1-#7 merged into `main`.
Guide: `2026/Documentation/reporting-and-resume/ADDING-REPORTING-AND-RESUME.md`.

Donors (copied from, never changed): methodica-science-air-uses-01 (shared layer `unit-js/10…90`,
`report-modal.js`, engine hooks, `_test/`, Kata and packaging tools), methodica-math-func-algebric-01
(value-input / dropdown specs, keyed right answers `c1003e2`, `PART_PASS { ratio }`, guided hook,
YouTube wiring), methodica-science-materials-uses-01 (`restoreEndedButton` at a gate that re-opens the
end button, `9ab13fc`).

## Facts

- **Screens are global, 0-70** (`TOTAL_SCREENS = 71`, `unit.js`). Each component's `script.js`
  sets `PART_CONFIG {start, end, next, prev}`, `COMPONENT_SLUG`, `COMPONENT_ID`, then the xAPI map
  (`SCREEN_TO_SUBCONTENT`, `XAPI_QMAP`, `XAPI_EVAL_ITEMS`, `XAPI_DND`, `PART_PASS`, `XAPI_STOP`,
  `XAPI_POPUP_VIDEO_ITEM`). Ranges: 01 = 0-25, 02 = 26-35, 03 = 36-45, 04 = 46-47, 05 = 48-54,
  06 = 55-62, 07 = 63-70.
- **Questions** are built from `QUESTIONS[]` in `questions.js` by `quizBuildScreens()`, filtered by
  `inPart(n)`; state in `quizState[screen]`. Reporting: `quiz-engine.js` calls `onQuizAnswered` /
  `onQuizCommitted` / `onQuizHint` (`unit-js/70-platform.js`), which builds every `response` from the
  catalogue (`quizAnswerSpec` → `20-xapi.js xapiResponse`). 34 Kata questions; Kata's patterns in
  `_test/kata-patterns.json`.
- **The unit's own screens** report and save through typeof-guarded hooks in `unit.js`: S8's box
  (`if3ViCheck` → `onViAnswered`, numeric 01-004 q1, key 7.2, two tries), the S41 explainer popup
  (`ytPopupSrc` / `onExplainerOpen` / `onExplainerClose`), the guided picks S16 / S20
  (`onGuidedAnswered`: saved, never reported), an applet finishing (`onCustomState`), and
  `restoreEndedButton()` in `if3AppletGate` (S47 ends 04).
- **Resume:** one v6 document per component (`RESUME_ENABLED = true`, `xapi-720-l.js`). The payload holds
  every engine question plus `au` (`70-platform.js auCaptureCustom`): `vi` (S8), `acc` (S13), `app`
  (applets S1, S4, S7, S10, S47 finished), `g` (guided picks). An applet opened but not finished comes
  back on its card.
- **Character pick** on S0 through `setUnitCharacter` (state document + mirror); key
  `introfunc03_selectedCharacter` (= `40-resume.js UI_CHARACTER_KEY`).
- **Video:** YouTube on S11 (01-005, `data-yt-item`) and the S41 popup (03-003): `played` / `paused`.
  Companion clips (`CHARACTER_CLIPS`) and the applets report nothing.
- **Component results** (`partResult`): 01 **60 %** (no bar; success true at any score until 21.12.2026, MOE Monday 13739222037); 02 **3 of 4** stations (owner's
  decision 01.12.2026); 03 **2 of 3**, below it the component **ends at S41** (`XAPI_STOP`) and the
  harder pair never counts; 04 success true, no score; 05-07 **60 %** (MOE 08.10; 06's opening promises 3 of 4 since 21.12.2026, before it said 4 of 5).
  No unit-level statement (guide §6.5).
- **Metadata:** authored by the unit owner, registered in Kata 01.12.2026 and **published** the same day.
  **Kata is now the source of truth**: before any change that ends in a package, run
  `docs-and-tools/retrieve-metadata.ps1 -FailOnDrift` and diff `metadata/` against `metadata-from/`.
  Item map: 01: 001=S0, 002=S1, 003=S2-5, 004=S6-8, 005=S9-12, 006=S13, 007=S14-18, 008=S19-22,
  009=S23-24, 010=S25; 02-05 follow the `step` groups in `questions.js`; 06 and 07 are one item each.
- **Tests** (`_test/`, jsdom in `%LOCALAPPDATA%\lomda-test-tf`): verify-assets, verify-metadata,
  verify-report, resume-flow, write-guard, mutations (43); see `_test/README.md` and
  `docs-and-tools/REPORTING-RESUME.md`.
- **Packaging:** `docs-and-tools/build-package.ps1` → `../../deployments/<date>/`, `verify-package.ps1`.
  Build from a **fresh checkout** of a clean commit (the first package shipped CRLF metadata from an old
  working copy; re-uploaded LF 01.12). CDN target `gs://dgt-gcp-moe-metodica/720/math/intro-func/03/`.
  **After the first deployment a changed image or clip needs a new name.**
- **Line endings:** pinned LF by `.gitattributes`; the machine has `core.autocrlf=true`.

## Rules

- Do not normalise producer content or per-screen deviations. Content fixes go through the unit owner.
- Never push metadata to Kata or upload to the CDN as a side effect of a code change; each Kata write and
  each CDN upload waits for the owner's OK.
- Never add `arab-sector` / `druze-sector` / `bedouin-sector`.
- A change to code the pages load bumps the one `?v=` on every reference in all seven pages (now
  `2026122101`, MOE Monday fixes of 21.12.2026).
