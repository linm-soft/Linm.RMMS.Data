# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-ph-report-inspect
packKind: list
role: data_analy
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:7445069d6fb3f72fafad6cf91edf7b59f5dd450456195eb1c967c2066773a52b
writtenAt: 2026-11-14T15:50:00.000Z
taskId: task_952b0f88

## Decisions
- changeScope: edit_page (packet new_page+Asset cwd = sai · Delta+CTX+STATUS = edit_page Mobile)
- formPattern: Mobile List(+Detail RO) · no ERP Kind B · no write P1 · master=no demo
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · phone max-width 430
- be: D:/AI-QLBD/Linm.RMMS.WebService Report patrol-log-inspect + Mobile.Bff :5202 · cấm ERP.* / Web BFF client
- 1 nút only: hub `/cuc/bao-cao` tile `inspect` · giữ reportInspect+reportInspectSub · bỏ «Chưa có màn hình.» · → `/cuc/bao-cao/nhat-ky-tuan-kiem`
- Twin: `/hoat-dong/bao-cao` + list `/hoat-dong/bao-cao/nhat-ky-tuan-kiem` nếu hàng có · cấm nút anh em (journal/period/sudden/stat/chart out)
- Auth: chưa token → replace `/dang-nhap?next=<path>` · giữ mở `/cuc` + `/cuc/duong-day-nong`
- Live: GET report/patrol-log-inspect?from&to&routeId&search&q&page&pageSize (+ optional export) · DTO ReportPatrolLogInspectRowDto · cấm invent PhReportInspect* · cấm POST/PUT/DELETE P1 · cấm seed empty
- Labels: useFormOptions web-rmms-activity / LOOKUP_STATIC reportInspect+reportInspectSub
- packKind: list (CTX report → note) · filterBar N/A · GPS out · bare `/nhat-ky` `/tuan-kiem` out từ hub
- sourceFormReady: yes (InspectionLogBook/InspectionEntry · peer rpt) · real-data §A+§B PASS
- open: GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · GAP-PH-MOBILE-BFF · NOTE-SUBKEY · NOTE-SCOPE · NOTE-PACKKIND · NOTE-PEER-JOURNAL · NOTE-PEER-DESKTOP · NOTE-OLD-ROUTE · NOTE-EXPORT

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.inspect | reportInspect/Sub | Button/Nav | → `/cuc/bao-cao/nhat-ky-tuan-kiem` |
| list.search | search/q | Text/Search | Live GET |
| list.from/to | from/to | Date | query |
| list.row | day/route/staff/km/workItem/condition/status | ListRow | RO DTO |
| detail | ReportPatrolLogInspectRowDto | Text RO | optional |
| export | CSV | Button opt | GET …/export · P1 optional |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-report-inspect · product `/cuc/bao-cao/nhat-ky-tuan-kiem`

## API / tasks (ids only)
- GET mobile-bff/api/v1/report/patrol-log-inspect?from&to&routeId&search&q&page&pageSize
- GET …/report/patrol-log-inspect/export (optional)
- Auth session / dang-nhap next=
- real-data §A+§B PASS · §D map out · §E chrome PASS

## UNCLEAR
- GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · GAP-PH-MOBILE-BFF · NOTE-SUBKEY · NOTE-SCOPE · NOTE-PACKKIND · NOTE-PEER-JOURNAL · NOTE-PEER-DESKTOP · NOTE-OLD-ROUTE · NOTE-EXPORT

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-inspect-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-inspect-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-report-inspect.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/STATUS.md
