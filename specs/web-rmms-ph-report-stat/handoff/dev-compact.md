# Handoff compact — dev

schemaVersion: 1
feature: web-rmms-ph-report-stat
packKind: list
role: dev
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:b1b0882dd9624540001d2889b93f32ba863c56cd5bc909b8f93a896ed5339e72
writtenAt: 2026-11-14T15:45:00.000Z
taskId: task_6179825b
autoApprove: ON
devSlash: /agent-dev
mfeStdUrl: http://localhost:9301/web-rmms-ph-report-stat
mfeStdRoute: /web-rmms-ph-report-stat
productRoute: /cuc/bao-cao/thong-ke
peerStdUrl: http://localhost:9301/web-rmms-ph-report-stat

## Decisions
- changeScope: edit_page · Mobile List(+KPI RO + assets RO) ≤430 · Kind B/DES-GRID N/A
- FE: hub stat/reportStat wire · alias→product · twin list · auth next= · toast no alert
- Live: GET report/maintenance-summary (+Kpis/Items) · GET report/assets
- BE: wire-only · reuse ReportQueryController · Step4b **none** · DOMAIN-MAP Report · **cấm** ReportStat*/ERP.*
- BFF: Mobile.Bff catch-all report/** verified · cấm Web BFF client
- Build: yarn build PASS · dotnet build API PASS
- e2e/start:std: skipped (queued QA)
- Leave: sibling tiles · export P1
- next: /agent-qa* · roleOnly stop (GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.stat | reportStat | Button/Nav | → thong-ke · placeholder removed |
| hub.twin | same | Button/Nav | /hoat-dong/bao-cao |
| kpi.* | Kpis.*Count | Text RO | summary |
| search | search/q | Text/Search | + from/to/workType |
| list.* | Code/Title/Day/… | ListRow RO | maintenance-summary + pager |
| assets.* | Route/Item/Qty/… | ListRow RO | report/assets |
| auth.gate | login | Navigate | next= product |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-01..06 · PH-STD · PH-AUTH · PH-PUBLIC
- mfeStdUrl= http://localhost:9301/web-rmms-ph-report-stat
- product= /cuc/bao-cao/thong-ke · twin=/hoat-dong/bao-cao/thong-ke

## API / tasks (ids only)
- GET mobile-bff/api/v1/report/maintenance-summary · GET …/report/assets
- T-01..T-09 **done** · G-01..G-12 · R-00..R-04 ready QA
- T-QA-* pending QA

## Debt
- none P1 · E2E → QA · sibling/export Out

## UNCLEAR
- none · GAP-PH-ROUTE-ALIAS closed · DOMAIN-MAP+MOBILE-BFF closed

## Full paths
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/implement/web-rmms-ph-report-stat.md
- task: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/task/web-rmms-ph-report-stat.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/STATUS.md
