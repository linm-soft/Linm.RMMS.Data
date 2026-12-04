# Handoff compact — qa

schemaVersion: 1
feature: luu-tru
packKind: list
role: qa
status: blocked
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T12:24:30.000Z
taskId: task_650abeea
contentHash: sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507
priorHash: sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507
autoApprove: ON
e2eQa: ON
ios_test_phase: phase1_iphone
slash: /agent-qa-mobile

## Decisions
- changeScope: new_page (native `/luu-tru` · alias `/offline` · peer PatrolOffline)
- formPattern: phone list · segment local · **không** Kind B FilterBar/Export
- e2eQa: ON · yarn e2e-qa-mobile **1 run HARD** · cases A11,A10,A9,A3,P6,P6-2
- bundle: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · ios-phase=phase1_iphone
- verdict: **FAIL** · ok:false · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (adb install · emulator-5554 not found)
- align: blocked (no CORE PNG · cấm PASS visual)
- capture: **skip** (FAIL default) · **cấm** re-run CLI/Maestro/xcodebuild/assemble
- open questions: none
- qa_fail_rollback: Pending capture — giữ Pixel_2 adb stable rồi re-QA
- next: **cấm** completed · queue **failed** · review pending · store_capture=skip
- mfe / be: native_dual · BFF proxy :5202 · Step 4b N/A · **cấm** mfeStdUrl · **cấm ERP.***

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · early-stop |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS `#sc-luu-tru` | FAIL · no PNG |
| P6-CORE | Android OfflineQueue | FAIL · GAP-QA-E2E-MOB-02 |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- DES-MOB-PAT-OFFLINE `#sc-luu-tru` · NAV · SEG · BANNER · CARD · empty · guestGate · `#btn-sync`
- PNG: **none** under `qa/screens/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/ui/prototype/ios/index.html#sc-luu-tru
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/ui/prototype/android/index.html#sc-luu-tru

## API / tasks (ids only)
- FormMode↔API: local list · POST check-ins · POST incidents (P2) · optional offline-batch
- T-QA-LT: **fail**
- T-IOS-LT / T-AND-LT: prior Dev PASS (không re-claim)

## VERIFY
- e2e-qa-mobile: **FAIL** (1 run · adb install device not found after A10)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/qa/store/luu-tru/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/qa/store/luu-tru/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/STATUS.md
