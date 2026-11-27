# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-ph-patrol-road
packKind: list
role: sa
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T08:50:00.000Z
contentHash: sha256:a52052e5d673e36782ee6fc90916e7f6e73068d4adfe81c8afbe30d70a833fcb
taskId: task_38d55fe1
autoApprove: ON
solution_confirm: approve
changeScope: edit_page
nextRole: team_lead

## Decisions
- changeScope: edit_page · formPattern: Mobile List(+Detail RO) ≤430 · Kind B N/A
- domain: Patrol/patrol · resource sessions · DOMAIN-MAP row applied · GAP-PH-DOMAIN-MAP resolved
- FormMode↔API: hub=nav only · list=GET sessions?patrolType=Tuần đường&search&page&pageSize RO · detail=GET {id} RO · auth=session next= · no Create/Edit write
- API mới: none · entity/migration: none/skip · parent JSON: n/a
- BFF: Mobile.Bff :5202 mobile-bff/api/v1 · cấm Web BFF · cấm ERP.* · cấm invent PhPatrolRoad*
- TZ=n/a · XCO=n/a · SHARE=tenant_keep (autoApprove gates)
- Hub: `/cuc/tuan` patrolRoad/Sub bỏ placeholder → `/cuc/tuan/tuan-duong` · twin `/hoat-dong/tuan` nếu hàng · cấm peer inspect · bare old route out
- DES-GRID / filterBar / report / GPS: N/A Out
- GAP-PH-ROUTE-ALIAS: Design chốt alias→product · Dev mount
- next: team_lead · e2e queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.patrolRoad | patrolRoad/Sub | Button/Nav | → /cuc/tuan/tuan-duong · bỏ wait |
| hub.twin | same | Button/Nav | twin list nếu hàng |
| list.search | search | Text/Search | GET Live |
| list.patrolType | Tuần đường | Query | AllowedPatrolTypes |
| list.row | code/route/status/date/user | ListRow | RO |
| list.pager | page/pageSize | Pager | query |
| empty/error | Empty+retry | Empty+Button | toast · cấm alert |
| detail.* | PatrolSessionDto | Text RO | GET {id} |
| auth.gate | login | Navigate | next=/cuc/tuan/tuan-duong |
| public.keep | — | — | /cuc + hotline |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl=file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/ui/prototype/index.html
- mfeStdUrl=http://localhost:9301/web-rmms-ph-patrol-road
- productRoute=/cuc/tuan/tuan-duong · /:id
- DES-GRID / filterBar Kind B: N/A

## API / tasks (ids only)
- FormMode↔API: List(+Detail RO) · API-01 GET …/patrol/sessions?patrolType=Tuần đường&search&page&pageSize · API-02 GET …/patrol/sessions/{id}
- TZ=n/a · XCO=n/a · SHARE=tenant_keep
- T-* (TL): hub wire · list+detail Live · auth next= · mount alias · no invent PhPatrolRoad* · no write

## UNCLEAR
- GAP-PH-DOMAIN-MAP = resolved
- GAP-PH-ROUTE-ALIAS → Dev mount
- NOTE-PEER-INSPECT · NOTE-OLD-ROUTE = Leave · NOTE-SCOPE CLOSED

## Full paths (Read only if needed)
- sa: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/be/solution-discovery.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/ui/design.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-patrol-road-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-patrol-road-real-data.md
- DOMAIN-MAP: D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/STATUS.md
- next: team_lead · task/web-rmms-ph-patrol-road.md
