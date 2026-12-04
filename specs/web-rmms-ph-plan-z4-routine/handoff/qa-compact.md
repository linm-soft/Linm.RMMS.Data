# Handoff compact — qa

schemaVersion: 1
feature: web-rmms-ph-plan-z4-routine
packKind: list
role: qa
status: failed
skillVersion: 2026.09.05.03
contentHash: sha256:c3084afe902a4b86f77c5b2cae2f72c06584b3d6cbaf79379778f68a305a94d5
writtenAt: 2026-11-14T04:16:00.000Z
taskId: task_0ce9e4ce
autoApprove: true
e2eQa: ran
qa_confirm: reject
verdict: FAIL
sourceFormReady: no
changeScope: edit_page
route_confirm: hub-focus stub

## Decisions
- method: e2e runtime · docker PASS · start:std PASS (reuse PID 25332 · **no** kill) · yarn e2e-qa S0,S1,QA-20 --skip-start
- CLI ok:true · **≠** visual · **cấm** PASS static-only
- S0 **FAIL**: UI Tuần đường + «Ghim vị trí hiện tại» · không hub PH-HUB Zone4
- S1 **FAIL**: cùng Tuần đường skeleton · không Zone4×«Bảo dưỡng thường xuyên»
- QA-20 **FAIL**: 404 `/web-rmms-ph-plan-z4-routine/new` · pack RO/hub stub N/A create
- T-QA-HUB/TYP/TAB FAIL · LIST/FILTER/CRUD/FORM N/A
- **cấm** phase=done · queue **failed** · qa_fail_rollback · QA không sửa FE/BE

## Inventory (slim)
| id | label | controlHint | qa |
|----|-------|-------------|-----|
| hub.planZone4 | planZone4 | Accordion | S0/S1 miss |
| hub.planRoutine | planRoutine | Placeholder | S0/S1 miss «Chưa có màn hình.» |
| hub.placeholder | placeholder | Text RO | S0/S1 miss |
| list.* | — | — | N/A P1 |
| auth.gate | login | Navigate | login env OK |
| std.alias | PH-STD | Navigate | S0/S1 land ≠ hub |

## Screens / zones (ids only)
- PH-HUB / PH-STD: S0/S1 wrong (patrol Tuần đường) · expect planZone4Routine
- PH-LIST deferred · QA-20 /new = 404
- screens: qa/screens/{S0,S1,QA-20}.png
- mfeStdUrl: http://localhost:9301/web-rmms-ph-plan-z4-routine

## API / tasks (ids only)
- Live: none · T-BE-NONE-01 N/A retest
- T-QA-HUB-01 FAIL · T-QA-TYP-01 FAIL · T-QA-TAB-01 FAIL
- GAP-QA-E2E-VIS/FEAT/DESIGN/ENDUSER P0 · GAP-QA-QA20-RO P2

## UNCLEAR
- alias Navigate hub-focus land → patrol (peer z3-routine same class) · Dev investigate
- none blocking handoff FAIL packet

## Full paths
- scenarios: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-routine/qa/scenarios.md
- screens: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-routine/qa/screens/
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-routine/handoff/dev-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-routine/STATUS.md
