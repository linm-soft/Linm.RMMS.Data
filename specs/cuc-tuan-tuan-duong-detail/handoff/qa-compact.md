# Handoff compact — qa

schemaVersion: 1
feature: cuc-tuan-tuan-duong-detail
packKind: sheet
role: qa
status: blocked
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T01:26:30.000Z
taskId: task_dcd94e88
contentHash: sha256:a3daad73+cttd-detail-qa-fail-store01-03-20261119
priorContentHash: sha256:a3daad73+cttd-detail-dev-dual-20261119
autoApprove: ON
e2eQa: ON
ios_test_phase: phase1_iphone
slash: /agent-qa-mobile
verdict: FAIL

## Decisions
- changeScope: new_page (native dual sheet RO · GET patrol/sessions/{id})
- formPattern: N/A (detail RO · no submit)
- e2eQa: ON · yarn e2e-qa-mobile **1× HARD** · cases A11,A10,A9,A3,P6,P6-2
- bundle: `--bundle-id/--package-name=com.drvn.rmms.store` · `--skip-start` · `--skip-build`
- verdict: **FAIL** · ok:false · GAP-QA-STORE-01 · GAP-QA-STORE-03 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9 PNG **PASS** · MAESTRO-IOS/AND **FAIL** (assert `sc-home`) · A3/P6/P6-2 **FAIL**
- align: blocked (no CORE PNG · cấm PASS visual)
- capture: **skip** (FAIL default) · **cấm** re-run CLI/Maestro/xcodebuild/assemble
- open questions: none
- qa_fail_rollback: Pending capture — fix store login (password keep → home) rồi re-QA · keep store bundle
- next: **cấm** completed · queue **failed** · review pending · worker skip capture
- mfe / be: GET `{id}` · host :5101/:5202 listen · **cấm** mfeStdUrl · **cấm ERP.***

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | PASS · PNG |
| A9-LOGIN | demo login | PASS PNG · job FAIL (pass empty) |
| A3-CORE | iOS `#sc-cuc-tuan-tuan-duong-detail` | FAIL · no PNG |
| P6-CORE | Android detail | FAIL · GAP-QA-STORE-03 |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- DES-MOB-CTTDD `#sc-cuc-tuan-tuan-duong-detail` · PH-10 · data-testid=cuc-tuan-tuan-duong-detail
- PNG CORE: **none** · A11/A9 only under `qa/screens/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/ui/prototype/ios/index.html#sc-cuc-tuan-tuan-duong-detail
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/ui/prototype/android/index.html#sc-cuc-tuan-tuan-duong-detail

## API / tasks (ids only)
- FormMode↔API: View RO → GET `patrol/sessions/{id}`
- T-QA-CUC-TUAN-TUAN-DUONG-DETAIL: **fail**
- T-IOS / T-AND: prior Dev PASS (không re-claim)

## VERIFY
- e2e-qa-mobile: **FAIL** (1× · Maestro stop @ sc-home · no CORE)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/qa/store/cuc-tuan-tuan-duong-detail/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/qa/store/cuc-tuan-tuan-duong-detail/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/STATUS.md

<!-- compact schemaVersion=1 role=qa feature=cuc-tuan-tuan-duong-detail taskId=task_dcd94e88 -->
