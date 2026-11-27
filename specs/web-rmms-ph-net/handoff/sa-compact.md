# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-ph-net
packKind: list
role: sa
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T04:20:00.000Z
contentHash: sha256:c4ac2d74283001c3de59efa43dbfa65b942eee85ef7ef888ca18b7398a42cd6e
taskId: task_a46cfcd2
autoApprove: ON
solution_confirm: approve
changeScope: edit_page
nextRole: team_lead

## Decisions
- changeScope: edit_page · formPattern: Mobile List(+Detail RO) ≤430 · Kind B N/A
- domain: Integration/integration · resource road-routes · DOMAIN-MAP row applied · GAP-PH-DOMAIN-MAP resolved
- FormMode↔API: hub=nav only · list=GET search/list RO · detail=GET {id} RO · auth=session next= · no Create/Edit write
- API mới: none · entity/migration: none/skip · parent JSON: n/a
- BFF: Mobile.Bff :5202 mobile-bff/api/v1 · cấm Web BFF · cấm ERP.* · cấm invent PhNet*
- TZ=n/a · XCO=n/a · SHARE=tenant_keep (autoApprove gates)
- Hub: InfoHub net/netSub bỏ wait → /cuc/mang-luoi · /hoat-dong no-op
- DES-GRID / filterBar / report: N/A
- GAP-PH-ROUTE-ALIAS: Design chốt alias→product · Dev mount
- next: team_lead · e2e queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.net | net/netSub | Button/Nav | → /cuc/mang-luoi · bỏ wait |
| list.search | search | Text/Search | GET search Live |
| list.row | Code/Name/Kind/Class | ListRow | RO |
| list.pager | page/pageSize | Pager | query |
| empty/error | Empty+retry | Empty+Button | toast · cấm alert |
| detail.* | DTO RO | Text RO | GET {id} |
| auth.gate | login | Navigate | next=/cuc/mang-luoi |
| public.keep | — | — | /cuc + hotline |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg (M2 row1)
- reviewUrl=file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/ui/prototype/index.html
- peerStdUrl=http://localhost:9301/web-rmms-ph-net
- productRoute=/cuc/mang-luoi
- DES-GRID / filterBar Kind B: N/A

## API / tasks (ids only)
- FormMode↔API: List(+Detail RO) · API-01 GET …/road-routes/search · API-02 GET …/road-routes/{id} · optional list
- TZ=n/a · XCO=n/a · SHARE=tenant_keep
- T-* (TL): hub wire · list+detail Live · auth next= · mount alias · no invent PhNet*

## UNCLEAR
- GAP-PH-DOMAIN-MAP = resolved
- GAP-PH-ROUTE-ALIAS → Dev mount
- NOTE-HOAT-DONG · NOTE-SCOPE CLOSED

## Full paths (Read only if needed)
- sa: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/be/solution-discovery.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/ui/design.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-net-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-net-real-data.md
- DOMAIN-MAP: D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/STATUS.md
- next: team_lead · task/web-rmms-ph-net.md
