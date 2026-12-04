# Handoff compact — qa

schemaVersion: 1
feature: thong-bao
packKind: list
role: qa
status: blocked
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T10:35:30.000Z
taskId: task_9ff85d5c
autoApprove: ON
e2eQa: ON
ios_test_phase: phase1_iphone
slash: /agent-qa-mobile
contentHashPrior: sha256:thong-bao-analy-20261119
devContentHash: sha256:thong-bao-dev-impl-20261119a
qaContentHash: sha256:thong-bao-qa-e2e-20261119a

## Decisions
- changeScope: new_page (list inbox · reload · unread mark-read)
- formPattern: N/A
- e2eQa: ON · yarn e2e-qa-mobile **1 run HARD** · cases A11,A10,A9,A3,P6,P6-2
- bundle: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`
- verdict: **FAIL** · ok:false · GAP-QA-STORE-01 · GAP-QA-STORE-03 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9 PNG **PASS**(px) · A3/P6/P6-2 **FAIL**
- iOS: login stuck · assert `sc-home` FAIL · password empty @ hierarchy
- Android: ANR “System UI isn't responding” @ launch
- align: **blocked** (no CORE PNG · cấm PASS visual)
- capture: **skip** (FAIL default) · **cấm** re-run CLI/Maestro/xcodebuild/assemble
- open questions: none
- qa_fail_rollback: Pending capture — fix login→home + Android ANR rồi re-QA
- next: **cấm** completed · queue **failed** · review pending · store_capture=skip
- mfe / be: native · Notification BFF DONE · Step 4b SKIP · **cấm** mfeStdUrl · **cấm ERP.***

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | PASS (login PNG) |
| A9-LOGIN | demo login | PASS px · home FAIL |
| A3-CORE | iOS `#sc-thong-bao` | FAIL · GAP-QA-STORE-01 |
| P6-CORE | Android inbox | FAIL · GAP-QA-STORE-03 |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- DES-MOB-INBOX · OP-02 · OP-03 · OP-04 · OP-06 · `#sc-thong-bao`
- PNG CORE: **none** · A11/A9 under `qa/screens/` + `qa/store/thong-bao/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/ui/prototype/ios/index.html
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/ui/prototype/android/index.html

## API / tasks (ids only)
- GET notification/inbox · POST mark-read
- T-QA-TB: **fail**
- T-IOS/AND-LIST+MARK: prior Dev PASS (không re-claim)

## VERIFY
- e2e-qa-mobile: **FAIL** (1 run)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## UNCLEAR
- none

## Full paths
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/qa/store/thong-bao/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/qa/store/thong-bao/manifest.json
- prior dev: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/handoff/dev-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/STATUS.md
