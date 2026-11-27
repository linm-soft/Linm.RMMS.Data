# Handoff compact — qa

schemaVersion: 1
feature: web-rmms-ph-plan-z2-routine
packKind: list
role: qa
status: failed
skillVersion: 2026.09.05.03
contentHash: sha256:a5a4bf4a29f9f0e2feb670392823bcaf3a660dc0da9a3a28df66dc7089059d8f
writtenAt: 2026-11-14T02:08:00.000Z
taskId: task_19c61d63
autoApprove: true
e2eQa: ran
qa_confirm: reject
verdict: FAIL
sourceFormReady: no
changeScope: edit_page
route_confirm: hub-focus stub

## Decisions
- method: e2e runtime · docker PASS · start:std PASS (reuse · **no** kill) · yarn e2e-qa S0,S1,QA-20 --skip-start
- CLI `ok:true` ≠ visual · **cấm** PASS static-only
- S0 **FAIL**: UI Tuần đường (patrol) · không hub PH-HUB Zone2
- S1 **FAIL**: cùng shell patrol · không Zone2×«Bảo dưỡng thường xuyên»
- QA-20 **FAIL**: 404 `/web-rmms-ph-plan-z2-routine/new` · pack RO/hub stub N/A create
- T-QA-HUB/TYP/TAB FAIL · LIST/FILTER/CRUD/FORM N/A
- **cấm** phase=done · queue **failed** · qa_fail_rollback · QA không sửa FE/BE

## Inventory (slim)
| id | label | controlHint | qa |
|----|-------|-------------|-----|
| hub.planZone2 | planZone2 | Accordion | S0/S1 miss |
| hub.planRoutine | planRoutine | Placeholder | S0/S1 miss «Chưa có màn hình.» |
| hub.placeholder | placeholder | Text RO | S0/S1 miss |
| list.* | — | — | N/A P1 |
| auth.gate | login | Navigate | login env OK |
| std.alias | PH-STD | Navigate | S0/S1 land ≠ hub |

## Screens / zones (ids only)
- PH-HUB / PH-STD: S0+S1 wrong (patrol) · expect planZone2Routine
- PH-LIST deferred · QA-20 /new = 404
- screens: qa/screens/{S0,S1,QA-20}.png
- mfeStdUrl: http://localhost:9301/web-rmms-ph-plan-z2-routine

## API / tasks (ids only)
- Live: none · T-BE-NONE-01 N/A retest
- T-QA-HUB-01 FAIL · T-QA-TYP-01 FAIL · T-QA-TAB-01 FAIL
- GAP-QA-E2E-VIS/FEAT/DESIGN/ENDUSER P0 · GAP-QA-QA20-RO P2

## UNCLEAR
- S0/S1 capture land ≠ alias Navigate hub-focus (Dev investigate · peer z1-routine S0 same class)
- none blocking handoff FAIL packet

## Full paths
- scenarios: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-routine/qa/scenarios.md
- screens: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-routine/qa/screens/
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-routine/handoff/dev-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-routine/STATUS.md
