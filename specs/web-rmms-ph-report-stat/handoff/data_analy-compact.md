# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-ph-report-stat
packKind: list
role: data_analy
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:b1b0882dd9624540001d2889b93f32ba863c56cd5bc909b8f93a896ed5339e72
writtenAt: 2026-11-14T14:20:00.000Z
taskId: task_c2a85df7
sourceFormReady: yes

## Decisions
- changeScope: edit_page (packet new_page+Asset cwd = sai → Delta+CTX+STATUS = edit_page Mobile)
- formPattern: Mobile List(+KPI RO) · no ERP Kind B · no write · master=no demo
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · phone max-width 430
- be: D:/AI-QLBD/Linm.RMMS.WebService · Report · Mobile.Bff :5202 · cấm ERP.* / Web BFF client
- 1 nút only: hub `/cuc/bao-cao` tile `stat` · giữ reportStat · **bỏ** «Chưa có màn hình.» + data-placeholder trên hàng đã wire · Nav → list
- Twin: `/hoat-dong/bao-cao` cùng ReportHubPage nếu hàng có · cấm nút anh em
- List: `/cuc/bao-cao/thong-ke` (+ twin `/hoat-dong/bao-cao/thong-ke`) · Live
- Auth: chưa token → replace `/dang-nhap?next=/cuc/bao-cao/thong-ke` · giữ mở `/cuc` + `/cuc/duong-day-nong`
- Live: GET report/maintenance-summary (+Kpis) · GET report/assets · cấm invent ReportStat* · cấm POST/PUT/DELETE · cấm mock
- Labels: useFormOptions web-rmms-activity / LOOKUP_STATIC reportStat (không reportStatSub)
- filterBar: N/A · GPS out · legacy activity routes out từ hub
- packKind: list (STATUS) · CTX ghi report → note only
- open: GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · GAP-PH-MOBILE-BFF · NOTE-SUBKEY · NOTE-SCOPE · NOTE-PACKKIND · NOTE-PEER-SIBLING · NOTE-OLD-ROUTE

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.stat | reportStat | Button/Nav | → `/cuc/bao-cao/thong-ke` · bỏ placeholder |
| hub.placeholder | placeholder | — | remove on wired stat only |
| kpi.* | Kpis.*Count | Text RO | summary |
| list.* | Code/Title/Day/Route/… | ListRow | maintenance-summary Items |
| assets.* | Route/Item/Qty/… | ListRow | report/assets |
| auth.gate | login | Navigate | next= list path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-06 · PH-STD · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-report-stat · product list `/cuc/bao-cao/thong-ke`

## API / tasks (ids only)
- Live: GET mobile-bff/api/v1/report/maintenance-summary · GET …/report/assets
- Auth session / dang-nhap next=
- real-data §A+§B PASS · §D map out · §E chrome PASS (wire)
- sourceFormReady=yes

## UNCLEAR
- GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · GAP-PH-MOBILE-BFF · NOTE-SUBKEY · NOTE-SCOPE · NOTE-PACKKIND · NOTE-PEER-SIBLING · NOTE-OLD-ROUTE

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-stat-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-stat-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-report-stat.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/STATUS.md
