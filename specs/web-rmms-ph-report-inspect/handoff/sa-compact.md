# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-ph-report-inspect
packKind: list
role: sa
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:7445069d6fb3f72fafad6cf91edf7b59f5dd450456195eb1c967c2066773a52b
writtenAt: 2026-11-14T16:10:00.000Z
taskId: task_35941197
autoApprove: true
solution_confirm: approve
sourceFormReady: yes
changeScope: edit_page
formPattern: Mobile List(+Detail RO) · N/A Kind B

## Decisions
- domain: Report / `report` · reuse ReportQueryController · **cấm** invent PhReportInspect*
- DOMAIN-MAP slug row applied · GAP-PH-DOMAIN-MAP **closed**
- Live: GET mobile-bff/api/v1/report/patrol-log-inspect?from&to&routeId&search&q&page&pageSize · DTO ReportPatrolLogInspectRowDto · export opt · chart none
- BFF: Mobile.Bff :5202 catch-all MobileApiProxyController · proxy only · **cấm** web-bff client · GAP-PH-MOBILE-BFF **closed**
- hub: tile `inspect`/`reportInspect`+`reportInspectSub` · drop placeholder · Nav → `/cuc/bao-cao/nhat-ky-tuan-kiem` (+ twin)
- alias `/web-rmms-ph-report-inspect` → product (Design CLOSED)
- write Out P1 · migration/Step4b skip · no new entity · **cấm** seed empty
- TZ=tz_day · XCO=xco_na · SHARE=share_na
- Labels: LOOKUP web-rmms-activity / reportInspect+Sub · cấm hardcode VN
- sibling period/sudden/stat/chart/journal Out · peer desktop `rpt-nhat-ky-tuan-kiem` cite-only
- filterBar N/A · LinErpListFilterBar N/A

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.inspect | reportInspect/Sub | Button/Nav | drop placeholder · → nhat-ky-tuan-kiem |
| list.search/from/to/routeId | search/q/dates | Text/Date/Select | Live query |
| list.row | day/route/staff/km/workItem/condition/status | ListRow | RO + pager |
| detail | ReportPatrolLogInspectRowDto | Text RO | optional |
| export | CSV | Button opt | GET …/export |
| auth.gate | login | Navigate | next=/cuc/bao-cao/nhat-ky-tuan-kiem |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/ui/prototype/index.html
- mfeStdUrl: http://localhost:9301/web-rmms-ph-report-inspect
- product: /cuc/bao-cao/nhat-ky-tuan-kiem · twin /hoat-dong/bao-cao/nhat-ky-tuan-kiem

## API / FormMode↔API
- Live GET …/report/patrol-log-inspect · optional GET …/export
- DTO: ReportPatrolLogInspectRowDto
- Auth dang-nhap next= · public /cuc+hotline keep
- entity/migration: none · BFF proxy only
- FormMode↔API: hub Nav · list GET · detail RO same DTO · export opt

## Gates
- TZ tz_day · XCO xco_na · SHARE share_na
- report_export optional · report_chart none
- solution_confirm approve

## UNCLEAR
- (none blocking) · NOTE-SUBKEY → Dev · NOTE-EXPORT opt Dev

## Full paths
- solution: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/be/solution-discovery.md
- design compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/handoff/design-compact.md
- DOMAIN-MAP: D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/STATUS.md
- next: team-lead
