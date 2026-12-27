# Live verification - 2026-12-27

Package `2026-12-27` (commit `f98bc10`, `?v=2026122701ar`) on the CDN; 7 Arabic components, drafts in Kata.

- Kata read back after the send: 7 components, 27 items, 34 questions equal `metadata/`; the 7 Hebrew components unchanged.
  Then a title-only PATCH added the unit's Arabic title; nothing else in the unit changed.
- Rounds: **25 of 25 pass**, 473 statements, all accepted, no console error, no Hebrew on any page.
- Responses: 90 of 90 correct answers equal Kata's pattern; all 34 questions answered right at least once.
  `check-responses.py` also lists 15 "not answered" and 4 "completed 0 times", all by design: 3 in 03-STOP, the rest in the
  four rounds that end part-way (two VIDEO, two SLOW4G).

| Round | Component `completed` |
|---|---|
| 01 RIGHT / K / K1 / WRONG | true 1 / true 0.667 / false 0.333 / false 0 |
| 02 RIGHT / K / K1 | true 1 / true 0.75 / false 0.5 |
| 03 RIGHT / K / MOE / STOP | true 1 / true 0.667 / true 0.667 / false 0.333, ends at S41 |
| 04 RIGHT | true, no score |
| 05 RIGHT / K / K1 | true 1 / true 0.667 / false 0.5 |
| 06 and 07, RIGHT / K / K1 | true 1 / true 0.75 / false 0.5 |
| 01, 03 VIDEO | real YouTube player, S11 and the S41 popup: `played` and `paused` accepted |
| 01, 03 SLOW4G | resume on the same screen and state, nothing re-sent |

- Reloads part-way in every RIGHT round and after the end in every full round: state back, nothing re-sent.
- Arabic-Indic digits typed on S8, S27 and S68, reported in ordinary digits.
- Multi-selects S25 and S52 clicked in reverse order: response equals the pattern. 06-q3 (multiplication sign) too.
- Applet and accordion gates were opened by the script, not solved; `smoke-run.js` covers the applets.

Ministry checker (`Check-Unit720.ps1`, Hebrew key): critical 1, high 0, medium 0, low 2, to check 6.
- Critical: no Arab sectors. Expected, the Ministry adds them.
- Low: 06 and 07 share a title, in both languages. To check: the multi-select order and the sign above, covered in Arabic.

Tool note: the first 04-RIGHT run (day 1227) hung because the probe waited for ever, apparently on a lost Chrome connection. The page
was driven separately without a fault, the probe got a time limit, and the re-run (day 1227b) passed. The two VIDEO rounds are
from day 1227, the other 23 from 1227b. Rounds were pinned to IPv4 (`M720_HOST_RULES`).

Not checked here: S8's narration by ear; an issue report sent from a live page; Kata's routing after a fail.
