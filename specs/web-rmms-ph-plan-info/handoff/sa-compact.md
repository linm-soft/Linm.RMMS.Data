# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-ph-plan-info
packKind: list
role: sa
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:d1c32dd7d30463f2ccc88a7703de2d1b8e720d6c5fb64b72e672bffe3dd66d55
writtenAt: 2026-11-14T00:32:00.000Z
taskId: task_04179b6c
autoApprove: true
e2eQa: queued
solution_confirm: approve

## Decisions
- changeScope: edit_page · formPattern: Mobile List(+Detail RO) · N/A ERP Modal/filterBar
- mfe: Linm.Web.RMMS.Mobile · be: Linm.RMMS.WebService Maintenance · BFF Mobile :5202 proxy
- DOMAIN-MAP slug `web-rmms-ph-plan-info` → maintenance · GAP-PH-DOMAIN-MAP closed
- FormMode↔API: List RO ↔ API-01 GET work-orders (?search/page/pageSize · **cấm** workType=) · Detail ↔ API-02 GET {id} · hub planInfo nav only
- entity/migration: reuse WorkOrder · **none** · Step 4b skip @ SA
- TZ=required · XCO=get_only · SHARE=tenant_keep
- write Out P1 · cấm invent PlanInfo* · cấm ERP.* · cấm web-bff client
- open: GAP-PH-ROUTE-ALIAS → Dev

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planInfo | planInfo | Button/Nav | → list · remove placeholder |
| list.search | search | Text/Search | API-01 ?search |
| list.row | Code…Progress | ListRow RO | API-01 |
| pager | page | Pager | page/pageSize |
| detail | DTO RO | Text RO | API-02 |
| auth.gate | login | Navigate | next= |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST · PH-LIST-TWIN · PH-01..05 · PH-10 · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/ui/prototype/index.html
- peerStdUrl / mfeStdUrl: http://localhost:9301/web-rmms-ph-plan-info

## API / tasks (ids only)
- FormMode↔API: List↔API-01 · Detail↔API-02 · hub nav
- entity/migration: reuse / none
- TZ/XCO/SHARE: required / get_only / tenant_keep
- T-*: (TL)

## UNCLEAR
- GAP-PH-ROUTE-ALIAS → Dev
- none blocking SA

## Full paths (Read only if needed)
- solution: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/be/solution-discovery.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/ui/design.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-info-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-info-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/handoff/design-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/STATUS.md
