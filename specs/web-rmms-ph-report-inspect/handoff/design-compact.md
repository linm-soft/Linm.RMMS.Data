# Handoff compact — design

schemaVersion: 1
feature: web-rmms-ph-report-inspect
packKind: list
role: design
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:7445069d6fb3f72fafad6cf91edf7b59f5dd450456195eb1c967c2066773a52b
writtenAt: 2026-11-14T16:00:00.000Z
taskId: task_b334d52d
autoApprove: true
e2eQa: queued
design_confirm: approve
sourceFormReady: yes
real_view_parity: v1

## Decisions
- changeScope: edit_page (reject new_page+Asset)
- formPattern: Mobile List(+Detail RO) · N/A ERP Modal/Slideout · N/A Kind B
- 1 nút: hub `/cuc/bao-cao` (+ twin) LOOKUP `reportInspect`+`reportInspectSub` · **bỏ** placeholder · **giữ** Sub · Nav → `/cuc/bao-cao/nhat-ky-tuan-kiem`
- product list `/cuc/bao-cao/nhat-ky-tuan-kiem` · detail `/:id` opt · alias `/web-rmms-ph-report-inspect` → product (GAP-PH-ROUTE-ALIAS RESOLVED)
- Live: GET mobile-bff/api/v1/report/patrol-log-inspect?from&to&routeId&search&q&page&pageSize · DTO ReportPatrolLogInspectRowDto · export opt · cấm invent PhReportInspect* · write Out
- Labels: useFormOptions web-rmms-activity / LOOKUP reportInspect+Sub · cấm hardcode VN
- DES-GRID / LinErpListFilterBar / filter-bar: N/A · DES-RPT phone list RO Live cite R-01..R-06
- Leave: N/A dirty · cấm alert · GPS/map Out · peers journal/period/sudden/stat/chart Out · bare /nhat-ky /tuan-kiem Out
- open→SA: GAP-PH-DOMAIN-MAP · GAP-PH-MOBILE-BFF · NOTE-SUBKEY→Dev

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.inspect | reportInspect/Sub | Button/Nav | drop placeholder · → /cuc/bao-cao/nhat-ky-tuan-kiem |
| hub.twin | same | Button/Nav | twin list nếu hàng có |
| list.search/from/to/routeId | search/q/dates | Text/Date/Select | Live GET |
| list.row | day/route/staff/km/workItem/condition/status | ListRow | RO + pager |
| detail | ReportPatrolLogInspectRowDto | Text RO | optional |
| export | CSV | Button opt | GET …/export |
| auth.gate | login | Navigate | next=/cuc/bao-cao/nhat-ky-tuan-kiem |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/ui/prototype/index.html
- peerStdUrl: http://localhost:9301/web-rmms-ph-report-inspect
- mfeStdUrl: http://localhost:9301/web-rmms-ph-report-inspect
- product: /cuc/bao-cao/nhat-ky-tuan-kiem · /:id opt

## API / tasks (ids only)
- GET …/report/patrol-log-inspect?from&to&routeId&search&q&page&pageSize
- GET …/report/patrol-log-inspect/export (opt)
- Auth dang-nhap next= · public /cuc+hotline keep
- design_confirm approve · Grid Kind B N/A · DES A–D PASS · L-01..L-09 · R-01..R-06

## UNCLEAR
- GAP-PH-DOMAIN-MAP → SA (Report patrol-log-inspect · cấm invent)
- GAP-PH-MOBILE-BFF → SA/Dev verify proxy
- GAP-PH-ROUTE-ALIAS → RESOLVED (alias → product)
- NOTE-SUBKEY → Dev wire subKey=reportInspectSub

## Full paths
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/ui/prototype/index.html
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-inspect-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-inspect-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/handoff/po-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/STATUS.md
