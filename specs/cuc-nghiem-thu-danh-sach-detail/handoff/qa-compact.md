# Handoff compact — qa

schemaVersion: 1
feature: cuc-nghiem-thu-danh-sach-detail
packKind: sheet
role: qa
status: failed
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T04:52:49.000Z
taskId: task_2eaf1f05
contentHash: sha256:cntdd-detail-qa-e2e-mob02-20261119
priorContentHash: sha256:cntdd-detail-dev-dual-20261119
autoApprove: ON
e2eQa: ON
slash: /agent-qa-mobile
ios_test_phase: phase1_iphone
verdict: FAIL

## Decisions
- changeScope: new_page (native dual) · RO sheet `#sc-cuc-nghiem-thu-danh-sach-detail`
- formPattern: N/A (sheet detail RO · no submit)
- e2eQa: ON · yarn e2e-qa-mobile **1×** · `--skip-start` · `--skip-build` · `--bundle-id/--package-name=com.drvn.rmms.store`
- verdict: **FAIL** · ok:false · GAP-QA-E2E-MOB-02 · GAP-QA-STORE-01 · GAP-QA-STORE-03 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (abort · no adb emulator at CLI)
- align: blocked (no CORE PNG · cấm PASS visual)
- open questions: none
- qa_fail_rollback: Pending capture — boot Pixel_2 AVD adb stable rồi re-QA · **cấm** CLI lần 2 trong task
- next: **cấm** completed · queue **failed** · review pending · worker skip capture
- mfe / be: native · GET `patrol/nghiem-thu/{id}` · Step 4b N/A · **cấm** mfeStdUrl · **cấm ERP.***

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · not run |
| A9-LOGIN | demo login | FAIL · not run |
| A3-CORE | iOS `#sc-cuc-nghiem-thu-danh-sach-detail` | FAIL · no PNG |
| P6-CORE | Android detail | FAIL · GAP-QA-E2E-MOB-02 |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- DES-MOB-ACCEPT-DETAIL `#sc-cuc-nghiem-thu-danh-sach-detail` · NAV·FIELDS·EMPTY·LOADING · tabs:none · map:none
- PNG CORE: **none** under `qa/screens/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/ui/prototype/ios/index.html#sc-cuc-nghiem-thu-danh-sach-detail
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/ui/prototype/android/index.html#sc-cuc-nghiem-thu-danh-sach-detail

## API / tasks (ids only)
- FormMode↔API: View RO ↔ GET `patrol/nghiem-thu/{id}`
- T-QA-CUC-NGHIEM-THU-DANH-SACH-DETAIL: **fail**
- T-IOS / T-AND: prior Dev PASS (không re-claim)

## VERIFY
- e2e-qa-mobile: **FAIL** (1× · no CORE harvest · GAP-QA-E2E-MOB-02)
- BFF/API host listen: PASS · docker skip-start
- iOS/Android compile: prior Dev PASS
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/qa/store/cuc-nghiem-thu-danh-sach-detail/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/qa/store/cuc-nghiem-thu-danh-sach-detail/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/STATUS.md

<!-- compact schemaVersion=1 role=qa feature=cuc-nghiem-thu-danh-sach-detail taskId=task_2eaf1f05 -->
