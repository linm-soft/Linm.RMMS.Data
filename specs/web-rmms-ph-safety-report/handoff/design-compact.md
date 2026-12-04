# Handoff compact — design

schemaVersion: 1
feature: web-rmms-ph-safety-report
packKind: list
role: design
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:985ab72d3925a35b52925a9db20377f45c41465ffc0bc3379512f03ac6a77829
writtenAt: 2026-11-14T12:50:00.000Z
taskId: task_b27febd6
autoApprove: true
e2eQa: queued
design_confirm: approve
sourceFormReady: no

## Decisions
- changeScope: edit_page (reject new_page+Asset)
- formPattern: Mobile hub placeholder · N/A ERP Modal/Slideout · N/A Kind B
- real_view_parity: v1 (hub placeholder · no fake list)
- 1 nút: hub `/cuc/atgt` (+ twin) row `report` / LOOKUP `safetyReport`+`safetyReportSub`+`placeholder` · **giữ** data-placeholder=1 · cấm Nav
- product hub `/cuc/atgt` · list `/bao-cao` deferred · alias `/web-rmms-ph-safety-report` = hub-focus stub
- Live P1: **none** · cite only report/traffic-accidents ≠ ATGT tờ · cấm invent SafetyReport* · write Out
- sibling result Out · bare legacy activity routes Out
- DES-GRID / LinErpListFilterBar / filter-bar-layout-hard: N/A · Report RPT-05 PASS · RPT-01..04 N/A
- Leave: N/A dirty · cấm alert
- open: GAP-PH-SAFETY-REPORT-API · GAP-PH-DOMAIN-MAP → SA · ROUTE-ALIAS hub-focus CLOSED Design · NOTE-MFE-FEATURE-ATTR → Dev optional

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.report | safetyReport | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.reportSub | safetyReportSub | Text RO | giữ sub tờ |
| hub.placeholder | placeholder | Text RO | giữ «Chưa có màn hình.» |
| hub.result | — | — | OUT sibling |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | next= khi cần |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST deferred · PH-LIST-TWIN deferred · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-report/ui/prototype/index.html
- peerStdUrl: http://localhost:9301/web-rmms-ph-safety-report
- mfeStdUrl: http://localhost:9301/web-rmms-ph-safety-report

## API / tasks (ids only)
- Live bind: none P1
- cite only: GET mobile-bff/api/v1/report/traffic-accidents · export · web-bff cite · rpt-tngt
- Auth dang-nhap next= · public /cuc+hotline keep
- design_confirm approve · Grid Kind B N/A · RPT-05

## UNCLEAR
- GAP-PH-SAFETY-REPORT-API → SA/BE (cấm invent · cấm bind traffic-accidents)
- GAP-PH-DOMAIN-MAP → SA
- GAP-PH-ROUTE-ALIAS → hub-focus stub (Design chốt)
- NOTE-PEER-SIBLING · NOTE-NEAR-TNGT · NOTE-OLD-ROUTE · NOTE-SCOPE · NOTE-PACKKIND → CLOSED Design
- NOTE-MFE-FEATURE-ATTR → Dev optional meta

## Full paths
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-report/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-report/ui/prototype/index.html
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-safety-report-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-safety-report-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-report/handoff/po-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-report/STATUS.md
