# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-ph-report-stat
packKind: list
role: sa
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:b1b0882dd9624540001d2889b93f32ba863c56cd5bc909b8f93a896ed5339e72
writtenAt: 2026-11-14T14:50:00.000Z
taskId: task_9e43ab35
autoApprove: true
solution_confirm: approve
sourceFormReady: yes
changeScope: edit_page
formPattern: Mobile List(+KPI RO + assets RO) · N/A Kind B

## Decisions
- domain: Report / `report` · reuse ReportQueryController · **cấm** invent ReportStat*
- DOMAIN-MAP slug row applied · GAP-PH-DOMAIN-MAP **closed**
- Live: GET mobile-bff/api/v1/report/maintenance-summary (+Kpis/Items) · GET …/report/assets
- BFF: Mobile.Bff :5202 catch-all MobileApiProxyController · proxy only · **cấm** web-bff client · GAP-PH-MOBILE-BFF **closed**
- hub: tile `stat`/`reportStat` · drop placeholder · Nav → `/cuc/bao-cao/thong-ke` (+ twin)
- alias `/web-rmms-ph-report-stat` → product list (Design CLOSED)
- write/export Out P1 · migration/Step4b skip · no new entity
- TZ=tz_display · XCO=xco_na · SHARE=share_na
- Labels: LOOKUP web-rmms-activity / reportStat · cấm reportStatSub / hardcode VN
- sibling period/sudden/chart/journal/inspect Out · worklogs-as-stat Out

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.stat | reportStat | Button/Nav | drop placeholder · → thong-ke |
| kpi.* | Kpis.*Count | Text RO | summary |
| search | search/q | Text/Search | + from/to/workType |
| list.* | Code/Title/Day/… | ListRow | maintenance-summary + pager |
| assets.* | Route/Item/Qty/… | ListRow | report/assets |
| auth.gate | login | Navigate | next=/cuc/bao-cao/thong-ke |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-06 · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/ui/prototype/index.html
- mfeStdUrl: http://localhost:9301/web-rmms-ph-report-stat
- product: /cuc/bao-cao/thong-ke · twin /hoat-dong/bao-cao/thong-ke

## API / FormMode↔API
- Live GET …/report/maintenance-summary · GET …/report/assets
- DTO: ReportMaintenanceSummaryPagedResult · ReportAssetRowDto
- Auth dang-nhap next= · public /cuc+hotline keep
- entity/migration: none · BFF proxy only

## Gates
- TZ tz_display · XCO xco_na · SHARE share_na
- solution_confirm approve

## UNCLEAR
- (none blocking) · NOTE-MFE-FEATURE-ATTR optional Dev

## Full paths
- solution: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/be/solution-discovery.md
- design compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/handoff/design-compact.md
- DOMAIN-MAP: D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/STATUS.md
- next: team-lead
