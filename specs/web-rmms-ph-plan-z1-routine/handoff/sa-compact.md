# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-ph-plan-z1-routine
packKind: list
role: sa
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:a10ee507a56d3bb47486f5cc7f76d73baf2c7ef7c55f67d10f0f6b8fb2f12aba
writtenAt: 2026-11-14T01:00:00.000Z
taskId: task_4dbe2d80
autoApprove: true
e2eQa: queued
solution_confirm: approve
sourceFormReady: no
changeScope: edit_page

## Decisions
- changeScope: edit_page · formPattern: Mobile hub placeholder · N/A ERP Modal/filterBar
- mfe: Linm.Web.RMMS.Mobile · be: Linm.RMMS.WebService · BFF Mobile :5202 proxy · **no** P1 HTTP
- DOMAIN-MAP slug → Maintenance provisional · GAP-PH-DOMAIN-MAP **open** until Live
- FormMode↔API: Placeholder hub only · **no** Live GET/Write bind P1
- cite only: GET maintenance/work-orders · integration/departments|org-units · **cấm** bind
- entity/migration: none · Step 4b skip @ SA
- TZ=none · XCO=none · SHARE=n/a (re-open when Live)
- 1 nút planZone1×planRoutine · **giữ** data-placeholder=1 · **cấm** Nav list · alias hub-focus
- cấm invent Zone1Routine* / list API · cấm ERP.* · cấm web-bff · cấm workType map

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planZone1 | planZone1 | Accordion | LOOKUP · expand only |
| hub.planRoutine | planRoutine | Placeholder | data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |
| std.alias | PH-STD | — | hub-focus · no list |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC
- PH-LIST / PH-LIST-TWIN deferred
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z1-routine/ui/prototype/index.html
- mfeStdUrl: http://localhost:9301/web-rmms-ph-plan-z1-routine

## API / tasks (ids only)
- FormMode↔API: Placeholder · no Live
- entity/migration: none
- TZ/XCO/SHARE: none / none / n/a
- T-*: (TL)

## UNCLEAR
- GAP-PH-WORKTYPE / ZONE-CODE / LIST-API → BE when Live
- GAP-PH-DOMAIN-MAP → SA reopen when Live
- GAP-PH-ROUTE-ALIAS → Dev (hub-focus · no list mount)
- none blocking SA P1

## Full paths
- solution: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z1-routine/be/solution-discovery.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z1-routine/ui/design.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z1-routine/handoff/design-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z1-routine/STATUS.md
