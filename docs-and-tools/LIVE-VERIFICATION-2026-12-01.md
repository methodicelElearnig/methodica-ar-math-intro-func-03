> Record of the Hebrew unit `methodica-math-intro-func-03`, kept for reference. It does not describe the Arabic twin.

# Live verification on Kata — 2026-12-01

Package `deployments/2026-12-01` (commit `20d5a66`, 122 files) on `https://lomdot.education.gov.il/metodica/720/math/intro-func/03/`,
Kata components **draft** during the rounds (not published). Rounds with `Tools/kata-rounds/live-round.mjs` (headless Chrome,
a fresh launch link and a new pseudonymous learner `VADIM-QA-IF03-HE<comp>-<round>-1201` per round, one round at a time,
the unit's own `_test/drive.js` as the learner). Round files, outputs and the check: `../kata-rounds/2026-12-01/` (next to
the repo, not in it — the outputs hold launch data).

## Rounds — 19/19 PASS, every statement accepted (HTTP 200)

| Round | Component completed | Statements | Also checked |
|---|---|---|---|
| 01-RIGHT2 | true 1 | 29 | reload at S24 (S8 answered "7,2", sent `7.2`): lands on 24, nothing re-sent; S25 clicked in reverse key order |
| 01-WRONG | true 0 | 30 | no bar on s23: success true; S8 two wrong tries |
| 02-RIGHT | true 1 | 23 | reload at S32 (the S29 drag done): lands on 32, nothing re-sent |
| 02-K | true 0.75 | 22 | on the bar, 3 of 4 stations |
| 02-K1 | false 0.5 | 23 | one below: success false (the enforced bar) |
| 03-RIGHT | true 1 | 22 | the harder pair (004, 005) answered; the S41 explainer item |
| 03-K | true 0.667 | 23 | on the bar, 2 of 3 |
| 03-K1 | false 0.333 | 17 | one below: **the stop at S41** |
| 03-STOP | false 0 | 17 | the stop at S41 |
| 04-RIGHT | true | 6 | no question, no score; S47 applet screen ends it |
| 05-RIGHT | true 1 | 20 | S52 multi-select clicked in reverse key order |
| 05-K | true 0.667 | 22 | 4 of 6 ≥ 60 % |
| 05-K1 | false 0.5 | 22 | 3 of 6 |
| 06-RIGHT | true 1 | 10 | |
| 06-K | true 0.75 | 11 | 3 of 4 ≥ 60 % |
| 06-K1 | false 0.5 | 12 | |
| 07-RIGHT | true 1 | 10 | |
| 07-K | true 0.75 | 11 | |
| 07-K1 | false 0.5 | 11 | |

Every round ends with: the end (or stop) button disabled, a reload landing on the same screen with nothing re-sent and
the button still disabled. First state read on every fresh launch: 404 (`absent`).

The first run of 01-RIGHT failed on a **round-script slip**: after the reverse-order check of S25 the script never pressed
the forward button, so no `completed` was sent (its 27 statements were all accepted and every response matched).
Re-run as 01-RIGHT2 with a new learner and the end click: PASS. The failed run is left out of the response check.

## Runbook §3 — `check-responses.py --coverage`

19 rounds, 121 `answered`, **76 correct answers, 76 = Kata's `correctXapiResponsesPattern`**, 0 mismatch, 0 unknown id,
`completed` exactly once per round. The 6 "not answered" rows are 03-004/q1, 03-004/q2 and 03-005/q1 in the two stop
rounds, which end at S41 before the harder pair by design (guide §12.2: expected, not findings); the full 03 rounds
answer them.

## Slow 4G (Chrome preset, cache off) — `_test/kata-probe.mjs`, 02

S27-S28 right, a wrong drag on S29, reload. Cold launch: library 0.9–4.2 s, first media 5.9 s (0 of 2 before the
library), cover dropped at 6.7 s on 26. Reload: first state request at 6 ms, media 0 of 6 before the library, **cover
dropped at 8.1 s on screen 29** (the restore behind it), S29's three cards, its attempt and the Retry gate back, S27
finished, nothing re-sent. PASS.

## MOE metadata checker — `Check-Unit720.ps1`

Before the rounds (14:41) and after them (14:50): **identical** (`diff-runs.py`). 0 critical, 0 high, 0 medium. Low: 06
and 07 share the title "שאלת שיא" (the delivered metadata, the family norm). To check, each covered: the S25 / S52
multi-select click order (01-RIGHT2 and 05-RIGHT, reverse order, response = pattern) and 06-q3's multiplication sign
(06-RIGHT: the option text is sent by index from the catalogue, response = pattern).

## Not verified here

- Kata's routing after a fail (`recommendedAfterFail` 03 → 02): a test launch link has no platform.
- The live YouTube films on Kata (`played` / `paused`): headless rounds do not play them; checked on localhost with the
  real IFrame API (S11 on 01-005, the S41 popup on 03-003).
- Multi-tab (R9) and a stale `?v=` (R8): never run in any unit.
- The issue report reaching the response sheet: one report sent from 03 (HTTP 200); seeing the row needs sheet access.

## Published (2026-12-01, owner's word)

`send-metadata.ps1 -Publish`: the seven components published (HTTP 200 each); `-Status`: draft 0, published 7;
`retrieve-metadata.ps1 -FailOnDrift`: unit 1, components 7, items 27, warnings 0, no drift — the content is what the
rounds ran against. Publishing is reversible (`POST …/components/{key}/unpublish`).
