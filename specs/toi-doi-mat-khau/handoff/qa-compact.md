# Handoff compact — qa

schemaVersion: 1
feature: toi-doi-mat-khau
packKind: sheet
role: qa
status: blocked
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T09:07:13.000Z
taskId: task_d988df40
contentHashPrior: sha256:tdmk-sa-20261119a
analyHash: sha256:tdmk-control-20261119a
autoApprove: ON
e2eQa: ON
ios_test_phase: phase1_iphone
slash: /agent-qa-mobile

## Decisions
- changeScope: new_page (sheet ME-PASSWORD · POST Auth · leave dirty · **không** gộp shell)
- formPattern: 3 SecureField + policy rules + primary POST · confirm local only
- e2eQa: ON · yarn e2e-qa-mobile **1 run HARD** · cases A11,A10,A9,A3,P6,P6-2
- bundle: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` (installed sim+emu)
- verdict: **FAIL** · ok:false · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (adb empty @ CLI · early-stop)
- align: blocked (no CORE PNG · cấm PASS visual)
- capture: **skip** (FAIL default) · **cấm** re-run CLI/Maestro/xcodebuild/assemble
- open questions: none
- qa_fail_rollback: Pending capture — giữ Pixel_2 adb stable rồi re-QA
- next: **cấm** completed · queue **failed** · review pending · store_capture=skip
- mfe / be: native · POST auth/change-password · Step 4b N/A · **cấm** mfeStdUrl · **cấm ERP.***
- peer: me-profile **không** overwrite pwd

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · early-stop |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS `#passwordSheet` | FAIL · no PNG |
| P6-CORE | Android sheet | FAIL · GAP-QA-E2E-MOB-02 |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- S-TDMK-01 · DES-MOB-PASSWORD · ME-PASSWORD · `#passwordSheet`
- pageTitle · currentPassword · newPassword · againPassword · ruleLength/Digit/Match · showPass · btnSave · toastOk/formError · leaveModal
- PNG: **none** under `qa/screens/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/ui/prototype/ios/index.html
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/ui/prototype/android/index.html

## API / tasks (ids only)
- API-01 POST auth/change-password { currentPassword, newPassword }
- T-QA-TDMK-01: **fail**
- T-IOS-TDMK / T-AND-TDMK: prior Dev PASS (không re-claim) · T-BE n/a

## VERIFY
- e2e-qa-mobile: **FAIL** (1 run · adb empty @ CLI after A10)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/qa/store/toi-doi-mat-khau/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/qa/store/toi-doi-mat-khau/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/STATUS.md
