# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-ph-report-sudden
packKind: list
role: sa
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:a67cfb1d001b27d52701d860af06b091469fcb6da3d3011a219e982334634f20
writtenAt: 2026-11-14T14:05:00.000Z
taskId: task_30354215
autoApprove: true
e2eQa: queued
solution_confirm: approve
sourceFormReady: no
changeScope: edit_page

## Decisions
- changeScope: edit_page · formPattern: Mobile hub placeholder · N/A ERP Modal/filterBar
- mfe: Linm.Web.RMMS.Mobile · be: Linm.RMMS.WebService Report · BFF Mobile :5202 proxy
- DOMAIN-MAP slug `web-rmms-ph-report-sudden` → report · GAP-PH-DOMAIN-MAP ownership closed · Live deferred
- FormMode↔API: Placeholder hub · **no** Live GET/write P1 · **cấm** Nav `/dot-xuat` · **cấm** worklogs-as-đột-xuất
- cite only: GET report/worklogs · GET report/maintenance-work-logs
- entity/migration: **none** · Step 4b skip @ SA
- TZ/XCO/SHARE: n/a / n/a / n/a (P1) · reopen khi Live
- write Out · cấm invent SuddenReport* · cấm ERP.* · cấm web-bff · sibling period/stat/chart/journal/inspect Out
- Dev P1: giữ placeholder · alias hub-focus · cấm list mount

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.sudden | reportSudden | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ «Chưa có màn hình.» |
| hub.period/stat/chart/journal/inspect | — | — | OUT sibling |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |
| std.alias | PH-STD | — | hub-focus · no list |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC
- PH-LIST / twin deferred
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-sudden/ui/prototype/index.html
- peerStdUrl / mfeStdUrl: http://localhost:9301/web-rmms-ph-report-sudden

## API / tasks (ids only)
- FormMode↔API: Placeholder · Live none P1
- entity/migration: none
- TZ/XCO/SHARE: n/a / n/a / n/a
- T-*: (TL)

## UNCLEAR
- GAP-PH-REPORT-SUDDEN-API → BE/SA re-pass trước Live (cấm invent · cấm bind worklogs-as-đột-xuất)
- GAP-PH-SOURCE-FORM → carry · sourceFormReady=no
- GAP-PH-ROUTE-ALIAS → Dev hub-focus (Design CLOSED)
- none blocking placeholder DoD

## Full paths (Read only if needed)
- solution: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-sudden/be/solution-discovery.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-sudden/ui/design.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-sudden-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-sudden-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-sudden/handoff/design-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-sudden/STATUS.md
