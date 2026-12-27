# Unit: methodica-ar-math-intro-func-03 (Arabic twin)

Arabic twin of `methodica-math-intro-func-03` (720 math, goal 21.3, "ייצוג גרפי וייצוג אלגברי").
Same code, behaviour, screens (0-70) and seven components as Hebrew. Everything a learner sees is Arabic.
Ranges: 01 = 0-25, 02 = 26-35, 03 = 36-45, 04 = 46-47, 05 = 48-54, 06 = 55-62, 07 = 63-70.

## Source and ported commits

- Translated from the Hebrew with the fixes of 21.12.2026 inside (Hebrew head `562d57d`): nothing to port.
- Metadata: committed as supplied (27.12.2026), then re-identified, two approved fixes and patterns
  (`docs-and-tools/METADATA-REVIEW.md`).

## Identity

| What | Value |
|---|---|
| `XAPI_ID_PREFIX` | `https://lomdot.education.gov.il/metodica/720/ar/math/intro-func/03/` |
| `XAPI_UNIT_ID`, slug | `methodica-ar-math-intro-func-03` (+ `-0N` per component) |
| Storage keys | `methodica_ar_math_intro_func_03_…`, `ar_introfunc03_selectedCharacter` |
| Server folder | `720/ar/math/intro-func/03/` |
| Shared library | unchanged: `720active/common/xapi-720-l.js` |
| Kata | drafts **inside the Hebrew unit** `methodica-math-intro-func-03`; a `methodica-ar-…` unit key is a 404 |

## Pass lines (as Hebrew)

01, 05, 06, 07: 60 % (06 and 07 promise 3 of 4). 02: 3 of 4 stations. 03: 2 of 3, else the component ends at S41.
04: no score.

## Different from Hebrew on purpose

- Text font Calibri / Carlito / Arial.
- Typed Arabic-Indic and Persian digits become 0-9: `quizInputChange` (quiz-engine.js), S8 (`if3ViInput`, unit.js), and the
  scooter and control-room applets. The scooter's box is a text box, because a number box refuses those digits.
- `20-xapi.js` strips invisible direction marks from answers.
- The issue form shows Arabic and sends the shared form's Hebrew value, kept as `\u` escapes.
- `XAPI_METADATA_FILE` and the fonts carry the pages' `?v=`.
- S64 picture: the Hebrew badge word on two shirts was replaced with the Arabic one already on the others (27.12.2026).

## Rules

- **Arabic text, Hebrew code.** Hebrew that code needs is a `\u` escape. `_test/verify-arabic.js` enforces it. It cannot
  read text inside pictures or clips: look at those by eye, enlarged.
- **Kata:** `send-metadata.ps1` creates drafts and never writes the unit; `-Publish` throws. Never add Arab sectors. The
  unit's Arabic title is a separate, title-only PATCH with the full `{he, ar}`. Key only through `KATA_API_KEY`.
  Read back with `retrieve-metadata.ps1 -UnitKey methodica-math-intro-func-03`.
- **Live rounds:** `_test/kata-rounds/` (usage in `make-rounds.js`); result in `docs-and-tools/LIVE-VERIFICATION-2026-12-27.md`.
- **Patterns:** `python -I docs-and-tools/patterns-by-rule.py list metadata`; stored in `_test/kata-patterns.json`.
- **Cache:** one `?v=` (now `2026122701ar`) on every tag and on `XAPI_METADATA_FILE`; move all together. After the first
  upload a changed picture, clip or sound gets a new name.
- `docs-and-tools/KATA-REGISTRATION.md`, `LIVE-VERIFICATION-2026-12-01.md`, `REPORTING-RESUME.md`, `OPTIMIZATION-*.md` and
  `reencode-*` are the Hebrew unit's records, kept for the design notes.
- Engine, graph and applet notes: the Hebrew repo's `CLAUDE.md`.
