# Optimization report — 2026-12-01

Done before reporting pins the paths (ADDING-REPORTING-AND-RESUME §15.4), one class of file per commit,
following methodica-science-air-uses-01 (same engine family, same tools). Baseline:
[OPTIMIZATION-BASELINE.md](OPTIMIZATION-BASELINE.md).

| | Before | After |
|---|---|---|
| Shipped size | 48.42 MB (129 files) | **14.26 MB** (116 files) |
| Images (PNG + JPEG) | 38.14 MB (62) | 8.80 MB (51) |
| Clips | 7.94 MB (17) | 3.25 MB (17) |
| `styles.css` | 404,248 bytes | 280,417 bytes |
| Cold boot, largest component | 7.87 MB (01) | 0.57 MB (01) |

The remaining 1.26 MB of HTML is the five producer applets (bundled, not touched).

## Steps

| Commit | What |
|---|---|
| `2a35465` | Baseline, drawn boxes (`_test/measure-boxes.js`), the asset-contract guard (410/470) |
| `5643cb4` | 12 unused media deleted (5.28 MB) |
| `36a3556` | `pause-bar-1.svg` = `pause-bar-2.svg`: one file |
| `6806751` | 17 clips re-encoded ≤ 500 kbps (7.94 → 3.25 MB) |
| `3468830` | 47 images at ≤ 2 × drawn box, types kept (32.64 → 8.58 MB) |
| `c18875b` | No `?v=` on media; one `?v=` on every code reference (was four values) |
| `d62a81b` | `loading="lazy"` off landing screens, `data-src` clip, the swap in `goTo`, narration `preload="none"` |
| `a4c293e` | `styles.css` pruned |

## Boot (cold, Chrome, from a subpath — `_test/boot-bytes.js`)

| Component | Before | After | What it fetches now |
|---|---|---|---|
| 01 | 7,865,634 (23) | 568,162 (4) | the S0 cards: two stills + two clips |
| 02 | 2,250,289 (9) | 142,755 (2) | landing companion still + clip |
| 03 | 3,174,146 (7) | 167,760 (2) | same |
| 04 | 891,569 (2) | 149,949 (2) | S46 scholar + companion still |
| 05 | 648,471 (4) | 163,565 (2) | landing companion |
| 06 | 5,317,983 (5) | 252,462 (2) | landing companion |
| 07 | 2,323,383 (5) | 252,462 (2) | landing companion |

`_test/walk-media.js`: every screen 0-70 entered with both companions (142 entries) from a subpath — every
visible image loaded and drawn, every visible clip has a `src`, no 404, no page error.

## Clips

`docs-and-tools/reencode-clips.py` (rows in `reencode-clip-rows.md`): air-uses-01's line
`libx264 -profile:v high -preset slow -crf 24 -maxrate 440k -bufsize 880k -pix_fmt yuv420p -movflags +faststart -an`,
2 × the drawn box (only `yellow-climbing.mp4` shrinks, 800×692 → 692×598). SSIM 0.982–0.997, except the two
sprinkler clips (water spray): under the 440k cap they averaged 519–537 kbps and a smaller frame did not
help, so they take a 380k cap — 449 / 465 kbps, SSIM 0.93 full frame, 0.950 / 0.960 at the drawn 436×245,
checked by eye side by side.

## Images

`docs-and-tools/reencode-media.py` (air-uses-01's, rows in `reencode-rows.md`), boxes in
`media-display-boxes.json` measured on every screen with both companions. Largest gains: `peak-a-end.jpg`
5824×3264 → 2560×1435 (2.91 → 0.32 MB), `roy.png` 1024×1536 → 307×460 (2.04 → 0.05 MB), the twelve companion
stills 9.9 → 2.6 MB, `invitation.png` 1.76 → 0.39 MB (palette). Zoom targets keep their pixels (JPEG q82
only). The two sprinkler stills stay 24-bit (palette refused below quality 70). Checked by eye:
`invitation.png`, `green-scholar.png`, `basic-q1-clean.jpg`.

Names unchanged: never deployed to the MOE CDN. **After the first deployment a changed image or clip needs a
new name.**

## `styles.css`

`docs-and-tools/prune-css.js` (air-uses-01's): 1,185 rules and 87 list selectors naming one of 474 classes or
ids used nowhere, 1,314 declarations a later same-selector rule always overrides, 7 replaced `@keyframes`.
Proof: `_test/css-snapshot.js` in real Chrome, 166 states, 31,635 element records, **0 differences**; two
snapshots of the unpruned sheet also differ by 0.

## Guard

`node _test/verify-assets.js`: **445/445**. Mutations, each caught: an inline clip `src` / an inline `poster` /
an eager `<img>` off the landing screen, a case-wrong path, a stale `?v=` in one part, an eager template image,
an orphan file, a byte-identical copy.

## Not done

- **Fonts**: already two variable woff2 subsets (36 KB); nothing to gain.
- **Applets** (`assets/applet/*.html`, 1.15 MB, five files): the producer's bundles; each loads Google Fonts
  itself. Left as delivered.
- **Narration** `narration-s8.mp3` (213 KB): now fetched only on play; left as delivered.
