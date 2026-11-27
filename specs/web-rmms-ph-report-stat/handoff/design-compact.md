# Handoff compact — design

schemaVersion: 1
feature: web-rmms-ph-report-stat
packKind: list
role: design
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:b1b0882dd9624540001d2889b93f32ba863c56cd5bc909b8f93a896ed5339e72
writtenAt: 2026-11-14T14:45:00.000Z
taskId: task_1709d461
autoApprove: true
e2eQa: queued
design_confirm: approve
sourceFormReady: yes

## Decisions
- changeScope: edit_page (reject new_page+Asset)
- formPattern: Mobile List(+KPI RO + assets RO) · N/A ERP Modal/Slideout · N/A Kind B
- real_view_parity: v1 (hub wire + Live list/KPI/assets · cấm mock SSOT)
- 1 nút: hub `/cuc/bao-cao` (+ twin) tile `stat` / LOOKUP `reportStat` · **bỏ** data-placeholder + placeholder · Nav → `/cuc/bao-cao/thong-ke`
- product list `/cuc/bao-cao/thong-ke` (+ twin) · alias `/web-rmms-ph-report-stat` → product list (GAP-PH-ROUTE-ALIAS RESOLVED)
- Live: GET mobile-bff/api/v1/report/maintenance-summary (+Kpis/Items) · GET …/report/assets · cấm invent ReportStat* · write Out · export P1 optional cite
- Labels: useFormOptions web-rmms-activity / LOOKUP reportStat · cấm reportStatSub / hardcode VN
- DES-GRID / LinErpListFilterBar / filter-bar-layout-hard: N/A · Report R-00..R-04 · G-01..G-12 · G-09 N/A
- Leave: N/A dirty · empty/error toast · cấm alert · GPS/map Out
- sibling period/sudden/chart/journal/inspect Out · bare legacy activity routes Out
- open→SA: GAP-PH-DOMAIN-MAP · GAP-PH-MOBILE-BFF

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.stat | reportStat | Button/Nav | drop placeholder · → thong-ke |
| hub.placeholder | placeholder | — | remove on wired stat |
| kpi.* | Kpis.*Count | Text RO | summary |
| search | search/q | Text/Search | + optional from/to/workType |
| list.* | Code/Title/Day/… | ListRow | maintenance-summary + pager |
| assets.* | Route/Item/Qty/… | ListRow | report/assets |
| auth.gate | login | Navigate | next=/cuc/bao-cao/thong-ke |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-06 · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/ui/prototype/index.html
- peerStdUrl: http://localhost:9301/web-rmms-ph-report-stat
- mfeStdUrl: http://localhost:9301/web-rmms-ph-report-stat
- product: /cuc/bao-cao/thong-ke · twin /hoat-dong/bao-cao/thong-ke

## API / tasks (ids only)
- GET …/report/maintenance-summary · GET …/report/assets
- Auth dang-nhap next= · public /cuc+hotline keep
- design_confirm approve · Grid Kind B N/A · DES A–D PASS · R-00/R-01 Live

## UNCLEAR
- GAP-PH-DOMAIN-MAP → SA (Report · maintenance-summary + assets · cấm invent)
- GAP-PH-MOBILE-BFF → SA/Dev (proxy report/** · cấm Web BFF client)
- GAP-PH-ROUTE-ALIAS → RESOLVED (alias → product list)
- NOTE-PEER-SIBLING · NOTE-SUBKEY · NOTE-OLD-ROUTE · NOTE-SCOPE · NOTE-PACKKIND → CLOSED Design

## Full paths
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/ui/prototype/index.html
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-stat-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-stat-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/handoff/po-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/STATUS.md
