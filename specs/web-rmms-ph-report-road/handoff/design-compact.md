# Handoff compact — design

schemaVersion: 1
feature: web-rmms-ph-report-road
packKind: list
role: design
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:4c5491f72362dc5fb7fdfea1d7679b39c03a6c2970cbced891e283d9c4f3e985
writtenAt: 2026-11-14T15:40:00.000Z
taskId: task_d2047c30
autoApprove: true
e2eQa: queued
design_confirm: approve
sourceFormReady: yes
real_view_parity: v1

## Decisions
- changeScope: edit_page (reject new_page+Asset)
- formPattern: Mobile List(+Detail RO) · N/A ERP Modal/Slideout · N/A Kind B
- 1 nút: hub `/cuc/bao-cao` (+ twin) LOOKUP `reportJournal`+`reportJournalSub` · **bỏ** placeholder · **giữ** Sub · Nav → `/cuc/bao-cao/nhat-ky-tuan-duong`
- product list `/cuc/bao-cao/nhat-ky-tuan-duong` · detail `/:id` opt · alias `/web-rmms-ph-report-road` → product (GAP-PH-ROUTE-ALIAS RESOLVED)
- Live: GET mobile-bff/api/v1/report/patrol-log-road?from&to&routeId&search&q&page&pageSize · DTO ReportPatrolLogRoadRowDto · export opt · cấm invent PhReportRoad* · write Out
- Labels: useFormOptions web-rmms-activity / LOOKUP reportJournal+Sub · cấm hardcode VN
- DES-GRID / LinErpListFilterBar / filter-bar: N/A · DES-RPT phone list RO Live cite R-01..R-06
- Leave: N/A dirty · cấm alert · GPS/map Out · peers inspect/period/sudden/stat/chart Out · bare /nhat-ky Out
- open→SA: GAP-PH-DOMAIN-MAP · GAP-PH-MOBILE-BFF · NOTE-SUBKEY→Dev

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.journal | reportJournal/Sub | Button/Nav | drop placeholder · → /cuc/bao-cao/nhat-ky-tuan-duong |
| hub.twin | same | Button/Nav | twin list nếu hàng có |
| list.search/from/to/routeId | search/q/dates | Text/Date/Select | Live GET |
| list.row | day/route/staff/km/content/status | ListRow | RO + pager |
| detail | ReportPatrolLogRoadRowDto | Text RO | optional |
| export | CSV | Button opt | GET …/export |
| auth.gate | login | Navigate | next=/cuc/bao-cao/nhat-ky-tuan-duong |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-road/ui/prototype/index.html
- peerStdUrl: http://localhost:9301/web-rmms-ph-report-road
- mfeStdUrl: http://localhost:9301/web-rmms-ph-report-road
- product: /cuc/bao-cao/nhat-ky-tuan-duong · /:id opt

## API / tasks (ids only)
- GET …/report/patrol-log-road?from&to&routeId&search&q&page&pageSize
- GET …/report/patrol-log-road/export (opt)
- Auth dang-nhap next= · public /cuc+hotline keep
- design_confirm approve · Grid Kind B N/A · DES A–D PASS · L-01..L-09 · R-01..R-06

## UNCLEAR
- GAP-PH-DOMAIN-MAP → SA (Report patrol-log-road · cấm invent)
- GAP-PH-MOBILE-BFF → SA/Dev verify proxy
- GAP-PH-ROUTE-ALIAS → RESOLVED (alias → product)
- NOTE-SUBKEY → Dev wire subKey=reportJournalSub

## Full paths
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-road/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-road/ui/prototype/index.html
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-road-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-road-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-road/handoff/po-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-road/STATUS.md
