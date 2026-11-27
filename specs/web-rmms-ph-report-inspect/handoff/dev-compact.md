# Handoff compact — dev

schemaVersion: 1
feature: web-rmms-ph-report-inspect
packKind: list
role: dev
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:7445069d6fb3f72fafad6cf91edf7b59f5dd450456195eb1c967c2066773a52b
writtenAt: 2026-11-14T16:40:00.000Z
taskId: task_2b551711
autoApprove: true
e2eQa: queued
changeScope: edit_page
formPattern: Mobile List(+Detail RO + export) · N/A Kind B

## Decisions
- Hub tile `inspect` wired · `reportInspect`+`reportInspectSub` · drop placeholder · Nav product/twin
- Alias `/web-rmms-ph-report-inspect` → `/cuc/bao-cao/nhat-ky-tuan-kiem` · twin list
- Live GET mobile-bff/api/v1/report/patrol-log-inspect · DTO ReportPatrolLogInspectRowDto · export + detail RO shipped
- Auth next=/cuc/bao-cao/nhat-ky-tuan-kiem · **cấm** invent PhReportInspect* · Step4b skip · **cấm** ERP.*
- Labels LOOKUP + page catalog · useFormOptions web-rmms-activity
- Build: MFE yarn build PASS · Api+Mobile.Bff dotnet PASS · e2e skipped (QA)

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| hub.inspect | Button/Nav | wired · subKey keep |
| list.search/from/to/routeId | Text/Date/Text | Live query |
| list.row | ListRow RO | DTO + pager |
| detail | Text RO | /:id state+lookup |
| export | Button | GET …/export CSV |
| auth.gate | Navigate | dang-nhap next= |

## Screens / zones (ids only)
- PH-HUB · PH-HUB-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-STD · PH-AUTH
- mfeStdUrl: http://localhost:9301/web-rmms-ph-report-inspect
- product: /cuc/bao-cao/nhat-ky-tuan-kiem · twin /hoat-dong/bao-cao/nhat-ky-tuan-kiem

## API / tasks (ids only)
- GET …/report/patrol-log-inspect · GET …/export
- T-FE-01..06 · T-BE-01..02 done · T-QA-01 queued
- next: `/agent-qa*` → qa/scenarios.md

## UNCLEAR
- (none) · routeId free-text (no invent master)

## Full paths
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/implement/web-rmms-ph-report-inspect.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/STATUS.md
