# Handoff compact — qa

schemaVersion: 1
feature: cuc-ke-hoach-thong-tin-detail
packKind: sheet
role: qa
status: blocked
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T20:45:41.000Z
taskId: task_74539383
contentHash: sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034
autoApprove: ON
e2eQa: ON
slash: /agent-qa-mobile
ios_test_phase: phase1_iphone
verdict: FAIL

## Decisions
- changeScope: new_page (native dual) · RO sheet `#sc-cuc-ke-hoach-thong-tin-detail`
- formPattern: N/A (sheet detail RO · no submit)
- e2eQa: ON · yarn e2e-qa-mobile **1×** · `--skip-start` · `--skip-build` · `--bundle-id/--package-name=com.drvn.rmms.store`
- verdict: **FAIL** · ok:false · GAP-QA-STORE-01 · GAP-QA-STORE-03 · GAP-MOB-E2E-VIS-01 · GAP-QA-E2E-FLOW-01
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (Maestro `sc-home` · cold start = Đăng nhập)
- align: blocked (no CORE PNG · cấm PASS visual)
- open questions: none
- qa_fail_rollback: Pending capture sửa wait login/`f-user` rồi deep link list→row→detail · **cấm** CLI lần 2 trong task
- next: **cấm** completed · queue **failed** · review pending · worker skip capture

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · sc-home |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS `#sc-cuc-ke-hoach-thong-tin-detail` | FAIL · no PNG |
| P6-CORE | Android detail | FAIL · GAP-QA-STORE-03 |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- DES-MOB-PLAN-INFO-DETAIL `#sc-cuc-ke-hoach-thong-tin-detail` · NAV·FIELDS·EMPTY·LOADING · tabs:none
- PNG CORE: **none** under `qa/screens/`
- debug: `_maestro_ios|android/.../step-004-assertCondition-sc-home.png` (login · not CORE)
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/ui/prototype/ios/index.html#sc-cuc-ke-hoach-thong-tin-detail
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/ui/prototype/android/index.html#sc-cuc-ke-hoach-thong-tin-detail

## API / tasks (ids only)
- FormMode↔API: View RO ↔ GET `maintenance/work-orders/{id}`
- T-QA-PLAN-INFO-DETAIL: **fail**
- T-IOS / T-AND: prior Dev PASS (không re-claim)

## VERIFY
- e2e-qa-mobile: **FAIL** (1× · no CORE harvest)
- BFF/API host listen: PASS · docker skip-start
- iOS/Android compile: prior Dev PASS

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/qa/store/cuc-ke-hoach-thong-tin-detail/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/qa/store/cuc-ke-hoach-thong-tin-detail/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/STATUS.md
