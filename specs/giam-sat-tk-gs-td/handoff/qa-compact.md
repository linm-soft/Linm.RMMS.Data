# Handoff compact — qa

schemaVersion: 1
feature: giam-sat-tk-gs-td
packKind: list
role: qa
status: fail
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-20T09:13:08.000Z
taskId: task_cf763cbc
contentHash: sha256:giam-sat-tk-gs-td-qa-fail-20261120
priorDevHash: sha256:giam-sat-tk-gs-td-dev-20261120
realDataHash: sha256:giam-sat-tk-gs-td-real-data-20261120
autoApprove: ON
e2eQa: ON
ios_test_phase: phase1_iphone
slash: /agent-qa-mobile

## Decisions
- changeScope: new_page (native journal · SuperviseRoadJournal · BY-URL `/giam-sat/tk-gs-td` · **cấm** map / invent / ERP.*)
- formPattern: RO bulk GET check-ins · patrolType=Tuần đường · pageSize 500 · chat↔card · group · summary · sign sheet · **không** POST check-in mới
- e2eQa: ON · yarn e2e-qa-mobile **1 run HARD** · cases A11,A10,A9,A3,P6,P6-2
- verdict: **FAIL** · ok:false · GAP-QA-E2E-MOB-01 · GAP-QA-STORE-01 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (simctl launch `org.linmsoft.rmms` ≠ `com.drvn.rmms.store`)
- align: blocked (no CORE PNG · **cấm** PASS visual)
- capture: **skip** (FAIL default) · **cấm** re-run CLI/Maestro/xcodebuild/assemble
- open questions: none
- qa_fail_rollback: Pending capture — re-QA với `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`
- next: **cấm** completed · queue **failed** · review pending · store_capture=skip
- mfe / be: native · BFF patrol · Step 4b DONE prior · **cấm** mfeStdUrl · **cấm ERP.***
- runtime: API:5101 · BFF:5202 healthy · iPhone 17 Pro Max Booted · Pixel_2 attached at start
- DoR: **không PASS** · **không** yarn queue completed → queue `failed`

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · org.linmsoft.rmms |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS `#sc-giam-sat-tk-gs-td` | FAIL · no PNG |
| P6-CORE | Android journal | FAIL · blocked |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- SUP-JRN-01…09 · DES-MOB-JRN · FILTER · SIGN · `#sc-giam-sat-tk-gs-td`
- PNG: **none** under `qa/screens/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/ui/prototype/ios/index.html#sc-giam-sat-tk-gs-td
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/ui/prototype/android/index.html#sc-giam-sat-tk-gs-td

## API / tasks (ids only)
- FormMode↔API: GET patrol/check-ins?patrolType=Tuần đường&pageSize=500 · POST receiver-sign+clear (prior Dev)
- T-GSTJ-QA: **fail**
- T-GSTJ-BE-SIGN/IOS/AND-LIST/FILTER/SIGN-UI/NAV: prior Dev PASS (không re-claim)

## VERIFY
- e2e-qa-mobile: **FAIL** (1 run · simctl launch after A10)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/qa/store/giam-sat-tk-gs-td/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/qa/store/giam-sat-tk-gs-td/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/STATUS.md

<!-- compact schemaVersion=1 role=qa feature=giam-sat-tk-gs-td taskId=task_cf763cbc -->
