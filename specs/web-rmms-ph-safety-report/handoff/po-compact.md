# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-safety-report
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:985ab72d3925a35b52925a9db20377f45c41465ffc0bc3379512f03ac6a77829
writtenAt: 2026-11-14T12:40:00.000Z
taskId: task_82bcaa9f
sourceFormReady: no
changeScope: edit_page

## Decisions
- packKind=list confirm · P1 hub placeholder only · list `/bao-cao` deferred
- changeScope=edit_page (bác new_page+Asset) · Mobile · phone ≤430
- 1 nút: hub `/cuc/atgt` (+ twin `/hoat-dong/atgt`) row `report` · giữ safetyReport+safetyReportSub · giữ placeholder «Chưa có màn hình.» · data-placeholder=1 · cấm Nav
- Live bind: none P1 · cấm traffic-accidents-as-ATGT · cấm invent SafetyReport* · cấm POST/PUT/DELETE · cấm ERP.* / Web BFF
- Grid AC: N/A (phone) · Report AC P1 = RPT-05 hub keep only · RPT-01..04 N/A deferred
- Auth: /dang-nhap?next= · public keep /cuc + /cuc/duong-day-nong
- Labels: LOOKUP_STATIC web-rmms-activity · cấm hardcode VN
- Sibling result OUT · GPS out · filterBar Kind B N/A · mock SSOT cấm
- open: GAP-PH-SAFETY-REPORT-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-*

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.report | safetyReport/Sub | Placeholder | giữ data-placeholder=1 · no Nav |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» giữ |
| hub.result | — | — | OUT sibling |
| list.* | — | — | deferred / none P1 |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST(deferred) · PH-LIST-TWIN(deferred) · PH-STD · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design) · mfeStdUrl hub-focus
- product hub `/cuc/atgt` · alias `/web-rmms-ph-safety-report`

## AC / DoD (ids only)
- Grid: N/A
- Report: RPT-05 PASS · RPT-01..04 N/A P1
- DoD: edit_page · 1 nút · placeholder+LOOKUP · no list/Nav/Live/invent · auth next= · public keep
- Handoff Design: phone 430 · PH-* · hub-focus prototype · no list UI P1

## API / tasks (ids only)
- Live: none · sourceFormReady=no
- Cite: GET report/traffic-accidents · export · mobile-bff · peer rpt-tngt
- SA: DOMAIN-MAP khi API ATGT đúng

## UNCLEAR
- GAP-PH-SAFETY-REPORT-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-SCOPE · NOTE-PEER-SIBLING · NOTE-NEAR-TNGT · NOTE-OLD-ROUTE

## Full paths
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-report/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-safety-report-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-safety-report-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-report/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-report/STATUS.md
