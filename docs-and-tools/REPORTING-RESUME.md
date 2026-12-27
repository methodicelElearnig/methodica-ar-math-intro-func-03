> Record of the Hebrew unit `methodica-math-intro-func-03`, kept for reference. It does not describe the Arabic twin.

# Reporting and resume — methodica-math-intro-func-03

Guide: `2026/Documentation/reporting-and-resume/ADDING-REPORTING-AND-RESUME.md` (GitHub `main` `d5f7de7`).
Catalogue: registered in Kata 01.12.2026 as drafts ([KATA-REGISTRATION.md](KATA-REGISTRATION.md)).

## Where it comes from

| Part | Source |
|---|---|
| `unit-js/10-identity`, `20-xapi`, `40-resume`, `50-loader`, `90-boot`, `report-modal.js` | methodica-science-air-uses-01 `main` (live and published 29.11), ids and keys retargeted |
| `engine.js` hooks (`partExit`, the stop, `repaintScreen` → `xapiOnScreen` → `scheduleResumeSave`, `DEV_NAV`, the `partBoot` stand-down) | air-uses-01 `1356502`; `ytLeave` in `goTo` from methodica-math-func-algebric-01 |
| `quiz-engine.js` hooks (`onQuizAnswered`, `onQuizCommitted`, `onQuizHint`) | air-uses-01 `1356502`, applied unchanged |
| `unit-js/70-platform.js` | air-uses-01's core; func-algebric-01's value-input / dropdown specs, keyed answers (`c1003e2`), `PART_PASS { ratio }`, guided hook, YouTube wiring; this unit's S8, popup and pass rules |
| `_test/` harness, drive, verify-report, verify-metadata, mutations, library stubs | air-uses-01, re-derived for this unit |

Donor units were only read; nothing was changed in them.

## Reporting (Phase 3, 01.12.2026)

- **Library:** `RESUME_ENABLED = false` for now, so the loader uses `xapi-720-i.js`. The pages already preload `xapi-720-l.js`, as air did at the same step; resume switches it on.
- **Items:** `SCREEN_TO_SUBCONTENT` in each `script.js`; a component's opening belongs to its first item.
- **Questions:** 34 in Kata. Each `answered` / `answered.last` carries the catalogue's string (`quizAnswerSpec` → `xapiResponse`):

| Screen | Question | Kata type | What is sent |
|---|---|---|---|
| S8 | 01-004 q1 | numeric | unit.js's own box (`onViAnswered`), 2 tries; right = `7.2` whatever the spelling (`7,2`) |
| S24, S28, S30, S33, S34, S39-41, S43-45, S51, S54, S58, S60, S61, S66, S69 | | choice | the option text by index |
| S25, S52 | 01-010, 05-004 | choice, several | `[,]` in `answers` order |
| S31, S35 | 02-003 q1, 02-004 q1 | choice | one-blank dropdown, pool = `answers` |
| S29 | 02-002 q1 | matching | drag by index (`XAPI_DND`, tokens = source) |
| S27, S32, S37, S38, S57, S65, S68 | | performance | value boxes in step order; a right answer in its keyed form |
| S53 | 05-005 q1 | performance | the two dropdowns in step order |
| S49, S50 | 05-001, 05-002 | numeric | the value; a right answer keyed |

- **Not reported:** the guided screens S15-22 (items 007 / 008, `solved-exercise`, no Kata question; their picks are saved for resume, §6.3c rule 8); the five applets (completion messages only); the companion clips (muted illustrations).
- **Video:** YouTube `played` / `paused` (§6.9) on the S11 film (01-005, markup `data-yt-item`) and the S41 explainer popup (03-003, `XAPI_POPUP_VIDEO_ITEM`). The player attaches to the finished element; the URL gets `enablejsapi=1` and `origin` only, nothing from the launch URL (QA D-1). Leaving S11 or closing the popup closes an open `played`.
- **Hints:** `requested.1` once per question.
- **Component result** (`partResult`; the bar on screen is the rule, guide §6.4):

| Component | Rule | Source |
|---|---|---|
| 01 | success true, scaled = right / 3 | no bar ("שתי שאלות קלילות לחימום") |
| 02 | **3 of 4** stations, each fully right | s26 "צריך לענות נכון על 3 שאלות לפחות" — unit owner 01.12.2026: enforce |
| 03 | **2 of 3**; below it, the component **ends at S41** (`XAPI_STOP`), the harder pair (004, 005) is not shown and never counts | s36 "ענו נכון על 2 שאלות ומעלה כדי להתקדם"; guide §6.4 rule of 23.09.26 |
| 04 | success true, no score | no question |
| 05, 06, 07 | right / graded ≥ 60 % | no bar on screen — the ministry's 08.10.26 rule, as func-algebric-01-05 |

- **The end:** each component's last forward click (`partExit`) sends one `completed` and navigates nowhere (Kata routes). No unit-level statement (§6.5).
- **Issue report:** air's `report-modal.js`, unchanged form and fields; identity from `window.METADATA` (unit, component, item, page in item). The dialog opens in Chrome and names them correctly.
- **One real report sent** (unit owner's OK, 01.12.2026 13:16), from component 03 screen 40 in real Chrome through the page's own dialog: one POST to the shared form, **Google answered HTTP 200** (a rejected field gives 400), the thank-you showed. Fields: unit `methodica-math-intro-func-03`, component `…-03-03`, item `…-03-03-003`, page `1`, type `אחר`, text "בדיקת QA - דיווח ניסיון, נא להתעלם (methodica-math-intro-func-03, הוספת דיווח, 01.12.2026)". Seeing the row in the response sheet needs someone with sheet access (filter by the unit column). The other six components were not sent (one report, as agreed).
- **Unchanged on purpose:** the two dev-bridge `postMessage(…, '*')` calls in `engine.js` (screen numbers only), as in both live donors.

## Tests (01.12.2026)

`NODE_PATH=%LOCALAPPDATA%\lomda-test-tf\node_modules`, from the unit root:

| Suite | Result |
|---|---|
| `node _test/verify-metadata.js` | 475 / 0 (notes: S40's options are drawn graphs) |
| `node _test/verify-report.js` | 1,012 / 0 — every right answer equals Kata's pattern (`_test/kata-patterns.json`, from the read-back) character for character |
| `node _test/mutations.js reporting` | 24 mutations, each caught |
| `node _test/verify-assets.js` | 529 / 529 |

Real Chrome, localhost with the stub library: all seven components boot with no page error, `METADATA.id = XAPI_COMP_ID`, the boot cover drops; 02 walked right ends on S35 with one `completed` (success, scaled 1); the live YouTube API reports S11 (005) and the S41 popup (003).

The `TypeError`s jsdom prints after a page closes come from the producer's MutationObservers (`motion.js`, `unit.js` S25) firing on a torn-down window; they never reach a test's error log.

## Resume (Phase 5, 01.12.2026)

`RESUME_ENABLED = true`: the loader takes `xapi-720-l.js` (preloaded on every page since Phase 3), one v6
state document per component (`40-resume.js`), the leave save through `saveState720OnLeave`. `?v=2026120105`.

- **Engine questions:** `capturePartPayload` keeps every question of the component, submitted and pending
  (`attempts`, `done`, `wasCorrect`, `selected`, `selectedSet` = picks / values / dropdowns, `lastWrongSig` =
  the Retry gate, `tgl` = the answer-toggle side, `drops`). The painters (air-uses-01's) redraw each screen
  from state on every navigation (§8.4a).
- **This unit's own state** (`payload.au`, `70-platform.js` `auCaptureCustom` / `auApplyCustom` /
  `auRestoreCustom`), applied before the screen enters:

| Key | Screen | What comes back |
|---|---|---|
| `vi` | S8 | the box: value, tries, the first-wrong look, solved / the final key with "מעבר לתשובה שלי" |
| `acc` | S13 | the panels opened (the gate of המשך); which panel is open is transient |
| `app` | S1, S4, S7, S10, S47 | the applets finished (their gates). One opened but not finished comes back on its card: its inner state is the producer's bundle |
| `g` | S16, S20 | the guided picks (unscored) |

- **Character:** S0's pick goes through `setUnitCharacter` into the document and the mirror
  (`introfunc03_selectedCharacter`, already unit-specific); other components adopt it (`adoptUnitCharacter`).
- **The ended button:** `restoreEndedButton()` after every repaint, and in `unit.js` `if3AppletGate` (S47 is
  04's last screen: an applet message or the poll after the end click must not re-open it; materials-uses-01
  `9ab13fc`). The quiz end screens and S62 / S70 have no other re-enable.
- **Saves:** answers synchronously on check (`onQuizCommitted`, `onViAnswered`, `onGuidedAnswered`); typing,
  picking and clicks on a screen arm the debounced save (`initQuizFieldSaves`); an applet finishing with no
  click calls `onCustomState()`.
- **Changed with it:** S8's six audio icons are eager again (Phase 1 had made them lazy; a hidden hover icon
  flickers in on its first hover). `verify-assets` now asks lazy for raster images only, as `write-guard` does.

### Tests (resume)

| Suite | Result |
|---|---|
| `node _test/resume-flow.js` | 238 / 0 — 39 reload scenarios: what each screen shows before = after, nothing reported twice, the item ledger, `?resetState`, the document size |
| `node _test/write-guard.js` | 99 / 0 — no write before the restore, a failed read closes writes, the leave save, the preloads, lazy media, deferred clips |
| `node _test/mutations.js` | 43 caught (24 reporting + 19 resume) |

Real Chrome, localhost stub, a real reload: 01 comes back on S8 with the green companion, the wrong 6, ✗,
"נסו שוב" and the check shut; 02 adopts green from 01 and comes back on S32 with its pending 10, and S29
with ✗ / ✓ / ✓ and its retry line; no answer re-sent, no page error.
