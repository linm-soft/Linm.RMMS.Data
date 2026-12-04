# Handoff compact — design

schemaVersion: 1
feature: web-rmms-ph-storm-work
packKind: list
role: design
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:23dc7cffaf60326504b7781ef113d2842321060e4b034a4187a96d717e360631
writtenAt: 2026-11-14T12:00:00.000Z
taskId: task_2c707b81
autoApprove: true
e2eQa: queued
design_confirm: approve
sourceFormReady: no

## Decisions
- changeScope: edit_page (reject new_page+Asset)
- formPattern: Mobile hub placeholder · N/A ERP Modal/Slideout · N/A Kind B
- real_view_parity: v1 (hub placeholder · no fake list)
- 1 nút: hub `/cuc/thien-tai` (+ twin) row `work` / LOOKUP `stormWork`+`stormWorkSub`+`placeholder` · **giữ** data-placeholder=1 · cấm Nav
- product hub `/cuc/thien-tai` · list `/ung-pho` deferred · alias `/web-rmms-ph-storm-work` = hub-focus stub
- Live P1: **none** · cấm invent StormWork* · cấm bind disasters as storm-work · write Out
- sibling doc/forecast/result Out · bare legacy activity routes Out
- DES-GRID / LinErpListFilterBar / filter-bar-layout-hard / DES-RPT: N/A
- Leave: N/A dirty · cấm alert
- open: GAP-PH-STORM-WORK-API · GAP-PH-DOMAIN-MAP → SA · ROUTE-ALIAS hub-focus CLOSED Design

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.work | stormWork | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.workSub | stormWorkSub | Text RO | giữ sub tờ |
| hub.placeholder | placeholder | Text RO | giữ «Chưa có màn hình.» |
| hub.doc/forecast/result | — | — | OUT peer |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | next= khi cần |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST deferred · PH-LIST-TWIN deferred · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/ui/prototype/index.html
- peerStdUrl: http://localhost:9301/web-rmms-ph-storm-work
- mfeStdUrl: http://localhost:9301/web-rmms-ph-storm-work

## API / tasks (ids only)
- Live bind: none P1
- nearest cite only: GET report/disasters · rpt-thien-tai (≠ storm-work · cấm bind)
- Auth dang-nhap next= · public /cuc+hotline keep
- design_confirm approve · Grid Kind B N/A

## UNCLEAR
- GAP-PH-STORM-WORK-API → SA/BE (cấm invent)
- GAP-PH-DOMAIN-MAP → SA
- GAP-PH-ROUTE-ALIAS → hub-focus stub (Design chốt)
- NOTE-NEAR-DISASTERS · NOTE-LABEL-SHEET · NOTE-MFE-FEATURE-ATTR → carry / Dev optional
- NOTE-PEER-SIBLING · NOTE-OLD-ROUTE · NOTE-SCOPE → CLOSED Design

## Full paths
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/ui/prototype/index.html
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-work-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-work-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/handoff/po-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/STATUS.md
