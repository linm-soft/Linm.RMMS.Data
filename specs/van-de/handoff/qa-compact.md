# Handoff compact — qa

schemaVersion: 1
feature: van-de
packKind: list
role: qa
status: fail
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T18:09:38.000Z
taskId: task_af8b82f8
slash: /agent-qa-mobile
autoApprove: ON
e2eQa: ON
contentHash: sha256:van-de-qa-fail-20261120
contentHashPrior: sha256:van-de-dev-20261120

## Decisions
- changeScope: new_page · list INC-L · `#sc-van-de` · filter sheet+chips+orgBand
- e2eQa: ON · yarn e2e-qa-mobile · **1 run** · A4-IPAD DEFER · **cấm** start:std / mfeStdUrl
- store_qa: **skip_capture** (CLI FAIL · worker default)
- align_confirm: **blocked** · no A3/P6 PNG · skip CORE Read
- verdict: **FAIL** · ok:false
- root cause: iOS sim missing `org.linmsoft.rmms` · simctl launch code=4
- API :5101 + BFF :5202 healthy · A10-BFF PASS · `--skip-start`
- Android Pixel_2 booted · cases not reached (blocked at iOS launch)
- HARD: no 2nd CLI/Maestro/xcodebuild/assemble in this task
- next: Pending capture re-run when queue allows · review may skip capture
- open questions: none · GAP-F-VD-04 siblings pending_confirm

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Quản lý vấn đề | LargeTitle | INC-L · blocked E2E |
| filter.sheet | Lọc | Bottom sheet | not exercised |
| chips/orgBand | status/severity/summary | Chip/Band | not exercised |
| fabCreate/banner.vis | write-nav | FAB/Banner | not exercised |

## Screens / zones (ids only)
- DES-MOB-VD-LIST · INC-L · #sc-van-de · filter.sheet · chips · orgBand · banner.vis · fabCreate
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/ui/prototype/ios/index.html#INC-L
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/ui/prototype/android/index.html#INC-L
- mfeStdUrl=cấm

## VERIFY / Store
- A10-BFF: PASS
- A11-LAUNCH / A9 / A3 / P6 / P6-2: FAIL (launch / not reached)
- PNG: none under `qa/screens/` · store skip_capture
- Gaps: GAP-MOB-E2E-LAUNCH-01 · GAP-MOB-E2E-CAPTURE-01 · GAP-MOB-E2E-VIS-01 (block)

## UNCLEAR
- none

## Full paths
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/qa/scenarios.md
- capture: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/qa/store/van-de/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/qa/store/van-de/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/STATUS.md
- prior dev: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/handoff/dev-compact.md
