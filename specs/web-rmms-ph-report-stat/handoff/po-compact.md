# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-report-stat
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:b1b0882dd9624540001d2889b93f32ba863c56cd5bc909b8f93a896ed5339e72
writtenAt: 2026-11-14T14:35:00.000Z
taskId: task_7e736191
sourceFormReady: yes
changeScope: edit_page
formPattern: Mobile List(+KPI RO) · no ERP Kind B · no write
autoApprove: ON

## Decisions
- 1 nút hub `stat` · LOOKUP reportStat · bỏ placeholder + data-placeholder trên hàng đã wire · Nav → `/cuc/bao-cao/thong-ke`
- Twin `/hoat-dong/bao-cao` cùng wire nếu hàng có · cấm sibling period/sudden/chart/journal/inspect
- List Live: GET maintenance-summary (+Kpis/Items) · GET report/assets · cấm invent ReportStat* · cấm mock · cấm POST/PUT/DELETE
- KPI 6 RO · search/q · optional from/to/workType · pager · assets section RO
- filterBar Kind B N/A · GPS out · legacy activity routes out
- Auth: chưa token → `/dang-nhap?next=/cuc/bao-cao/thong-ke` · giữ `/cuc` + hotline
- packKind list confirm · CTX report = note · NOTE-SCOPE edit_page (bác new_page/Asset)
- Labels: useFormOptions web-rmms-activity · cấm reportStatSub / hardcode VN
- Alias `/web-rmms-ph-report-stat` → product list (Design/Dev)
- BE: RMMS.WebService Report · Mobile.Bff :5202 · cấm ERP.* / Web BFF client

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.stat | reportStat | Button/Nav | → thong-ke · bỏ placeholder |
| kpi.* | Kpis.*Count | Text RO | summary |
| search | search/q | Text/Search | + optional date/workType |
| list.* | Code/Title/Day/… | ListRow | maintenance-summary |
| assets.* | Route/Item/Qty/… | ListRow | report/assets |
| auth.gate | login | Navigate | next= list path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-06 · PH-STD · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-report-stat
- product list: `/cuc/bao-cao/thong-ke` (+ twin)

## Grid / Report AC (ids)
- G-01..G-12 hub wire + Live list+KPI+assets · G-09 N/A Kind B
- R-00 list confirm · R-01 Live PASS · R-02 export Out · R-03 sibling cite · R-04 write Out

## API / tasks (ids only)
- Live: GET mobile-bff/api/v1/report/maintenance-summary · GET …/report/assets
- Auth session / dang-nhap next=
- open: GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · GAP-PH-MOBILE-BFF · NOTE-*

## UNCLEAR
- GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · GAP-PH-MOBILE-BFF (SA/Design/Dev) · NOTE-SUBKEY · NOTE-SCOPE · NOTE-PACKKIND · NOTE-PEER-SIBLING · NOTE-OLD-ROUTE

## Full paths
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-stat-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-stat-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/STATUS.md
- next: Design · phone 430 · PH-* · reviewUrl
