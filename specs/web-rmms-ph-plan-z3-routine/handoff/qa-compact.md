# Handoff compact — qa

schemaVersion: 1
feature: web-rmms-ph-plan-z3-routine
packKind: list
role: qa
status: failed
skillVersion: 2026.09.05.03
contentHash: sha256:13148b7ce89971583069e65c9616ea7cddb1633755c59d6078a2aed009094bdb
writtenAt: 2026-11-14T03:25:00.000Z
taskId: task_1aafbdcb
autoApprove: true
e2eQa: ran
qa_confirm: reject
verdict: FAIL
sourceFormReady: no
changeScope: edit_page
route_confirm: hub-focus stub

## Decisions
- method: e2e runtime · docker PASS · start:std PASS (reuse PID 25332 · **no** kill) · yarn e2e-qa S0,S1,QA-20 --skip-start
- CLI ok:false · S0 GAP-QA-E2E-BLANK-01 · S1/QA-20 CLI PASS ≠ visual · **cấm** PASS static-only
- S0 **FAIL**: splash «Đang tải hệ thống...» · không hub PH-HUB Zone3
- S1 **FAIL**: UI Tuần đường (patrol) · không Zone3×«Bảo dưỡng thường xuyên»
- QA-20 **FAIL**: 404 `/web-rmms-ph-plan-z3-routine/new` · pack RO/hub stub N/A create
- T-QA-HUB/TYP/TAB FAIL · LIST/FILTER/CRUD/FORM N/A
- **cấm** phase=done · queue **failed** · qa_fail_rollback · QA không sửa FE/BE

## Inventory (slim)
| id | label | controlHint | qa |
|----|-------|-------------|-----|
| hub.planZone3 | planZone3 | Accordion | S0/S1 miss |
| hub.planRoutine | planRoutine | Placeholder | S0/S1 miss «Chưa có màn hình.» |
| hub.placeholder | placeholder | Text RO | S0/S1 miss |
| list.* | — | — | N/A P1 |
| auth.gate | login | Navigate | login env OK |
| std.alias | PH-STD | Navigate | S0/S1 land ≠ hub |

## Screens / zones (ids only)
- PH-HUB / PH-STD: S0 splash · S1 wrong (patrol) · expect planZone3Routine
- PH-LIST deferred · QA-20 /new = 404
- screens: qa/screens/{S0,S1,QA-20}.png
- mfeStdUrl: http://localhost:9301/web-rmms-ph-plan-z3-routine

## API / tasks (ids only)
- Live: none · T-BE-NONE-01 N/A retest
- T-QA-HUB-01 FAIL · T-QA-TYP-01 FAIL · T-QA-TAB-01 FAIL
- GAP-QA-E2E-BLANK/VIS/FEAT/DESIGN/ENDUSER P0 · GAP-QA-QA20-RO P2

## UNCLEAR
- S0 splash vs S1 patrol land · alias Navigate hub-focus (Dev investigate · peer z2-routine same class)
- none blocking handoff FAIL packet

## Full paths
- scenarios: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-routine/qa/scenarios.md
- screens: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-routine/qa/screens/
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-routine/handoff/dev-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-routine/STATUS.md
