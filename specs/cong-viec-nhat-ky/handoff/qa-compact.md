# Handoff compact — qa

schemaVersion: 1
feature: cong-viec-nhat-ky
packKind: list
role: qa
status: fail
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T00:16:40.000Z
taskId: task_93baa4be
autoApprove: ON
e2eQa: ON
slash: /agent-qa-mobile
changeScope: new_page
contentHash: sha256:cong-viec-nhat-ky-qa-fail-adb-20261120a
contentHashPrior: sha256:cong-viec-nhat-ky-dev-20261120a
bffContentHash: sha256:cong-viec-nhat-ky-bff-20261120
analyHash: sha256:cong-viec-nhat-ky-control-hint-20261120

## Decisions
- formPattern: N/A (readonly timeline · FormMode=view · write none)
- thisAction: WORK-G · WO header · timeline derive P1 · empty/retry · entry act.log done · back → cong-viec
- verdict: **FAIL** · CLI e2e-qa-mobile ×1 `ok=false` · A10-BFF PASS · A11/A9/A3/P6 blocked · visual **SKIP** (no CORE PNG)
- error: `Không có emulator adb · GAP-QA-E2E-MOB-02` (Pixel_2 prep dropped before CLI gate)
- **cấm** re-run Maestro/xcodebuild/assemble · worker skip capture → Pending capture / review code
- mfeStdUrl: — (**cấm**) · OUT: …/logs · invent POST · ERP.* · export · typed CRUD
- runtime: API:5101 · BFF:5202 healthy · iPhone 17 Pro Max Booted · Android adb empty · bundle=`com.drvn.rmms.store`
- DoR: **không PASS** · **không** yarn queue completed → queue `failed` · qa_fail_rollback / Pending capture
- open questions: none
- next: Pending capture re-run e2e (attach emulator adb) + `/agent-review-mobile` when capture PASS / worker review-code path

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Nhật ký công việc | LargeTitle/TopBar | not captured |
| woHeader.* | code/title/status/route/type | Card RO | not captured |
| timeline.* | mốc xử lý | TimelineList | not captured |
| empty/retry/back | Chưa có nhật ký | Empty + ghost | not captured |
| roHint | Nhật ký chỉ xem… | Caption | not captured |
| export/CRUD/POST/logs | — | OUT | cấm invent |

## Screens / zones (ids only)
- `#sc-cv-nhat-ky` · `DES-MOB-CVNK` · `WORK-G` · FormMode=view
- `#wo-header` · `#timeline` · `#empty` · `#banner-missing` · `#ro-hint` · `#toast` · `#loading`
- PNG: none (adb abort) · store `qa/store/cong-viec-nhat-ky/` manifest ok=false
- reviewUrlIos/Android = prototype/ios|android/index.html#sc-cv-nhat-ky · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- A10-BFF PASS · GET maintenance/work-orders/{id} not exercised in UI
- **T-CVNK-QA-01** FAIL (capture) · deps T-IOS/AND-CVNK done · T-BE-CVNK-HIST defer

## Debt
- **GAP-QA-E2E-MOB-02** — no emulator adb at CLI
- **GAP-QA-STORE-01** · **GAP-MOB-E2E-VIS-01** — no CORE PNG
- Android emulator process not attached when e2e gate ran

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/qa/store/cong-viec-nhat-ky/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/qa/store/cong-viec-nhat-ky/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/STATUS.md
