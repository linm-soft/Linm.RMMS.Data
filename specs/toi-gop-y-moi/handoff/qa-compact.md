# Handoff compact — qa

schemaVersion: 1
feature: toi-gop-y-moi
packKind: sheet
role: qa
status: blocked
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T12:57:24.000Z
taskId: task_4b96c158
autoApprove: ON
e2eQa: ON
ios_test_phase: phase1_iphone
slash: /agent-qa-mobile
changeScope: new_page
analyHash: sha256:tgym-control-20261119a
bffContentHash: sha256:tgym-bff-20261119a

## Decisions
- thisAction: Sheet FEEDBACK-FORM · e2eQa ON · yarn e2e-qa-mobile **1 run HARD**
- formPattern: TextField+TextArea+ImageUpload+pin · primary POST · leave confirm
- cases: A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2
- bundle: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`
- verdict: **FAIL** · ok:false · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (adb empty @ CLI · early-stop)
- align: blocked (no CORE PNG · cấm PASS visual · cấm Read demo PNG missing)
- capture: **skip** (FAIL default) · **cấm** re-run CLI/Maestro/xcodebuild/assemble
- open questions: none
- qa_fail_rollback: Pending capture — giữ Pixel_2 adb stable rồi re-QA
- next: **cấm** completed · queue **failed** · review pending · store_capture=skip
- mfe / be: native · same BFF · Step 4b SKIP · **cấm** mfeStdUrl · **cấm ERP.***
- peer: `feedback` P1 **không** overwrite

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · early-stop |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS `#feedbackForm` | FAIL · no PNG |
| P6-CORE | Android form | FAIL · GAP-QA-E2E-MOB-02 |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- S-TGYM-01 · DES-MOB-FEEDBACK-FORM · FEEDBACK-FORM · #feedbackForm
- screenName · body · images · pins · btnSend · toastOk/pinFail · leaveModal
- PNG: **none** under `qa/screens/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/ui/prototype/ios/index.html
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/ui/prototype/android/index.html

## API / tasks (ids only)
- API-01 files/commit app-feedback · API-02 POST feedbacks · API-03 marks soft
- T-QA-TGYM-01: **fail**
- T-IOS-TGYM / T-AND-TGYM: prior Dev PASS (không re-claim)

## VERIFY
- e2e-qa-mobile: **FAIL** (1 run · adb empty @ CLI after A10)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/qa/store/toi-gop-y-moi/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/qa/store/toi-gop-y-moi/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/STATUS.md
