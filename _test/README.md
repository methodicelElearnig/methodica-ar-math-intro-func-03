# _test — checks and tools (never shipped)

jsdom and puppeteer-core live **outside OneDrive** (guide §10.1):

```powershell
$env:NODE_PATH = "$env:LOCALAPPDATA\lomda-test-tf\node_modules"
```

Run from the unit root.

| File | Kind | What |
|---|---|---|
| `verify-assets.js` | check, no deps | The asset contract: every reference resolves case-exact, one `?v=`, shared page tail, no dead or duplicate media, lazy media off landing screens, landing ≤ 1 MB. Exit 1 on failure. |
| `walk-media.js` | check, Chrome | Every screen of every component, both companions, from a subpath: visible images drawn, visible clips have a `src`, no 404, no page error. |
| `boot-bytes.js` | tool, Chrome | Media each component fetches at a cold boot (`LIST=1` lists them). |
| `measure-boxes.js` | tool, Chrome | Drawn box of every image and clip → input of `docs-and-tools/media-display-boxes.json`. |
| `css-snapshot.js` | tool, Chrome | Computed-style snapshot of every screen and quiz state; `--diff a b` proves a stylesheet edit changes nothing. |

| `harness.js` | library | jsdom boot of one component through the REAL loader, the stub library via `?xapiLib`. |
| `drive.js` | library | The scripted learner: answers through the page's own handlers (S8 box, guided picks included). |
| `verify-metadata.js` | check, jsdom | Every map entry against the catalogue; every right answer = Kata's pattern. |
| `verify-report.js` | check, jsdom | Statement flow per component (right / retry / wrong), pass lines, the 03 stop, hints, Back, video, guided, names. Groups as argv; `COMPS=02` filters. |
| `mutations.js` | check | Breaks one thing at a time and requires the suite to fail (`reporting`, `resume`, or both). |
| `kata-patterns.json` | data | Kata's `correctXapiResponsesPattern` for the 34 questions (read back 01.12.2026). |
| `xapi-720-k.js`, `xapi-720-l.js` | stub | The library stand-ins (sessionStorage state, `__stmts()`); localhost only. |

| `resume-flow.js` | check, jsdom | Reload scenarios: each screen shows the same before and after, nothing re-reported. `TAGS=vi8-retry` filters. |
| `write-guard.js` | check, jsdom | No write before the restore, failed read closes writes, the leave save, preloads, lazy media, deferred clips. |

Record: `docs-and-tools/REPORTING-RESUME.md`.

| File | Kind | What |
|---|---|---|
| `verify-arabic.js` | check, Chrome | What only the Arabic twin guarantees: no Hebrew in code, screens, applets or the issue form; ids; digits; direction marks. |
| `smoke-run.js`, `smoke.js` | tool, Chrome | Every question answered in real Chrome against Kata's patterns. |
