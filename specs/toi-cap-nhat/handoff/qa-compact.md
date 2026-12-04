# Handoff compact — qa

schemaVersion: 1
feature: toi-cap-nhat
packKind: sheet
role: qa
status: blocked
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T11:07:39.000Z
taskId: task_f81065dc
contentHashPrior: sha256:tcn-control-20261119a
analyHash: sha256:tcn-control-20261119a
autoApprove: ON
e2eQa: ON
ios_test_phase: phase1_iphone
slash: /agent-qa-mobile

## Decisions
- changeScope: new_page (sheet ME-INFO · dual PUT · leave dirty · **không** gộp shell)
- formPattern: 3 TextField (fullName*/phone/email) + primary dual PUT · dirty leave confirm
- e2eQa: ON · yarn e2e-qa-mobile **1 run HARD** · cases A11,A10,A9,A3,P6,P6-2
- bundle: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` (sim installed)
- verdict: **FAIL** · ok:false · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (adb empty @ CLI · early-stop)
- align: blocked (no CORE PNG · cấm PASS visual)
- capture: **skip** (FAIL default) · **cấm** re-run CLI/Maestro/xcodebuild/assemble
- open questions: none
- qa_fail_rollback: Pending capture — giữ Pixel_2 adb stable (đủ RAM) rồi re-QA
- next: **cấm** completed · queue **failed** · review pending · store_capture=skip
- mfe / be: native · GET/PUT auth/profile · PUT integration/users/me/profile 404 OK · Step 4b N/A · **cấm** mfeStdUrl · **cấm ERP.***
- peer: me-profile **không** overwrite

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · early-stop |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS `#infoSheet` | FAIL · no PNG |
| P6-CORE | Android sheet | FAIL · GAP-QA-E2E-MOB-02 |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- S-TCN-01 · DES-MOB-INFO · ME-INFO · `#infoSheet`
- pageTitle · fullName* · phone · email · btnSave · toastOk/formError · leaveModal
- PNG: **none** under `qa/screens/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/ui/prototype/ios/index.html
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/ui/prototype/android/index.html

## API / tasks (ids only)
- GET auth/profile · PUT auth/profile · PUT integration/users/me/profile (404 OK)
- T-TCN-QA-01: **fail**
- T-TCN-IOS/AND-01..03: prior Dev PASS (không re-claim) · T-BE n/a

## VERIFY
- e2e-qa-mobile: **FAIL** (1 run · adb empty @ CLI after A10)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/qa/store/toi-cap-nhat/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/qa/store/toi-cap-nhat/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/STATUS.md
