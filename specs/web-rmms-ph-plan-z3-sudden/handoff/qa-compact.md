# Handoff compact — qa

schemaVersion: 1
feature: web-rmms-ph-plan-z3-sudden
packKind: list
role: qa
status: failed
skillVersion: 2026.09.05.03
contentHash: sha256:787be66858da7f14aa9300922f9196c22180d1364231dc797063bd6167b9ee45
writtenAt: 2026-11-14T04:00:00.000Z
taskId: task_5b395e39
autoApprove: true
e2eQa: ran
qa_confirm: reject
verdict: FAIL
sourceFormReady: no
changeScope: edit_page
route_confirm: hub-focus stub

## Decisions
- method: e2e runtime · docker PASS · start:std PASS (reuse PID 25332 · **no** kill) · yarn e2e-qa S0,S1,QA-20 `--skip-start`
- CLI `ok:true` · S0/S1/QA-20 CLI PASS ≠ visual · **cấm** PASS static-only
- S0 **FAIL**: land `/m/tuan-duong` · UI Tuần đường · không hub PH-HUB Zone3×sudden
- S1 **FAIL**: cùng patrol · không «Sửa chữa đột xuất» / «Chưa có màn hình.»
- QA-20 **FAIL**: 404 `/web-rmms-ph-plan-z3-sudden/new` · pack RO/hub stub N/A create
- Guest next= hub-focus OK · post-login alias **và** `/cuc/ke-hoach?focus=planZone3Sudden` → `/m/tuan-duong`
- T-QA-HUB/TYP/TAB FAIL · LIST/FILTER/CRUD/FORM N/A
- **cấm** phase=done · queue **failed** · qa_fail_rollback · QA không sửa FE/BE

## Inventory (slim)
| id | label | controlHint | qa |
|----|-------|-------------|-----|
| hub.planZone3 | planZone3 | Accordion | S0/S1 miss (patrol) |
| hub.planEmergency | planEmergency | Placeholder | miss · không giữ «Chưa có màn hình.» |
| hub.placeholder | placeholder | Text RO | miss |
| list.* | — | — | N/A P1 |
| auth.gate | login | Navigate | guest next= OK · post-login ≠ hub |
| std.alias | PH-STD | Navigate | S0/S1 → `/m/tuan-duong` |

## Screens / zones (ids only)
- PH-HUB / PH-STD: **not Aligned** (patrol)
- PH-LIST deferred · QA-20 /new = 404
- screens: qa/screens/{S0,S1,QA-20}.png
- mfeStdUrl: http://localhost:9301/web-rmms-ph-plan-z3-sudden

## API / tasks (ids only)
- Live: none · T-BE-NONE-01 N/A retest
- T-QA-HUB-01 FAIL · T-QA-TYP-01 FAIL · T-QA-TAB-01 FAIL
- GAP-QA-E2E-VIS/FEAT/DESIGN/ENDUSER/ROUTE P0 · GAP-QA-QA20-RO P2

## UNCLEAR
- Post-login force-home `/m/tuan-duong` vs hub Navigate (Dev investigate)
- none blocking handoff FAIL packet

## Full paths
- scenarios: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-sudden/qa/scenarios.md
- screens: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-sudden/qa/screens/
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-sudden/handoff/dev-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-sudden/STATUS.md
