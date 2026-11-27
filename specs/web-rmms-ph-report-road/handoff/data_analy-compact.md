# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-ph-report-road
packKind: list
role: data_analy
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:4c5491f72362dc5fb7fdfea1d7679b39c03a6c2970cbced891e283d9c4f3e985
writtenAt: 2026-11-14T15:20:00.000Z
taskId: task_b6569894

## Decisions
- changeScope: edit_page (packet new_page+Asset cwd = sai · Delta+CTX+STATUS = edit_page Mobile)
- formPattern: Mobile List(+Detail RO) · no ERP Kind B · no write P1 · master=no demo
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · phone max-width 430
- be: D:/AI-QLBD/Linm.RMMS.WebService Report patrol-log-road + Mobile.Bff :5202 · cấm ERP.* / Web BFF client
- 1 nút only: hub `/cuc/bao-cao` tile `journal` · giữ reportJournal+reportJournalSub · bỏ «Chưa có màn hình.» · → `/cuc/bao-cao/nhat-ky-tuan-duong`
- Twin: `/hoat-dong/bao-cao` + list `/hoat-dong/bao-cao/nhat-ky-tuan-duong` nếu hàng có · cấm nút anh em (inspect/period/sudden/stat/chart out)
- Auth: chưa token → replace `/dang-nhap?next=<path>` · giữ mở `/cuc` + `/cuc/duong-day-nong`
- Live: GET report/patrol-log-road?from&to&routeId&search&q&page&pageSize (+ optional export) · DTO ReportPatrolLogRoadRowDto · cấm invent PhReportRoad* · cấm POST/PUT/DELETE P1 · cấm seed empty
- Labels: useFormOptions web-rmms-activity / LOOKUP_STATIC reportJournal+reportJournalSub
- packKind: list (CTX report → note) · filterBar N/A · GPS out · bare `/nhat-ky` out từ hub
- open: GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · GAP-PH-MOBILE-BFF · NOTE-SUBKEY · NOTE-SCOPE · NOTE-PACKKIND · NOTE-PEER-INSPECT · NOTE-PEER-DESKTOP · NOTE-OLD-ROUTE · NOTE-EXPORT

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.journal | reportJournal/Sub | Button/Nav | → `/cuc/bao-cao/nhat-ky-tuan-duong` |
| list.search | search/q | Text/Search | Live GET |
| list.from/to | from/to | Date | query |
| list.row | day/route/staff/km/content/status | ListRow | RO DTO |
| detail | ReportPatrolLogRoadRowDto | Text RO | optional |
| export | CSV | Button opt | GET …/export · P1 optional |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-report-road · product `/cuc/bao-cao/nhat-ky-tuan-duong`

## API / tasks (ids only)
- GET mobile-bff/api/v1/report/patrol-log-road?from&to&routeId&search&q&page&pageSize
- GET …/report/patrol-log-road/export (optional)
- Auth session / dang-nhap next=
- real-data §A+§B PASS · §D map out · §E chrome PASS

## UNCLEAR
- GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · GAP-PH-MOBILE-BFF · NOTE-SUBKEY · NOTE-SCOPE · NOTE-PACKKIND · NOTE-PEER-INSPECT · NOTE-PEER-DESKTOP · NOTE-OLD-ROUTE · NOTE-EXPORT

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-road-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-road-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-report-road.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-road/STATUS.md
