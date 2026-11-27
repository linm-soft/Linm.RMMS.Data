# Handoff compact — design

schemaVersion: 1
feature: web-rmms-ph-report-period
packKind: list
role: design
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:ce9b74003fee09a7733f76bc565eaaf93c0c9c3481fcb5ed9191fca44f7c935b
writtenAt: 2026-11-14T13:30:00.000Z
taskId: task_6a1df1f2
autoApprove: true
e2eQa: queued
design_confirm: approve
sourceFormReady: no

## Decisions
- changeScope: edit_page (reject new_page+Asset)
- formPattern: Mobile hub placeholder · N/A ERP Modal/Slideout · N/A Kind B
- real_view_parity: v1 (hub placeholder · no fake list)
- 1 nút: hub `/cuc/bao-cao` (+ twin) tile `period` / LOOKUP `reportPeriod`+`placeholder` · **giữ** data-placeholder=1 · cấm Nav
- product hub `/cuc/bao-cao` · list `/dinh-ky` deferred · alias `/web-rmms-ph-report-period` = hub-focus stub
- Live P1: **none** · cite only report/worklogs · maintenance-work-logs ≠ định kỳ · cấm invent PeriodReport* · write Out
- sibling sudden/stat/chart/journal/inspect Out · bare legacy activity routes Out · no reportPeriodSub
- DES-GRID / LinErpListFilterBar / filter-bar-layout-hard: N/A · Report RPT-05 PASS · RPT-01..04 N/A
- Leave: N/A dirty · cấm alert
- open: GAP-PH-REPORT-PERIOD-API · GAP-PH-DOMAIN-MAP · GAP-PH-SOURCE-FORM → SA · ROUTE-ALIAS hub-focus CLOSED Design · NOTE-MFE-FEATURE-ATTR → Dev optional

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.period | reportPeriod | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ «Chưa có màn hình.» |
| hub.sudden/stat/chart/journal/inspect | — | — | OUT sibling |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | next= khi cần |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST deferred · PH-LIST-TWIN deferred · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-period/ui/prototype/index.html
- peerStdUrl: http://localhost:9301/web-rmms-ph-report-period
- mfeStdUrl: http://localhost:9301/web-rmms-ph-report-period

## API / tasks (ids only)
- Live bind: none P1
- cite only: GET mobile-bff/api/v1/report/worklogs · GET …/report/maintenance-work-logs
- Auth dang-nhap next= · public /cuc+hotline keep
- design_confirm approve · Grid Kind B N/A · RPT-05

## UNCLEAR
- GAP-PH-REPORT-PERIOD-API → SA/BE (cấm invent · cấm bind worklogs as định kỳ)
- GAP-PH-DOMAIN-MAP → SA
- GAP-PH-SOURCE-FORM → SA/PO carry · sourceFormReady=no
- GAP-PH-ROUTE-ALIAS → hub-focus stub (Design chốt)
- NOTE-PEER-SIBLING · NOTE-SUBKEY · NOTE-OLD-ROUTE · NOTE-SCOPE · NOTE-PACKKIND → CLOSED Design
- NOTE-MFE-FEATURE-ATTR → Dev optional meta

## Full paths
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-period/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-period/ui/prototype/index.html
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-period-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-period-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-period/handoff/po-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-period/STATUS.md
