# Handoff compact — team_lead

schemaVersion: 1
feature: web-rmms-ph-report-inspect
packKind: list
role: team_lead
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:7445069d6fb3f72fafad6cf91edf7b59f5dd450456195eb1c967c2066773a52b
writtenAt: 2026-11-14T16:20:00.000Z
taskId: task_e18e9502
autoApprove: true
e2eQa: queued
changeScope: edit_page
formPattern: Mobile List(+Detail RO) · N/A Kind B
route_confirm: confirm

## Decisions
- changeScope: edit_page · packKind list · demo N/A · phone 430 · mfe Mobile · be Report + Mobile.Bff :5202 · **cấm** ERP.* / Web BFF
- route_confirm: product `/cuc/bao-cao/nhat-ky-tuan-kiem` · alias `/web-rmms-ph-report-inspect` → product · twin hub/list nếu có · mfeStdUrl :9301
- Hub: 1 nút `inspect` · giữ reportInspect+reportInspectSub · bỏ placeholder · NOTE-SUBKEY Dev
- Live: GET mobile-bff/api/v1/report/patrol-log-inspect?from&to&routeId&search&q&page&pageSize · DTO ReportPatrolLogInspectRowDto · export opt · **cấm** invent PhReportInspect* · write Out · seed Out
- Auth next= · public /cuc+hotline keep · Labels LOOKUP web-rmms-activity
- filterBar / LinErpListFilterBar N/A · Step4b/migration skip · peers journal/period/sudden/stat/chart Out
- T-*: T-FE-01..06 · T-BE-01..02 · T-QA-01 (queued) · priors gates confirmed
- open→Dev: NOTE-SUBKEY · NOTE-EXPORT opt

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| hub.inspect | Button/Nav | reportInspect/Sub · drop placeholder |
| list.search/from/to/routeId | Text/Date/Select | Live query |
| list.row | ListRow RO | DTO fields + pager |
| detail | Text RO | optional /:id |
| export | Button opt | GET …/export |
| auth.gate | Navigate | dang-nhap next= |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/ui/prototype/index.html
- mfeStdUrl: http://localhost:9301/web-rmms-ph-report-inspect
- product: /cuc/bao-cao/nhat-ky-tuan-kiem

## API / tasks (ids only)
- GET …/report/patrol-log-inspect · GET …/export (opt)
- T-FE-01 hub · T-FE-02 alias/shell · T-FE-03 Live list · T-FE-04 auth · T-FE-05 detail opt · T-FE-06 export opt
- T-BE-01 BFF proxy · T-BE-02 Report reuse · T-QA-01 queued
- next: `/agent-dev` → implement/web-rmms-ph-report-inspect.md

## UNCLEAR
- (none blocking) · NOTE-SUBKEY · NOTE-EXPORT → Dev

## Full paths
- task: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/task/web-rmms-ph-report-inspect.md
- sa compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/handoff/sa-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/STATUS.md
