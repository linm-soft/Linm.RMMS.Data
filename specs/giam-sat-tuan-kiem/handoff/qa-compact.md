# Handoff compact — qa

schemaVersion: 1
feature: giam-sat-tuan-kiem
packKind: list
role: qa
status: fail
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-20T07:30:30.000Z
taskId: task_2db6c6fc
contentHash: sha256:giam-sat-tuan-kiem-qa-fail-20261120
priorDevHash: sha256:giam-sat-tuan-kiem-dev-20261120
analyHash: sha256:giam-sat-tuan-kiem-real-data-20261120
autoApprove: ON
e2eQa: ON
ios_test_phase: phase1_iphone
slash: /agent-qa-mobile

## Decisions
- changeScope: new_page (native list · SuperviseInspect · BY-URL `/giam-sat/tuan-kiem` · **cấm** typed CRUD / ERP.*)
- formPattern: GET patrol/check-ins · patrolType=Tuần kiểm lock · summary · rich cards · filter sheet · seg→ban-do · card→detail · **không** POST
- e2eQa: ON · yarn e2e-qa-mobile **1 run HARD** · cases A11,A10,A9,A3,P6,P6-2
- verdict: **FAIL** · ok:false · GAP-QA-E2E-LAUNCH-01 · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11 FAIL simctl launch `org.linmsoft.rmms` · A9/A3/P6/P6-2 **FAIL** (blocked · adb empty)
- align: blocked (no CORE PNG · **cấm** PASS visual)
- capture: **skip** (FAIL default) · **cấm** re-run CLI/Maestro/xcodebuild/assemble
- open questions: none
- qa_fail_rollback: Pending capture — ensure app installed on sim + Pixel attached (adb) trước re-QA
- next: **cấm** completed · queue **failed** · review pending · store_capture=skip
- mfe / be: native · BFF patrol · Step 4b N/A · **cấm** mfeStdUrl · **cấm ERP.***
- runtime: API:5101 · BFF:5202 healthy · iPhone 17 Pro Max Booted · adb empty
- DoR: **không PASS** · **không** yarn queue completed → queue `failed`

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · simctl |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS `#sc-giam-sat-tuan-kiem` | FAIL · no PNG |
| P6-CORE | Android list | FAIL · adb |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- DES-MOB-SUP `#sc-giam-sat-tuan-kiem` · SUP-01…10 · filter sheet · summary · RichCard
- PNG: **none** under `qa/screens/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/ui/prototype/ios/index.html#sc-giam-sat-tuan-kiem
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/ui/prototype/android/index.html#sc-giam-sat-tuan-kiem

## API / tasks (ids only)
- FormMode↔API: GET patrol/check-ins?patrolType=Tuần kiểm · Step 4b N/A
- T-GSTK-QA: **fail**
- T-GSTK-IOS/AND-LIST/FILTER/NAV: prior Dev PASS (không re-claim)

## VERIFY
- e2e-qa-mobile: **FAIL** (1 run · simctl launch after A10)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/qa/store/giam-sat-tuan-kiem/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/qa/store/giam-sat-tuan-kiem/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/STATUS.md

<!-- compact schemaVersion=1 role=qa feature=giam-sat-tuan-kiem taskId=task_2db6c6fc -->
