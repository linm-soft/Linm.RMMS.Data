# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-report-inspect
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:7445069d6fb3f72fafad6cf91edf7b59f5dd450456195eb1c967c2066773a52b
writtenAt: 2026-11-14T15:55:00.000Z
taskId: task_ffaa3878

## Decisions
- changeScope: edit_page · formPattern Mobile List(+Detail RO) · no Kind B · no write P1
- packKind: list (CTX report = note) · demo N/A · phone 430 · mfe Mobile · be Report · BFF :5202 mobile-bff · cấm ERP.* / Web BFF
- 1 nút hub `inspect`: giữ reportInspect+reportInspectSub · bỏ placeholder · → `/cuc/bao-cao/nhat-ky-tuan-kiem` · twin hub nếu có
- Live: GET mobile-bff/api/v1/report/patrol-log-inspect?from&to&routeId&search&q&page&pageSize · DTO ReportPatrolLogInspectRowDto · export opt · cấm invent PhReportInspect* · cấm mock/seed · cấm POST/PUT/DELETE
- Auth: next= path · public `/cuc`+hotline keep · labels LOOKUP web-rmms-activity
- List AC L-01..L-09 · Report AC R-01..R-06 PASS (doc) · autoApprove=ON
- open: GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · GAP-PH-MOBILE-BFF · NOTE-SUBKEY · NOTE-EXPORT (peer/journal/desktop/old/pack/scope out)

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| hub.inspect | Button/Nav | reportInspect/Sub → product list |
| list.search/from/to/routeId | Text/Date/Select | Live query |
| list.row | Text RO | day/route/staff/km/workItem/condition/status |
| detail | Text RO | DTO · optional |
| export | Button opt | GET …/export |
| auth.gate | Navigate | dang-nhap next= |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-report-inspect · product `/cuc/bao-cao/nhat-ky-tuan-kiem`

## API / tasks (ids only)
- GET mobile-bff/api/v1/report/patrol-log-inspect (+ optional /export)
- Auth session / dang-nhap next=
- Design: prototype+reviewUrl+control-map · filterBar N/A

## UNCLEAR
- GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · GAP-PH-MOBILE-BFF · NOTE-SUBKEY · NOTE-EXPORT

## Full paths (Read only if needed)
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-inspect-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-inspect-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/STATUS.md
