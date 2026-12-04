# Handoff compact — qa

schemaVersion: 1
feature: giam-sat-tuan-duong
packKind: list
role: qa
status: fail
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-20T05:56:09.000Z
taskId: task_eafe240e
contentHash: sha256:giam-sat-tuan-duong-qa-fail-20261120
priorDevHash: sha256:giam-sat-tuan-duong-dev-20261120
bffContentHash: sha256:giam-sat-tuan-duong-bff-20261120
analyHash: sha256:giam-sat-tuan-duong-real-data-20261120
autoApprove: ON
e2eQa: ON
ios_test_phase: phase1_iphone
slash: /agent-qa-mobile

## Decisions
- changeScope: new_page (native list · SuperviseRoadPage · BY-URL `/giam-sat/tuan-duong` · **cấm** typed CRUD / gộp map-detail / ERP.*)
- formPattern: GET patrol/check-ins · patrolType=Tuần đường lock · summary · rich cards · filter sheet · seg→ban-do · card→detail · **không** POST
- e2eQa: ON · yarn e2e-qa-mobile **1 run HARD** · cases A11,A10,A9,A3,P6,P6-2
- bundle: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` (attempted)
- verdict: **FAIL** · ok:false · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (adb empty · early-stop)
- align: blocked (no CORE PNG · **cấm** PASS visual)
- capture: **skip** (FAIL default) · **cấm** re-run CLI/Maestro/xcodebuild/assemble
- open questions: none
- qa_fail_rollback: Pending capture — keep Pixel_2 attached (adb device) trước re-QA
- next: **cấm** completed · queue **failed** · review pending · store_capture=skip
- mfe / be: native · BFF patrol · Step 4b N/A · **cấm** mfeStdUrl · **cấm ERP.***
- runtime: API:5101 · BFF:5202 healthy · iPhone 17 Pro Max Booted · adb empty at gate
- DoR: **không PASS** · **không** yarn queue completed → queue `failed`

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · adb gate |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS `#sc-giam-sat-tuan-duong` | FAIL · no PNG |
| P6-CORE | Android list | FAIL · blocked |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- DES-MOB-SUP `#sc-giam-sat-tuan-duong` · SUP-01…10 · filter sheet · summary · RichCard
- PNG: **none** under `qa/screens/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/ui/prototype/ios/index.html#sc-giam-sat-tuan-duong
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/ui/prototype/android/index.html#sc-giam-sat-tuan-duong

## API / tasks (ids only)
- FormMode↔API: GET patrol/check-ins?patrolType=Tuần đường · Step 4b N/A
- T-GSTD-QA: **fail**
- T-GSTD-IOS/AND-LIST/FILTER/NAV: prior Dev PASS (không re-claim)

## VERIFY
- e2e-qa-mobile: **FAIL** (1 run · adb empty after A10)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/qa/store/giam-sat-tuan-duong/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/qa/store/giam-sat-tuan-duong/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/STATUS.md

<!-- compact schemaVersion=1 role=qa feature=giam-sat-tuan-duong taskId=task_eafe240e -->
