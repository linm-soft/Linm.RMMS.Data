# Handoff compact — design

schemaVersion: 1
feature: web-rmms-ph-report-sudden
packKind: list
role: design
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:a67cfb1d001b27d52701d860af06b091469fcb6da3d3011a219e982334634f20
writtenAt: 2026-11-14T14:20:00.000Z
taskId: task_d346eb5a
autoApprove: true
e2eQa: queued
design_confirm: approve
sourceFormReady: no

## Decisions
- changeScope: edit_page (reject new_page+Asset)
- formPattern: Mobile hub placeholder · N/A ERP Modal/Slideout · N/A Kind B
- real_view_parity: v1 (hub placeholder · no fake list)
- 1 nút: hub `/cuc/bao-cao` (+ twin) tile `sudden` / LOOKUP `reportSudden`+`placeholder` · **giữ** data-placeholder=1 · cấm Nav
- product hub `/cuc/bao-cao` · list `/dot-xuat` deferred · alias `/web-rmms-ph-report-sudden` = hub-focus stub
- Live P1: **none** · cite only report/worklogs · maintenance-work-logs ≠ đột xuất · cấm invent SuddenReport* · write Out
- sibling period/stat/chart/journal/inspect Out · bare legacy activity routes Out · no reportSuddenSub
- DES-GRID / LinErpListFilterBar / filter-bar-layout-hard: N/A · Report RPT-05 PASS · RPT-01..04 N/A
- Leave: N/A dirty · cấm alert
- open: GAP-PH-REPORT-SUDDEN-API · GAP-PH-DOMAIN-MAP · GAP-PH-SOURCE-FORM → SA · ROUTE-ALIAS hub-focus CLOSED Design · NOTE-FEATURE-PROP → Dev optional

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.sudden | reportSudden | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ «Chưa có màn hình.» |
| hub.period/stat/chart/journal/inspect | — | — | OUT sibling |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | next= khi cần |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST deferred · PH-LIST-TWIN deferred · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-sudden/ui/prototype/index.html
- peerStdUrl: http://localhost:9301/web-rmms-ph-report-sudden
- mfeStdUrl: http://localhost:9301/web-rmms-ph-report-sudden

## API / tasks (ids only)
- Live bind: none P1
- cite only: GET mobile-bff/api/v1/report/worklogs · GET …/report/maintenance-work-logs
- Auth dang-nhap next= · public /cuc+hotline keep
- design_confirm approve · Grid Kind B N/A · RPT-05

## UNCLEAR
- GAP-PH-REPORT-SUDDEN-API → SA/BE (cấm invent · cấm bind worklogs as đột xuất)
- GAP-PH-DOMAIN-MAP → SA
- GAP-PH-SOURCE-FORM → SA/PO carry · sourceFormReady=no
- GAP-PH-ROUTE-ALIAS → hub-focus stub (Design chốt)
- NOTE-PEER-SIBLING · NOTE-SUBKEY · NOTE-OLD-ROUTE · NOTE-SCOPE · NOTE-PACKKIND → CLOSED Design
- NOTE-FEATURE-PROP → Dev optional meta

## Full paths
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-sudden/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-sudden/ui/prototype/index.html
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-sudden-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-sudden-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-sudden/handoff/po-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-sudden/STATUS.md
