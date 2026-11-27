# Handoff compact — qa

schemaVersion: 1
feature: web-rmms-ph-plan-z1-routine
packKind: list
role: qa
status: failed
skillVersion: 2026.09.05.03
contentHash: sha256:a10ee507a56d3bb47486f5cc7f76d73baf2c7ef7c55f67d10f0f6b8fb2f12aba
writtenAt: 2026-11-14T01:20:00.000Z
taskId: task_25ba54a3
autoApprove: true
e2eQa: ran
qa_confirm: reject
verdict: FAIL
sourceFormReady: no
changeScope: edit_page
route_confirm: hub-focus stub

## Decisions
- method: e2e runtime · docker PASS · start:std PASS (reuse PID · **no** kill) · yarn e2e-qa S0,S1,QA-20
- CLI `ok:true` ≠ visual · **cấm** PASS static-only
- S0 **FAIL**: UI Tuần đường (patrol) · không hub PH-HUB
- S1 **PASS**: hub «Kế hoạch bảo trì» · Zone1×«Bảo dưỡng thường xuyên» + «Chưa có màn hình.» · không Nav list
- QA-20 **FAIL**: 404 `/web-rmms-ph-plan-z1-routine/new` · pack RO/hub stub N/A create
- T-QA-HUB-01 FAIL · TYP/TAB PASS(S1) · LIST/FILTER/CRUD/FORM N/A
- **cấm** phase=done · queue **failed** · qa_fail_rollback · QA không sửa FE/BE

## Inventory (slim)
| id | label | controlHint | qa |
|----|-------|-------------|-----|
| hub.planZone1 | planZone1 | Accordion | S1 PASS · S0 miss |
| hub.planRoutine | planRoutine | Placeholder | S1 PASS giữ «Chưa có màn hình.» |
| hub.placeholder | placeholder | Text RO | S1 PASS |
| list.* | — | — | N/A P1 |
| auth.gate | login | Navigate | login env OK |
| std.alias | PH-STD | Navigate | S0 miss hub · S1 hit |

## Screens / zones (ids only)
- PH-HUB / PH-STD: S1 Aligned · S0 wrong (patrol)
- PH-LIST deferred · QA-20 /new = 404
- screens: qa/screens/{S0,S1,QA-20}.png
- mfeStdUrl: http://localhost:9301/web-rmms-ph-plan-z1-routine

## API / tasks (ids only)
- Live: none · T-BE-NONE-01 N/A retest
- T-QA-HUB-01 FAIL · T-QA-TYP-01 PASS(S1) · T-QA-TAB-01 PASS(S1)
- GAP-QA-E2E-VIS/FEAT/DESIGN/ENDUSER P0 · GAP-QA-QA20-RO P2

## UNCLEAR
- S0 capture timing / post-login land ≠ alias Navigate (Dev investigate)
- none blocking handoff FAIL packet

## Full paths
- scenarios: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z1-routine/qa/scenarios.md
- screens: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z1-routine/qa/screens/
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z1-routine/handoff/dev-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z1-routine/STATUS.md
