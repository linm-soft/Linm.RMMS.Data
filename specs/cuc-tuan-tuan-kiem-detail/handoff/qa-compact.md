# Handoff compact — qa

schemaVersion: 1
feature: cuc-tuan-tuan-kiem-detail
packKind: sheet
role: qa
status: blocked
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T03:04:12.000Z
taskId: task_0244e1a9
contentHash: sha256:cttkd-detail-qa-fail-launch-20261119
priorContentHash: sha256:cttkd-detail-dev-dual-20261119
autoApprove: ON
e2eQa: ON
ios_test_phase: phase1_iphone
slash: /agent-qa-mobile
verdict: FAIL

## Decisions
- changeScope: new_page (native dual sheet RO · GET patrol/findings/{id})
- formPattern: N/A (detail RO · no submit)
- e2eQa: ON · yarn e2e-qa-mobile **1× HARD** · cases A11,A10,A9,A3,P6,P6-2
- bundle: CLI default `org.linmsoft.rmms` (packet không set store flags)
- verdict: **FAIL** · ok:false · GAP-QA-LAUNCH-01 · GAP-QA-STORE-03 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (simctl launch die · no PNG)
- align: blocked (no CORE PNG · cấm PASS visual)
- capture: **skip** (FAIL default) · **cấm** re-run CLI/Maestro/xcodebuild/assemble
- open questions: none
- qa_fail_rollback: Pending capture — store bundle `com.drvn.rmms.store` + --skip-start/--skip-build rồi re-QA
- next: **cấm** completed · queue **failed** · review pending · worker skip capture
- mfe / be: GET `{id}` · host :5101/:5202 listen · **cấm** mfeStdUrl · **cấm ERP.***

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · no PNG · simctl |
| A9-LOGIN | demo login | FAIL · not reached |
| A3-CORE | iOS `#sc-cuc-tuan-tuan-kiem-detail` | FAIL · no PNG |
| P6-CORE | Android detail | FAIL · GAP-QA-STORE-03 |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- DES-MOB-PATROL-INSPECT-DETAIL `#sc-cuc-tuan-tuan-kiem-detail` · PH-10 · data-testid=cuc-tuan-tuan-kiem-detail
- PNG CORE: **none** · `qa/screens/` empty
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/ui/prototype/ios/index.html#sc-cuc-tuan-tuan-kiem-detail
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/ui/prototype/android/index.html#sc-cuc-tuan-tuan-kiem-detail

## API / tasks (ids only)
- FormMode↔API: View RO → GET `patrol/findings/{id}`
- T-QA-CTTKD: **fail**
- T-IOS / T-AND: prior Dev PASS (không re-claim)

## VERIFY
- e2e-qa-mobile: **FAIL** (1× · simctl launch org.linmsoft.rmms · no CORE)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/qa/store/cuc-tuan-tuan-kiem-detail/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/qa/store/cuc-tuan-tuan-kiem-detail/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/STATUS.md

<!-- compact schemaVersion=1 role=qa feature=cuc-tuan-tuan-kiem-detail taskId=task_0244e1a9 -->
