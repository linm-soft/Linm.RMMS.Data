# Handoff compact — team_lead

schemaVersion: 1
feature: web-rmms-ph-report-stat
packKind: list
role: team_lead
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:b1b0882dd9624540001d2889b93f32ba863c56cd5bc909b8f93a896ed5339e72
writtenAt: 2026-11-14T15:00:00.000Z
taskId: task_7085f317
autoApprove: true
e2eQa: queued
sourceFormReady: yes
changeScope: edit_page
formPattern: Mobile List(+KPI RO + assets RO) · N/A Kind B
route_confirm: approve

## Decisions
- Scope: edit_page · hub `stat`/`reportStat` wire · drop placeholder · Nav → `/cuc/bao-cao/thong-ke` (+ twin) · Live GET maintenance-summary + assets · alias `/web-rmms-ph-report-stat` → product · auth next= · LOOKUP labels
- Out: invent ReportStat* · mock · write · Kind B · GPS · sibling tiles · export P1 · Step4b/migration · ERP.* / Web BFF
- BE: reuse ReportQueryController · Mobile.Bff proxy only · GAP DOMAIN-MAP + MOBILE-BFF closed
- T-01 hub · T-02 list+KPI · T-03 search/pager · T-04 assets · T-05 auth · T-06 alias · T-07 labels · T-08 BFF verify · T-09 QA prep
- E2E chỉ `/agent-qa*` · cấm implement ở team_lead

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.stat | reportStat | Button/Nav | T-01 drop placeholder |
| kpi.* | Kpis.*Count | Text RO | T-02 |
| search | search/q | Text/Search | T-03 + from/to/workType |
| list.* | Code/Title/Day/… | ListRow | T-02 pager T-03 |
| assets.* | Route/Item/Qty/… | ListRow | T-04 |
| auth.gate | login | Navigate | T-05 next= |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-06 · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/ui/prototype/index.html
- mfeStdUrl: http://localhost:9301/web-rmms-ph-report-stat
- product: /cuc/bao-cao/thong-ke · twin /hoat-dong/bao-cao/thong-ke

## API / tasks (ids only)
- GET …/report/maintenance-summary · GET …/report/assets
- T-01..T-09 · owner Dev FE · T-08 BE only if proxy broken
- Gates: G-01..G-12 · R-00..R-04 · G-09 N/A

## UNCLEAR
- (none blocking) · NOTE-MFE-FEATURE-ATTR optional Dev

## Full paths
- task: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/task/web-rmms-ph-report-stat.md
- sa compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/handoff/sa-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/STATUS.md
- next: dev · implement/web-rmms-ph-report-stat.md
