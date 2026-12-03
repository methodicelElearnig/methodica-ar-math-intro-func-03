# Optimization baseline — 2026-12-01

Taken after hygiene (`8d36b90`) and the metadata commit (`776c64a`), before any optimization
(ADDING-REPORTING-AND-RESUME §15.4 step 1), following methodica-science-air-uses-01 (same engine family,
same tools). "Shipped" = the seven component folders, `unit-assets/`, `unit-css/`, `unit-js/` and `metadata/`.

| | Bytes | Files |
|---|---|---|
| Shipped | 48,423,057 | 129 |
| Images (JPEG 20,039,751 / 35 + PNG 18,099,760 / 27 + SVG 14,881 / 12) | 38,154,392 | 74 |
| Clips (MP4, all silent) | 7,943,650 | 17 |
| Audio (narration S8) | 212,785 | 1 |
| HTML (seven pages 113,943 + five producer applets 1,146,457) | 1,260,400 | 12 |
| `unit-css/styles.css` (+ `fonts.css`) | 404,972 | 2 |
| `unit-js/` (+ seven `script.js`) | 281,552 | 13 |
| Fonts (two variable woff2) | 35,988 | 2 |
| `metadata/` | 129,318 | 8 |

Per folder: 01 = 970,498 (applets) · 02 = 11,939 · 03 = 14,046 · 04 = 229,283 (applet) · 05 = 11,651 ·
06 = 14,742 · 07 = 14,286 · unit-assets = 46,347,539. Every medium lives in `unit-assets/`.

## Boot (cold, Chrome, from a subpath — `_test/boot-bytes.js`)

| Component | Media fetched at boot | Bytes | Largest |
|---|---|---|---|
| 01 | 23 | 7,865,634 | `invitation.png` 1.76 MB (S2), `three-functions-three-graphs.png` 0.88 MB (S13) |
| 02 | 9 | 2,250,289 | `garden-courtyard.jpg` 0.79 MB (S31) |
| 03 | 7 | 3,174,146 | `roy.png` 2.04 MB (S43) |
| 04 | 2 | 891,569 | `yellow-scholar.png` 0.68 MB (S46) |
| 05 | 4 | 648,471 | |
| 06 | 5 | 5,317,983 | `peak-a-end.jpg` 2.91 MB (S62), `peak-a-drone.jpg` 1.20 MB (S59) |
| 07 | 5 | 2,323,383 | |

Why: no `<img>` in the markup carries `loading="lazy"`, every question image is written eagerly by a
`questions.js` template into screens built at `DOMContentLoaded`, and the S14 clip and the S8 narration
carry an inline `src` with `preload="auto"`. `yellow-standing.png` is fetched by every component.

## Images

Drawn boxes: `media-display-boxes.json`, measured on every screen 0-70 with both companions
(`_test/measure-boxes.js`). Far over 2 × box:

| File | Natural | Drawn | Bytes |
|---|---|---|---|
| `peak-a-end.jpg` (S62) | 5824×3264 | 1280×636 | 2,911,096 |
| `peak-a-drone.jpg` (S59) | 4368×2448 | 1280×636 | 1,202,488 |
| `roy.png` (S43-44) | 1024×1536 | 153×230 | 2,043,917 |
| `invitation.png` (S2) | 1536×1024 | 687×487 | 1,762,590 |
| the twelve companion stills (`green-*` / `yellow-*.png`) | up to 1100 tall | 245–408 tall | 9,906,546 |
| `three-functions-three-graphs.png` (S13) | — | 537×193 | 884,673 |

Zoom targets (inside `.img-zoom-wrap`) keep their natural size: `advanced-q1.png`, `advanced-q4.jpg`,
`basic-q1-clean.jpg`, `garden-courtyard.jpg`, `learning-q1.png`, `linear-graph-3x-selection-trim.png`,
`standard-a-q1-trim.png`, `standard-a-q4.jpg`.

**Dead (named by no code, 12 files, 5,276,095 bytes):** `invitation-text.png` (1.49 MB; the ticket text is
baked into `invitation.png`), `garden.jpg`, `peak-b-sport-day-end.jpg` and `peak-b-opening-sport-day-plan.jpg`
(the `-scouts` versions are drawn), `advanced-q3.jpg`, `guided.jpg`, `guided-1-4.jpg`, `standard-b-q1.png`
(all four redrawn as live SVG), `basic-q1.jpg`, `standard-a-q2.jpg` (the `-clean` versions are drawn),
`linear-graphs-correct-incorrect-2line.png` (the `-black` version is drawn), `hint/cursor.svg`. Five of
them are named in comments only, which the donor guard counted as a reference — the guard here strips
comments first.

`pause-bar-1.svg` = `pause-bar-2.svg` byte for byte.

Versioned media (should take a new name instead, §15.2 rule 6): `learning-q1.png?v=`, `learning-q2.jpg?v=`,
`yellow-cheese-puff.mp4?v=`, `narration-s8.mp3?v=`.

## Clips

| File | Frame | kbps | Drawn (design px) | Bytes |
|---|---|---|---|---|
| `yellow-sprinkler.mp4` (S50) | 800×450 | 2,517 | 436×245 | 1,155,473 |
| `green-sprinkler.mp4` (S50) | 800×450 | 2,345 | 436×245 | 978,822 |
| `green-reading.mp4` (S36) | 696×798 | 1,398 | 324×372 | 905,264 |
| `green-climbing.mp4` (S55, S63) | 800×478 | 1,161 | 500×299 | 873,001 |
| `monster-duo-green-yellow.mp4` (S14) | 564×656 | 1,230 | 368×428 | 617,080 |
| `green-scratching.mp4` (S23) | 464×800 | 860 | 242×418 | 539,934 |
| `green-lift.mp4` (S42) | 600×540 | 748 | 396×356 | 486,058 |
| `yellow-climbing.mp4` (S55, S63) | 800×692 | 920 | 346×299 | 466,931 |
| `green-sunglasses.mp4` (S0) | 474×596 | 544 | 318×299 | 353,928 |
| `yellow-warmup.mp4` (S23) | 608×694 | 500 | 366×418 | 252,128 |
| `green-popcorn.mp4` (S48) | 424×586 | 498 | 249×344 | 249,134 |
| `yellow-cheese-puff.mp4` (S42) | 378×720 | 486 | 187×356 | 245,063 |
| `yellow-palette.mp4` (S0) | 640×702 | 381 | 318×299 | 193,012 |
| `green-point-on-head.mp4` (S26) | 458×586 | 269 | 291×372 | 176,259 |
| `yellow-asking.mp4` (S36) | 494×716 | 323 | 257×372 | 166,581 |
| `yellow-popcorn.mp4` (S48) | 326×692 | 313 | 162×344 | 160,228 |
| `yellow-smart.mp4` (S26) | 356×706 | 243 | 188×372 | 124,754 |

## Fonts

Two Assistant variable woff2 subsets (Hebrew 8,736 + Latin 27,252), `@font-face` in
`unit-assets/fonts/fonts.css`; no Google Fonts link in the unit. The five applets load Google Fonts
themselves (producer bundles, not touched).

## styles.css

403,524 bytes, the template engine's sheet plus this unit's `if3-` rules.

## Guard

`node _test/verify-assets.js` (copied from air-uses-01, retargeted, comments stripped before the
"named by" check): **410/470** on this baseline; the 60 failures are the work list above (12 dead files,
1 duplicate, 34 eager images or clips off the landing screen in the markup, 12 eager template images, 1 `?v=`
mismatch across components — four values in use).
