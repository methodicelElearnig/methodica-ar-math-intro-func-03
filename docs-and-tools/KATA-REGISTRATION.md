> Record of the Hebrew unit `methodica-math-intro-func-03`, kept for reference. It does not describe the Arabic twin.

# Kata registration — 2026-12-01

The unit was new to Kata; `metadata/` (authored by the unit owner, `order` of 07 fixed 6 → 7) was the source.
**From this send on, Kata is the source of truth**: before any change that ends in a package, run
`retrieve-metadata.ps1` and diff `metadata/` against `metadata-from/`.

| Step | Command | Result |
|---|---|---|
| Read-only check | GET objective, unit, 7 component keys | objective `MOE.MATH.G8.ALG.INTRO-FUNC.ITF.GRAPH-ALG-LINK` 200; unit and components 404 |
| Dry run | `send-metadata.ps1 -DryRun` | created=35, updated=1, failed=0 |
| Preflight | `send-metadata.ps1 -Preflight` | absent=8, exists=0 |
| **Live send** (unit owner's OK) | `send-metadata.ps1` | **created=35** (1 unit, 7 components, 27 items, all HTTP 201), **updated=1** (03 `recommendedAfterFail` → 02), failed=0 |
| Read back | `retrieve-metadata.ps1 -FailOnDrift` | unit=1, components=7, items=27, warnings=0, no drift |
| Status | `send-metadata.ps1 -Status` | draft=7, published=0 |

The API key came from `$env:KATA_API_KEY` and was never written to the repo or a log.

## Kata vs `metadata/`

Same values everywhere, except fields Kata owns:

- `correctXapiResponsesPattern` and `xapiInteractionComponents`, computed by Kata for all **34** questions
  (S8 + 33 quiz screens). The response layer (Phase 3) must emit these strings exactly.
- `createdAt` / `updatedAt` = the send time; unit `manufacturer` `310` → `מתודיקה` (Kata derives it from the key's group).

Non-choice patterns, for the response layer:

| Question | Screen | Type | Pattern |
|---|---|---|---|
| 01-004 q1 | S8 | numeric | `7.2` |
| 02-001 q1 | S27 | performance | `g(1)[.]2[,]שיעור x של הנקודה הראשונה[.]1[,]…[,]שיעור y של הנקודה השלישית[.]1` (9 steps) |
| 02-002 q1 | S29 | matching | `(1, 9)[.]מקום 1 על הגרף (השמאלי)[,](4, 6)[.]מקום 2 על הגרף (האמצעי)[,](7, 3)[.]מקום 3 על הגרף (הימני)` |
| 02-003 q2 | S32 | performance | `שיעור x של הנקודה[.]10[,]שיעור y של הנקודה[.]900` |
| 03-001 q1 | S37 | performance | `f(1)[.]2[,]…[,]שיעור y של הנקודה השלישית[.]6` (9 steps) |
| 03-002 q1 | S38 | performance | `שיעור x של הנקודה[.]2[,]שיעור y של הנקודה[.]8` |
| 05-001 q1 | S49 | numeric | `65` |
| 05-002 q1 | S50 | numeric | `20` |
| 05-005 q1 | S53 | performance | `חברה[.]דרכים[,]מחיר[.]נמוך יותר` |
| 06-001 q1 | S57 | performance | `שיעור x של הנקודה[.]5[,]שיעור y של הנקודה[.]22[,]גובה הרחפן במטרים[.]22` |
| 07-001 q1 | S65 | performance | `שיעור y של הנקודה המסומנת[.]160[,]המחיר של ארבע חולצות בשקלים[.]160` |
| 07-001 q3 | S68 | performance | `שיעור y של הנקודה המסומנת[.]40[,]המחיר בשקלים[.]40` |

Every other question is `choice`; its pattern is the option text from `answers` (multi-select S25, S52 joined
with `[,]` in `answers` order).

## Not done

- **Publish**: the components stay `draft`. Publishing is reversible (`POST …/components/{key}/unpublish`), but it
  puts the unit in the platform catalogue. It waits for the unit owner, after the live rounds (Phase 8).
- No `arab-sector` / `druze-sector` / `bedouin-sector`; no Arabic title (no Arabic twin).
