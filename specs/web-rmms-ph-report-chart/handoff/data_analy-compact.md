# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-ph-report-chart
packKind: list
role: data_analy
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:221dd898c6c26f6f8c0eff8551dfad7dd52a2a6cb2be594b059f0e11810de8a6
writtenAt: 2026-11-14T14:55:00.000Z
taskId: task_b86954fc
sourceFormReady: no

## Decisions
- changeScope: edit_page (packet new_page+Asset cwd = sai · Delta+CTX+STATUS = edit_page Mobile)
- formPattern: Mobile hub placeholder card · no ERP Kind B · no write · master=no demo
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · phone max-width 430
- be: D:/AI-QLBD/Linm.RMMS.WebService · **không** path biểu đồ · Mobile.Bff :5202 · cấm ERP.* / Web BFF client
- 1 nút only: hub `/cuc/bao-cao` tile `chart` · giữ reportChart · giữ «Chưa có màn hình.» · giữ data-placeholder=1 · **cấm** Nav
- Twin: `/hoat-dong/bao-cao` cùng ReportHubPage nếu hàng có · cấm nút anh em (period/sudden/stat/journal/inspect out)
- List `/cuc/bao-cao/bieu-do` (+ twin) **deferred** — chờ API biểu đồ
- Auth: chưa token → replace `/dang-nhap?next=<path>` · giữ mở `/cuc` + `/cuc/duong-day-nong`
- Live: **none P1** · cấm invent ChartReport* · cấm POST/PUT/DELETE · cấm bind maintenance-summary như biểu đồ · cấm hardcode số
- Labels: useFormOptions web-rmms-activity / LOOKUP_STATIC reportChart+placeholder (không reportChartSub)
- filterBar: N/A · GPS out · legacy activity routes out từ hub
- packKind: list (STATUS) · CTX ghi dashboard → note only
- open: GAP-PH-REPORT-CHART-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · GAP-PH-SOURCE-FORM · NOTE-SCOPE · NOTE-PACKKIND · NOTE-PEER-SIBLING · NOTE-OLD-ROUTE · NOTE-SUBKEY · NOTE-PEER-STAT

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.chart | reportChart | Placeholder | giữ data-placeholder=1 · no Nav |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» giữ |
| hub.period/sudden/stat/journal/inspect | — | — | OUT sibling |
| list.* / chart.* | — | — | deferred / none P1 |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST(deferred) · PH-LIST-TWIN(deferred) · PH-STD · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-report-chart · product hub `/cuc/bao-cao`

## API / tasks (ids only)
- Live bind: none P1 · sourceFormReady=no
- Nearest cite-only: GET report/maintenance-summary · GET report/assets (≠ biểu đồ · peer Live = report-stat)
- Auth session / dang-nhap next=
- real-data §A+§B GAP PASS · §D map/chart out · §E chrome PASS (placeholder)

## UNCLEAR
- GAP-PH-REPORT-CHART-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · GAP-PH-SOURCE-FORM · NOTE-SCOPE · NOTE-PACKKIND · NOTE-PEER-SIBLING · NOTE-OLD-ROUTE · NOTE-SUBKEY · NOTE-PEER-STAT

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-chart-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-chart-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-report-chart.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-chart/STATUS.md
