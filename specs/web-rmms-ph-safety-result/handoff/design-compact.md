# Handoff compact — design

schemaVersion: 1
feature: web-rmms-ph-safety-result
packKind: list
role: design
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:9e11ea07929f46439e8bbe9939f89221a26969d8f862f74b320942761a17235c
writtenAt: 2026-11-14T13:05:00.000Z
taskId: task_0fe2491e
autoApprove: true
e2eQa: queued
design_confirm: approve
sourceFormReady: no

## Decisions
- changeScope: edit_page (reject new_page+Asset)
- formPattern: Mobile hub placeholder · N/A ERP Modal/Slideout · N/A Kind B
- real_view_parity: v1 (hub placeholder · no fake list)
- 1 nút: hub `/cuc/atgt` (+ twin) row `result` / LOOKUP `safetyResult`+`safetyResultSub`+`placeholder` · **giữ** data-placeholder=1 · cấm Nav
- product hub `/cuc/atgt` · list `/ket-qua` deferred · alias `/web-rmms-ph-safety-result` = hub-focus stub
- Live P1: **none** · cite only incident/incidents ≠ ATGT-result · cấm invent SafetyResult* · write Out
- sibling report Out · bare legacy activity routes Out
- DES-GRID / LinErpListFilterBar / filter-bar-layout-hard: N/A · Report RPT-05 PASS · RPT-01..04 N/A
- Leave: N/A dirty · cấm alert
- open: GAP-PH-SAFETY-RESULT-API · GAP-PH-DOMAIN-MAP → SA · ROUTE-ALIAS hub-focus CLOSED Design · NOTE-MFE-ROW-MISSING → Dev add row

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.result | safetyResult | Placeholder | giữ data-placeholder=1 · cấm Nav · Dev add if missing |
| hub.resultSub | safetyResultSub | Text RO | giữ sub tờ |
| hub.placeholder | placeholder | Text RO | giữ «Chưa có màn hình.» |
| hub.report | — | — | OUT sibling |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | next= khi cần |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST deferred · PH-LIST-TWIN deferred · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-result/ui/prototype/index.html
- peerStdUrl: http://localhost:9301/web-rmms-ph-safety-result
- mfeStdUrl: http://localhost:9301/web-rmms-ph-safety-result

## API / tasks (ids only)
- Live bind: none P1
- cite only: GET mobile-bff/api/v1/incident/incidents · web-bff cite · DOMAIN peers field-reflect/incident
- Auth dang-nhap next= · public /cuc+hotline keep
- design_confirm approve · Grid Kind B N/A · RPT-05

## UNCLEAR
- GAP-PH-SAFETY-RESULT-API → SA/BE (cấm invent · cấm bind incidents)
- GAP-PH-DOMAIN-MAP → SA
- GAP-PH-ROUTE-ALIAS → hub-focus stub (Design chốt)
- NOTE-PEER-SIBLING · NOTE-NEAR-INCIDENT · NOTE-OLD-ROUTE · NOTE-LABEL-SHEET · NOTE-SCOPE → CLOSED Design
- NOTE-MFE-ROW-MISSING → Dev P1 add row `result` + optional focus map

## Full paths
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-result/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-result/ui/prototype/index.html
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-safety-result-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-safety-result-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-result/handoff/po-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-result/STATUS.md
