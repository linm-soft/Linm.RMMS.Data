# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-ph-report-road
packKind: list
role: sa
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:4c5491f72362dc5fb7fdfea1d7679b39c03a6c2970cbced891e283d9c4f3e985
writtenAt: 2026-11-14T15:45:00.000Z
taskId: task_b341de9a
autoApprove: true
solution_confirm: approve
sourceFormReady: yes
changeScope: edit_page
formPattern: Mobile List(+Detail RO) · N/A Kind B

## Decisions
- domain: Report / `report` · reuse ReportQueryController · **cấm** invent PhReportRoad*
- DOMAIN-MAP slug row applied · GAP-PH-DOMAIN-MAP **closed**
- Live: GET mobile-bff/api/v1/report/patrol-log-road?from&to&routeId&search&q&page&pageSize · DTO ReportPatrolLogRoadRowDto · export opt
- BFF: Mobile.Bff :5202 catch-all MobileApiProxyController · proxy only · **cấm** web-bff client · GAP-PH-MOBILE-BFF **closed**
- hub: tile `journal`/`reportJournal`+`reportJournalSub` · drop placeholder · Nav → `/cuc/bao-cao/nhat-ky-tuan-duong` (+ twin)
- alias `/web-rmms-ph-report-road` → product (Design CLOSED)
- write Out P1 · migration/Step4b skip · no new entity · **cấm** seed empty
- TZ=tz_day · XCO=xco_na · SHARE=share_na
- Labels: LOOKUP web-rmms-activity / reportJournal+Sub · cấm hardcode VN
- sibling period/sudden/stat/chart/inspect Out · peer desktop `rpt-nhat-ky-tuan-duong` cite-only

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.journal | reportJournal/Sub | Button/Nav | drop placeholder · → nhat-ky-tuan-duong |
| list.search/from/to/routeId | search/q/dates | Text/Date/Select | Live query |
| list.row | day/route/staff/km/content/status | ListRow | RO + pager |
| detail | ReportPatrolLogRoadRowDto | Text RO | optional |
| export | CSV | Button opt | GET …/export |
| auth.gate | login | Navigate | next=/cuc/bao-cao/nhat-ky-tuan-duong |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-road/ui/prototype/index.html
- mfeStdUrl: http://localhost:9301/web-rmms-ph-report-road
- product: /cuc/bao-cao/nhat-ky-tuan-duong · twin /hoat-dong/bao-cao/nhat-ky-tuan-duong

## API / FormMode↔API
- Live GET …/report/patrol-log-road · optional GET …/export
- DTO: ReportPatrolLogRoadRowDto
- Auth dang-nhap next= · public /cuc+hotline keep
- entity/migration: none · BFF proxy only

## Gates
- TZ tz_day · XCO xco_na · SHARE share_na
- solution_confirm approve

## UNCLEAR
- (none blocking) · NOTE-SUBKEY → Dev · NOTE-EXPORT opt Dev

## Full paths
- solution: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-road/be/solution-discovery.md
- design compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-road/handoff/design-compact.md
- DOMAIN-MAP: D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-road/STATUS.md
- next: team-lead
