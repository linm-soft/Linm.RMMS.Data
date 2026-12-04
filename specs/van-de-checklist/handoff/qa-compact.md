# Handoff compact — qa

schemaVersion: 1
feature: van-de-checklist
packKind: sheet
role: qa
status: blocked
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-20T09:53:47.000Z
taskId: task_061d5cbb
contentHash: sha256:van-de-checklist-qa-sheet-20261120
priorDevHash: sha256:van-de-checklist-dev-20261120
analyHash: sha256:van-de-checklist-ch-20261120
autoApprove: ON
e2eQa: ON
ios_test_phase: phase1_iphone
slash: /agent-qa-mobile

## Decisions
- changeScope: new_page (sheet INC-CFG · `/van-de/checklist` · pick→tabs/lines CRUD→confirm · **cấm** Kind A–G / invent van-de* / ERP.* / mfeStdUrl / bottom-sheet)
- formPattern: DES-MOB-INC-CFG · `#incCfgPage` owns chrome · Admin delete packageCode
- e2eQa: ON · yarn e2e-qa-mobile **1 run HARD** · cases A11,A10,A9,A3,P6,P6-2 · `--skip-start`
- verdict: **FAIL** · ok:false · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (simctl launch `org.linmsoft.rmms` · installed=`com.drvn.rmms.store` · adb empty)
- align: blocked (no CORE PNG · cấm PASS visual)
- capture: **skip** (FAIL default) · **cấm** re-run CLI/Maestro/xcodebuild/assemble
- open questions: none
- qa_fail_rollback: Pending capture — align CLI bundle ↔ `com.drvn.rmms.store` + Pixel adb rồi re-QA
- next: queue task **completed** · store_capture=skip · Pending capture `cap_task_061d5cbb` · review pending
- mfe / be: native_dual · App→Mobile.Bff · Step 4b N/A · **cấm** mfeStdUrl · **cấm ERP.***

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · simctl launch |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS `#incCfgPage` | FAIL · no PNG |
| P6-CORE | Android sheet | FAIL · early-stop |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- #incCfgPage · DES-MOB-INC-CFG · #assetSearch · #assetPickList · #tabs · #checklist · #checklist-confirm · #errorBanner · #btnAddTab · #btnAddLine
- PNG: **none** under `qa/screens/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/ui/prototype/ios/index.html
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/ui/prototype/android/index.html

## API / tasks (ids only)
- GET integration/asset-types · GET/POST/PATCH/DELETE incident/checklist tabs·lines · BFF live · Step 4b N/A
- T-QA-VDC: **fail**
- T-IOS-VDC / T-AND-VDC: prior Dev PASS (không re-claim)

## VERIFY
- e2e-qa-mobile: **FAIL** (1 run · simctl launch after A10)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/qa/store/van-de-checklist/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/qa/store/van-de-checklist/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/STATUS.md
