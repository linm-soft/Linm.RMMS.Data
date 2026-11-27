# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-ph-plan-z4-routine
packKind: list
role: sa
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:c3084afe902a4b86f77c5b2cae2f72c06584b3d6cbaf79379778f68a305a94d5
writtenAt: 2026-11-14T04:10:00.000Z
taskId: task_3c3b76b9
autoApprove: true
e2eQa: queued
solution_confirm: approve
sourceFormReady: no
changeScope: edit_page

## Decisions
- changeScope: edit_page · Mobile hub placeholder · N/A Modal/Slideout · N/A Kind B
- P1: **no** Live GET/Write · **no** migration · **no** invent PlanZ4Routine*
- 1 nút planZone4×planRoutine · giữ data-placeholder=1 + LOOKUP · cấm Nav list
- BFF: Mobile.Bff :5202 only · cấm Web BFF · cấm ERP.*
- cite only: GET maintenance/work-orders · integration/departments|org-units
- alias `/web-rmms-ph-plan-z4-routine` = hub-focus stub · PH-LIST deferred
- twin hub cùng rule · auth next= · public /cuc+hotline giữ
- GAP → TL/Dev/BE · solution_confirm=approve

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planZone4 | planZone4 | Accordion | LOOKUP · no API |
| hub.planRoutine | planRoutine | Placeholder | giữ placeholder · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC
- PH-LIST deferred · reviewUrl prototype · mfeStdUrl :9301/web-rmms-ph-plan-z4-routine

## API / tasks (ids only)
- Live bind: none P1 · Write: none · entity/migration: skip
- FormMode↔API: Placeholder hub only
- cite: mobile-bff/api/v1/maintenance/work-orders · integration/departments|org-units
- DOMAIN-MAP: cite maintenance + web-rmms-work / ph-plan-info peers · row Live = GAP-PH-DOMAIN-MAP
- GAP-PH-WORKTYPE · ZONE-CODE · LIST-API · DOMAIN-MAP · ROUTE-ALIAS
- T-*: (TL) hub keep · no list mount · no Live fetch

## UNCLEAR
- (none for SA DoR) · Live GAPs owned BE when contract ready

## Full paths
- solution: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-routine/be/solution-discovery.md
- design compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-routine/handoff/design-compact.md
- DOMAIN-MAP: D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-routine/STATUS.md
