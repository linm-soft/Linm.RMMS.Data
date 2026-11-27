# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-ph-report-sudden
packKind: list
role: data_analy
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:a67cfb1d001b27d52701d860af06b091469fcb6da3d3011a219e982334634f20
writtenAt: 2026-11-14T14:00:00.000Z
taskId: task_1b455288
sourceFormReady: no

## Decisions
- changeScope: edit_page (packet new_page+Asset cwd = sai · Delta+CTX+STATUS = edit_page Mobile)
- formPattern: Mobile hub placeholder card · no ERP Kind B · no write · master=no demo
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · phone max-width 430
- be: D:/AI-QLBD/Linm.RMMS.WebService · **không** path đột xuất · Mobile.Bff :5202 · cấm ERP.* / Web BFF client
- 1 nút only: hub `/cuc/bao-cao` tile `sudden` · giữ reportSudden · giữ «Chưa có màn hình.» · giữ data-placeholder=1 · **cấm** Nav
- Twin: `/hoat-dong/bao-cao` cùng ReportHubPage nếu hàng có · cấm nút anh em (period/stat/chart/journal/inspect out)
- List `/cuc/bao-cao/dot-xuat` (+ twin) **deferred** — chờ API đột xuất
- Auth: chưa token → replace `/dang-nhap?next=<path>` · giữ mở `/cuc` + `/cuc/duong-day-nong`
- Live: **none P1** · cấm invent SuddenReport* · cấm POST/PUT/DELETE · cấm bind worklogs như đột xuất
- Labels: useFormOptions web-rmms-activity / LOOKUP_STATIC reportSudden+placeholder (không reportSuddenSub)
- filterBar: N/A · GPS out · legacy activity routes out từ hub
- packKind: list (STATUS) · CTX ghi report → note only
- open: GAP-PH-REPORT-SUDDEN-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · GAP-PH-SOURCE-FORM · NOTE-SCOPE · NOTE-PACKKIND · NOTE-PEER-SIBLING · NOTE-OLD-ROUTE · NOTE-SUBKEY · NOTE-FEATURE-PROP

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.sudden | reportSudden | Placeholder | giữ data-placeholder=1 · no Nav |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» giữ |
| hub.period/stat/chart/journal/inspect | — | — | OUT sibling |
| list.* | — | — | deferred / none P1 |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST(deferred) · PH-LIST-TWIN(deferred) · PH-STD · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-report-sudden · product hub `/cuc/bao-cao`

## API / tasks (ids only)
- Live bind: none P1 · sourceFormReady=no
- Nearest cite-only: GET report/worklogs · GET report/maintenance-work-logs (≠ đột xuất)
- Auth session / dang-nhap next=
- real-data §A+§B GAP PASS · §D map out · §E chrome PASS (placeholder)

## UNCLEAR
- GAP-PH-REPORT-SUDDEN-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · GAP-PH-SOURCE-FORM · NOTE-SCOPE · NOTE-PACKKIND · NOTE-PEER-SIBLING · NOTE-OLD-ROUTE · NOTE-SUBKEY · NOTE-FEATURE-PROP

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-sudden-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-sudden-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-report-sudden.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-sudden/STATUS.md
