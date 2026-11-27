# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-ph-safety-report
packKind: list
role: data_analy
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:985ab72d3925a35b52925a9db20377f45c41465ffc0bc3379512f03ac6a77829
writtenAt: 2026-11-14T12:31:10.000Z
taskId: task_ecf6bfc5
sourceFormReady: no

## Decisions
- changeScope: edit_page (packet new_page+Asset cwd = sai → Delta+CTX+STATUS = edit_page Mobile)
- formPattern: Mobile hub placeholder card · no ERP Kind B · no write · master=no demo
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · phone max-width 430
- be: D:/AI-QLBD/Linm.RMMS.WebService cite Report traffic-accidents (≠ ATGT tờ) + peer rpt-tngt + Mobile.Bff :5202 · cấm ERP.* / Web BFF client
- 1 nút only: hub `/cuc/atgt` row `report` · giữ safetyReport+safetyReportSub · giữ «Chưa có màn hình.» · giữ data-placeholder=1 · **cấm** Nav
- Twin: `/hoat-dong/atgt` cùng SafetyHubPage nếu hàng có · cấm nút anh em (`result` out)
- List `/cuc/atgt/bao-cao` (+ twin) **deferred** — chờ API báo cáo ATGT đủ tờ
- Auth: chưa token → replace `/dang-nhap?next=<path>` · giữ mở `/cuc` + `/cuc/duong-day-nong`
- Live: **none P1** · cấm bind GET report/traffic-accidents as ATGT tờ · cấm invent SafetyReport* · cấm POST/PUT/DELETE
- Labels: useFormOptions web-rmms-activity / LOOKUP_STATIC safetyReport+safetyReportSub+placeholder
- filterBar: N/A · GPS out · legacy activity routes out từ hub
- open: GAP-PH-SAFETY-REPORT-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-SCOPE · NOTE-PEER-SIBLING · NOTE-NEAR-TNGT · NOTE-OLD-ROUTE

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
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-safety-report · product hub `/cuc/atgt`

## API / tasks (ids only)
- Live bind: none P1 · sourceFormReady=no
- Nearest cite only: GET api/v1/report/traffic-accidents · export · mobile-bff proxy · web-bff cite · DOMAIN peer rpt-tngt
- Auth session / dang-nhap next=
- real-data §A+§B GAP PASS · §D map out · §E chrome PASS (placeholder)

## UNCLEAR
- GAP-PH-SAFETY-REPORT-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-SCOPE · NOTE-PEER-SIBLING · NOTE-NEAR-TNGT · NOTE-OLD-ROUTE

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-safety-report-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-safety-report-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-safety-report.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-report/STATUS.md
