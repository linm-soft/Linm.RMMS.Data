# Handoff compact — qa

schemaVersion: 1
feature: cuc-mang-luoi-detail
packKind: sheet
role: qa
status: blocked
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T17:48:49.000Z
taskId: task_13698443
autoApprove: ON
e2eQa: ON
ios_test_phase: phase1_iphone
verdict: FAIL

## Decisions
- changeScope: new_page (native dual) · RO sheet `#sc-cuc-mang-luoi-detail`
- formPattern: N/A (sheet detail RO · no submit)
- e2eQa: ON · yarn e2e-qa-mobile **1×** · ios_test_phase=phase1_iphone · A4 DEFER
- store_qa: run_store · capture **skip** (CLI FAIL)
- verdict: **FAIL** · **cấm** completed / phase=review
- T-QA-CUC-MANG-LUOI-DETAIL: FAIL · A10-BFF PASS · launch iOS FAIL
- root: CLI default launch `org.linmsoft.rmms` ≠ sim installed `com.drvn.rmms.store`
- infra: API/BFF host :5101/:5202 healthy · docker rebuild NU1301 401
- open questions: none · next=`qa_fail_rollback`

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title / navBack | Chi tiết tuyến / Mạng lưới | LinmTopBar | not verified live |
| code/name/routeKind/roadClass | Mã/Tên/Loại/Cấp | DetailField RO | not verified live |
| parent / notes | Tuyến cha / Ghi chú | DetailField | not verified live |
| emptyMiss / btnRetry / toast / loading | miss / retry / err / load | EmptyChrome / Button / Toast / Busy | not verified live |

## Screens / zones (ids only)
- DES-MOB-CUC-NET-DETAIL · `#sc-cuc-mang-luoi-detail` · NAV·FIELDS·EMPTY·LOADING · tabs:none
- PNG: **none** (qa/screens empty)
- store: qa/store/cuc-mang-luoi-detail/ CAPTURE+manifest FAIL
- reviewUrlIos/Android: dual proto `#sc-cuc-mang-luoi-detail`

## API / tasks (ids only)
- FormMode↔API: View RO ↔ API-01 GET `integration/road-routes/{id}`
- T-QA-CUC-MANG-LUOI-DETAIL · **FAIL** · T-QA-TAB-01 cite FAIL
- gaps: GAP-QA-STORE-01 · GAP-QA-STORE-03 · GAP-QA-E2E-02
- A10-BFF **PASS** · OUT: mfeStdUrl · CLI lần 2 · static-only PASS · kill worker

## UNCLEAR
- none (launch fail conclusive for this run)

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/qa/store/cuc-mang-luoi-detail/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/qa/store/cuc-mang-luoi-detail/manifest.json
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/handoff/dev-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/STATUS.md
