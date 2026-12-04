# Handoff compact — qa

schemaVersion: 1
feature: cuc-nghiem-thu-danh-sach
packKind: list
role: qa
status: failed
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T04:25:52.000Z
taskId: task_23a2360f
priorTaskId: task_4a911d10
contentHash: sha256:e2e-fail-mob01-bundle-mismatch
autoApprove: ON
e2eQa: ON
ios_test_phase: phase1_iphone
slash: /agent-qa-mobile
verdict: fail

## Decisions
- changeScope: new_page (native dual list RO · GET patrol/nghiem-thu)
- formPattern: N/A (list RO · search + pager · no write)
- e2eQa: ON · yarn e2e-qa-mobile **1 run HARD** · cases A11,A10,A9,A3,P6,P6-2
- verdict: **FAIL** · ok:false · GAP-QA-E2E-MOB-01 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (launch `org.linmsoft.rmms` vs installed `com.drvn.rmms.store`)
- align: blocked (no CORE PNG · cấm PASS visual)
- capture: **skip** (FAIL default) · **cấm** re-run CLI/Maestro/xcodebuild/assemble
- open questions: none
- qa_fail_rollback: Pending capture — re-QA với `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`
- next: **cấm** completed · queue **failed** · review pending · store_capture=skip
- mfe / be: native · BFF catch-all · Step 4b N/A · **cấm** mfeStdUrl · **cấm ERP.***
- twin: hoat-dong-nghiem-thu-danh-sach shared_action

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · GAP-QA-E2E-MOB-01 |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS `#sc-cuc-nghiem-thu-danh-sach` | FAIL · no PNG |
| P6-CORE | Android list | FAIL · blocked |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- DES-MOB-ACCEPT-LIST `#sc-cuc-nghiem-thu-danh-sach` · PH-01..05 · data-testid=cuc-nghiem-thu-danh-sach
- PNG: **none** under `qa/screens/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/ui/prototype/ios/index.html#sc-cuc-nghiem-thu-danh-sach
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/ui/prototype/android/index.html#sc-cuc-nghiem-thu-danh-sach

## API / tasks (ids only)
- FormMode↔API: List RO → GET `patrol/nghiem-thu`
- T-QA-CUC-NGHIEM-THU-DANH-SACH: **fail**
- T-IOS/AND prior Dev PASS · **cấm** re-claim / assemble lần 2

## VERIFY
- e2e-qa-mobile: **FAIL** (1 run · A11 launch bundle mismatch)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## Full paths
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/qa/store/cuc-nghiem-thu-danh-sach/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/qa/store/cuc-nghiem-thu-danh-sach/manifest.json
- bugs: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/qa/bugs/cuc-nghiem-thu-danh-sach.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/STATUS.md

<!-- compact schemaVersion=1 role=qa feature=cuc-nghiem-thu-danh-sach taskId=task_23a2360f -->
