# Handoff compact — qa

schemaVersion: 1
feature: chup-hien-truong
packKind: sheet
role: qa
status: blocked
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-20T02:53:14.000Z
taskId: task_cb8a0a1a
contentHash: sha256:chup-hien-truong-qa-sheet-20261120
priorDevHash: sha256:chup-hien-truong-dev-sheet-20261120
analyHash: sha256:chup-hien-truong-control-hint-20261120
autoApprove: ON
e2eQa: ON
ios_test_phase: phase1_iphone
slash: /agent-qa-mobile

## Decisions
- changeScope: new_page (BY-URL `/chup-hien-truong` · `#sc-vis-capture` · peer vis-capture keep)
- formPattern: PhotoRow · Loc/Acc/Class/Sev · Primary Gắn · Secondary Bỏ qua · Pattern B · DES-MOB-GPS-DENY
- e2eQa: ON · yarn e2e-qa-mobile **1 run HARD** · cases A11,A10,A9,A3,P6,P6-2
- verdict: **FAIL** · ok:false · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (simctl launch `org.linmsoft.rmms` · adb empty)
- align: blocked (no CORE PNG · cấm PASS visual)
- capture: **skip** (FAIL default) · **cấm** re-run CLI/Maestro/xcodebuild/assemble
- open questions: none
- qa_fail_rollback: Pending capture — install correct iOS bundle + Pixel adb rồi re-QA
- next: **cấm** completed · queue **failed** · review pending · store_capture=skip
- mfe / be: native_dual · App→Mobile.Bff · Step 4b SKIP · **cấm** mfeStdUrl · **cấm ERP.***

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · simctl launch |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS `#sc-vis-capture` | FAIL · no PNG |
| P6-CORE | Android sheet | FAIL · GAP-QA-E2E-MOB-02 |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- sc-vis-capture · sectionPhoto · photos · rowLoc · rowAcc · rowClass · rowSev · btnAttach · btnSkip · validationBanner · gpsDeny
- PNG: **none** under `qa/screens/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/ui/prototype/ios/index.html#sc-vis-capture
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/ui/prototype/android/index.html#sc-vis-capture

## API / tasks (ids only)
- FormMode↔API: AiVision/Incident/Patrol · BFF live · Step 4b SKIP
- T-QA-CHT: **fail**
- T-IOS-CHT / T-AND-CHT: prior Dev PASS (không re-claim)

## VERIFY
- e2e-qa-mobile: **FAIL** (1 run · simctl launch after A10)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/qa/store/chup-hien-truong/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/qa/store/chup-hien-truong/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/STATUS.md
