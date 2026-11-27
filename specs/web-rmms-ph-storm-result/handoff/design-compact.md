# Handoff compact — design

schemaVersion: 1
feature: web-rmms-ph-storm-result
packKind: list
role: design
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:be6f06bfbc0421785c8fb9a79a046a972873f4931faaec5f7023ffa952400b78
writtenAt: 2026-11-14T19:15:00.000Z
taskId: task_37fec525
autoApprove: true
e2eQa: queued
design_confirm: approve
sourceFormReady: no

## Decisions
- changeScope: edit_page (reject new_page+Asset)
- formPattern: Mobile hub placeholder · N/A ERP Modal/Slideout · N/A Kind B
- real_view_parity: v1 (hub placeholder · no fake list)
- 1 nút: hub `/cuc/thien-tai` (+ twin) row `result` / LOOKUP `stormResult`+`stormResultSub`+`placeholder` · **giữ** data-placeholder=1 · cấm Nav
- product hub `/cuc/thien-tai` · list `/ket-qua` deferred · alias `/web-rmms-ph-storm-result` = hub-focus stub
- Live P1: **none** · cite only report/disasters ≠ storm-result · cấm invent StormResult* · write Out
- sibling doc/forecast/work Out · bare legacy activity routes Out
- DES-GRID / LinErpListFilterBar / filter-bar-layout-hard / DES-RPT: N/A
- Leave: N/A dirty · cấm alert
- open: GAP-PH-STORM-RESULT-API · GAP-PH-DOMAIN-MAP → SA · ROUTE-ALIAS hub-focus CLOSED Design · NOTE-MFE-FEATURE-ATTR → Dev optional

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.result | stormResult | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.resultSub | stormResultSub | Text RO | giữ sub tờ |
| hub.placeholder | placeholder | Text RO | giữ «Chưa có màn hình.» |
| hub.doc/forecast/work | — | — | OUT peer |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | next= khi cần |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST deferred · PH-LIST-TWIN deferred · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-result/ui/prototype/index.html
- peerStdUrl: http://localhost:9301/web-rmms-ph-storm-result
- mfeStdUrl: http://localhost:9301/web-rmms-ph-storm-result

## API / tasks (ids only)
- Live bind: none P1
- cite only: GET mobile-bff/api/v1/report/disasters · web-bff cite · rpt-thien-tai
- Auth dang-nhap next= · public /cuc+hotline keep
- design_confirm approve · Grid Kind B N/A

## UNCLEAR
- GAP-PH-STORM-RESULT-API → SA/BE (cấm invent · cấm bind disasters)
- GAP-PH-DOMAIN-MAP → SA
- GAP-PH-ROUTE-ALIAS → hub-focus stub (Design chốt)
- NOTE-PEER-SIBLING · NOTE-NEAR-DISASTERS · NOTE-LABEL-SHEET · NOTE-OLD-ROUTE · NOTE-SCOPE · NOTE-PACKKIND → CLOSED Design
- NOTE-MFE-FEATURE-ATTR → Dev optional meta

## Full paths
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-result/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-result/ui/prototype/index.html
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-result-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-result-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-result/handoff/po-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-result/STATUS.md
