# Handoff compact — qa

schemaVersion: 1
feature: cuc-thien-tai
packKind: hub
role: qa
status: failed
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T06:01:48.000Z
taskId: task_007d8bf3
priorTaskId: task_b262ea61
contentHash: sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba
analyHash: sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba
autoApprove: ON
e2eQa: ON
ios_test_phase: phase1_iphone
slash: /agent-qa-mobile
verdict: fail

## Decisions
- changeScope: new_page (native dual hub · URL-MAP `/cuc/thien-tai` · api —)
- formPattern: N/A (hub · no submit)
- e2eQa: ON · yarn e2e-qa-mobile **1 run HARD** · cases A11,A10,A9,A3,P6,P6-2
- verdict: **FAIL** · ok:false · GAP-QA-E2E-MOB-01 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (launch `org.linmsoft.rmms` vs installed `com.drvn.rmms.store`)
- align: blocked (no CORE PNG · cấm PASS visual)
- capture: **skip** (FAIL default) · **cấm** re-run CLI/Maestro/xcodebuild/assemble
- open questions: none
- qa_fail_rollback: Pending capture — re-QA với `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`
- next: **cấm** completed · queue **failed** · review pending · store_capture=skip
- mfe / be: native · BFF none · Step 4b N/A · **cấm** mfeStdUrl · **cấm ERP.***
- twin: hoat-dong-thien-tai pending_confirm · 4 PlaceholderRow no to intentional

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · GAP-QA-E2E-MOB-01 |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS `#sc-cuc-thien-tai` | FAIL · no PNG |
| P6-CORE | Android hub | FAIL · blocked |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- DES-MOB-CUC-THIEN-TAI `#sc-cuc-thien-tai` · LAY-STORM · PH-HUB · data-testid=cuc-thien-tai
- PNG: **none** under `qa/screens/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/ui/prototype/ios/index.html#sc-cuc-thien-tai
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/ui/prototype/android/index.html#sc-cuc-thien-tai

## API / tasks (ids only)
- FormMode↔API: N/A · API catalog: none · BFF: none · Step 4b N/A
- T-QA-E2E: **fail**
- T-IOS-HUB / T-AND-HUB prior Dev PASS · **cấm** re-claim / assemble lần 2

## VERIFY
- e2e-qa-mobile: **FAIL** (1 run · A11 launch bundle mismatch)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## UNCLEAR
- none

## Full paths
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/qa/store/cuc-thien-tai/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/qa/store/cuc-thien-tai/manifest.json
- bugs: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/qa/bugs/cuc-thien-tai.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/STATUS.md

<!-- compact schemaVersion=1 role=qa feature=cuc-thien-tai taskId=task_007d8bf3 -->
