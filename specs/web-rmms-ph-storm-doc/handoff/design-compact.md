# Handoff compact — design

schemaVersion: 1
feature: web-rmms-ph-storm-doc
packKind: list
role: design
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:0bf65d420343a455ada99b120b9ed8000b7a2fb80f0167e572c34a3653a236de
writtenAt: 2026-11-14T17:55:38.995Z
taskId: task_89690e68
autoApprove: true
e2eQa: queued
design_confirm: approve
sourceFormReady: no

## Decisions
- changeScope: edit_page (reject new_page+Asset)
- formPattern: Mobile hub placeholder · N/A ERP Modal/Slideout · N/A Kind B
- real_view_parity: v1 (hub placeholder · no fake list)
- 1 nút: hub `/cuc/thien-tai` (+ twin) row `doc` / LOOKUP `stormDoc`+`stormDocSub`+`placeholder` · **giữ** data-placeholder=1 · cấm Nav
- product hub `/cuc/thien-tai` · list `/van-ban` deferred · alias `/web-rmms-ph-storm-doc` = hub-focus stub
- Live P1: **none** · cite only report/official-docs ≠ storm-doc · cấm invent StormDoc* · write Out
- sibling forecast/work/result Out · bare legacy activity routes Out
- DES-GRID / LinErpListFilterBar / filter-bar-layout-hard / DES-RPT: N/A
- Leave: N/A dirty · cấm alert
- open: GAP-PH-STORM-DOC-API · GAP-PH-DOMAIN-MAP → SA · ROUTE-ALIAS hub-focus CLOSED Design

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.doc | stormDoc | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.docSub | stormDocSub | Text RO | giữ sub tờ |
| hub.placeholder | placeholder | Text RO | giữ «Chưa có màn hình.» |
| hub.forecast/work/result | — | — | OUT peer |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | next= khi cần |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST deferred · PH-LIST-TWIN deferred · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/ui/prototype/index.html
- peerStdUrl: http://localhost:9301/web-rmms-ph-storm-doc
- mfeStdUrl: http://localhost:9301/web-rmms-ph-storm-doc

## API / tasks (ids only)
- Live bind: none P1
- cite only: GET mobile-bff/api/v1/report/official-docs · web-bff cite
- Auth dang-nhap next= · public /cuc+hotline keep
- design_confirm approve · Grid Kind B N/A

## UNCLEAR
- GAP-PH-STORM-DOC-API → SA/BE (cấm invent · cấm bind official-docs)
- GAP-PH-DOMAIN-MAP → SA
- GAP-PH-ROUTE-ALIAS → hub-focus stub (Design chốt)
- NOTE-PEER-SIBLING · NOTE-NEAR-OFFICIAL · NOTE-OLD-ROUTE · NOTE-SCOPE → CLOSED Design

## Full paths
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/ui/prototype/index.html
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-doc-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-doc-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/handoff/po-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/STATUS.md
