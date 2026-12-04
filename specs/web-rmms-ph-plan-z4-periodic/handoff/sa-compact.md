# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-ph-plan-z4-periodic
packKind: list
role: sa
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:5dc960139f11500ae4cbe1b7fe66b98ff0ddb4d85a558bad5353bfb924357676
writtenAt: 2026-11-14T04:35:00.000Z
taskId: task_fa2a1dcf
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
- 1 nút planZone4×planPeriodic · **giữ** data-placeholder=1 · **cấm** Nav list · alias hub-focus
- cấm invent Zone4Periodic* / list API · cấm ERP.* · cấm web-bff · cấm workType map

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planZone4 | planZone4 | Accordion | LOOKUP · expand only |
| hub.planPeriodic | planPeriodic | Placeholder | data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |
| std.alias | PH-STD | — | hub-focus · no list |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC
- PH-LIST / PH-LIST-TWIN deferred
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-periodic/ui/prototype/index.html
- mfeStdUrl: http://localhost:9301/web-rmms-ph-plan-z4-periodic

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
- solution: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-periodic/be/solution-discovery.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-periodic/ui/design.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-periodic/handoff/design-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-periodic/STATUS.md
