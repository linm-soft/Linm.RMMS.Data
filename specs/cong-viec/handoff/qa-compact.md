# Handoff compact — qa

schemaVersion: 1
feature: cong-viec
packKind: list
role: qa
status: fail
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T22:01:28.000Z
taskId: task_6fd3c195
autoApprove: ON
e2eQa: ON
slash: /agent-qa-mobile
changeScope: new_page
contentHash: sha256:cong-viec-qa-fail-adb-20261120a
contentHashPrior: sha256:cong-viec-dev-dual-20261120a
bffContentHash: sha256:cong-viec-bff-20261120
analyHash: sha256:cong-viec-control-hint-20261120

## Decisions
- formPattern: N/A (list + filter · no write primary DoD; `?mode=assign` embed)
- thisAction: List GV-W dual · GET work-orders + road-routes/search · filter sheet+orgBand · hub qlHat · peer toast
- verdict: **FAIL** · CLI e2e-qa-mobile ×1 `ok=false` · A10-BFF PASS · A11/A9/A3/P6 blocked · visual **SKIP** (no CORE PNG)
- error: `Không có emulator adb · GAP-QA-E2E-MOB-02` (Pixel_2 start exited before boot)
- **cấm** re-run Maestro/xcodebuild/assemble · worker skip capture → Pending capture / review code
- mfeStdUrl: — (**cấm**)
- runtime: API:5101 · BFF:5202 healthy · iPhone 17 Pro Max Booted · Android adb empty · bundle=`com.drvn.rmms.store`
- DoR: **không PASS** · **không** yarn queue completed → queue `failed` · qa_fail_rollback / Pending capture
- open questions: none
- next: Pending capture re-run e2e (attach emulator adb) + `/agent-review-mobile` when capture PASS / worker review-code path

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Danh sách công việc | LargeTitle | not captured |
| btnFilter | Lọc | Toolbar | not captured |
| orgBand | summary/group | Band | not captured |
| search | Tìm kiếm công việc… | SearchField | not captured |
| hubAssign | Giao việc xử lý | HubRow | not captured |
| card.* | title/org/facts/status | Card | not captured |
| act.* | chat/progress/log/estimate | Icon | not captured |
| export/CRUD | — | OUT | cấm invent |

## Screens / zones (ids only)
- DES-MOB-CV-LIST · GV-W · WORK-L · filter.sheet · row-mnt-hub · mnt-search · orgBand · DES-MOB-CV-ACTIONS
- PNG: none (adb abort) · store `qa/store/cong-viec/` manifest ok=false
- reviewUrlIos/Android = prototype/ios|android/index.html#GV-W · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- A10-BFF PASS · GET work-orders / road-routes not exercised in UI
- **T-CV-QA-01** FAIL (capture) · deps T-CV-IOS/AND done

## Debt
- **GAP-QA-E2E-MOB-02** — no emulator adb at CLI
- **GAP-QA-STORE-01** · **GAP-MOB-E2E-VIS-01** — no CORE PNG
- Android emulator process exited before sys.boot_completed

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/qa/store/cong-viec/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/qa/store/cong-viec/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/STATUS.md
