# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-ph-plan-z3-routine
packKind: list
role: sa
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:13148b7ce89971583069e65c9616ea7cddb1633755c59d6078a2aed009094bdb
writtenAt: 2026-11-14T03:05:00.000Z
taskId: task_941d0519
autoApprove: true
e2eQa: queued
solution_confirm: approve
sourceFormReady: no
changeScope: edit_page

## Decisions
- changeScope: edit_page · formPattern: Mobile hub placeholder · N/A ERP Modal/filterBar
- mfe: Linm.Web.RMMS.Mobile · be: Linm.RMMS.WebService Maintenance cite · BFF Mobile :5202 proxy · **no** client call P1
- DOMAIN-MAP slug `web-rmms-ph-plan-z3-routine` → maintenance **draft** · GAP-PH-DOMAIN-MAP open until Live
- FormMode↔API: Placeholder hub · **no** Live GET · **cấm** Nav list P1 · 1 nút planZone3×planRoutine giữ data-placeholder=1
- entity/migration: **none** · Step 4b skip @ SA
- TZ/XCO/SHARE: deferred / deferred / deferred (no Live P1)
- write Out · cấm invent PlanZ3*/list controller · cấm ERP.* · cấm web-bff · cấm map workType
- cite only: GET maintenance/work-orders · integration/departments|org-units
- open: GAP-PH-WORKTYPE / ZONE-CODE / LIST-API / DOMAIN-MAP → BE · ROUTE-ALIAS → Dev

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planZone3 | planZone3 | Accordion | LOOKUP · expand only |
| hub.planRoutine | planRoutine | Placeholder | giữ placeholder · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |
| std.alias | PH-STD | — | hub-focus · no list |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC
- PH-LIST / twin deferred (no fake)
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-routine/ui/prototype/index.html
- peerStdUrl / mfeStdUrl: http://localhost:9301/web-rmms-ph-plan-z3-routine

## API / tasks (ids only)
- FormMode↔API: Placeholder · Live none P1
- entity/migration: none / none
- TZ/XCO/SHARE: deferred
- T-HUB · T-STD · T-AUTH · T-LIST deferred · T-BE-MAP when Live · T-MIG none

## UNCLEAR
- GAP-PH-WORKTYPE / ZONE-CODE / LIST-API / DOMAIN-MAP → BE (not blocking SA P1)
- GAP-PH-ROUTE-ALIAS → Dev

## Full paths (Read only if needed)
- solution: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-routine/be/solution-discovery.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-routine/ui/design.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z3-routine-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z3-routine-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-routine/handoff/design-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-routine/STATUS.md
