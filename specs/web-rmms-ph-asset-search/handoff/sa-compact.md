# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-ph-asset-search
packKind: list
role: sa
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T08:15:00.000Z
contentHash: sha256:946c753bc8102c884e08d590c066b7d4f4ad4755bfd8ab518a8d6077c823a6e2
taskId: task_b1ebf59b
autoApprove: ON
solution_confirm: approve
changeScope: edit_page
nextRole: team_lead

## Decisions
- changeScope: edit_page · formPattern: Mobile List(+Detail RO) ≤430 · Kind B N/A
- domain: Asset/asset · resource road-assets · DOMAIN-MAP row applied · GAP-PH-DOMAIN-MAP resolved
- FormMode↔API: hub=nav only · list=GET search/list RO · detail=GET {id} RO · auth=session next= · no Create/Edit write
- API mới: none · entity/migration: none/skip · parent JSON: n/a
- BFF: Mobile.Bff :5202 mobile-bff/api/v1 · cấm Web BFF · cấm ERP.* · cấm invent AssetSearch*
- TZ=n/a · XCO=n/a · SHARE=tenant_keep (autoApprove gates)
- Hub: 1 nút assetSearch bỏ placeholder → /cuc/tai-san/tra-cuu · twin nếu hàng có · cấm nút anh em
- NOTE-STAT: chart/stat Out P1 · DES-GRID / filterBar / report: N/A
- GAP-PH-ROUTE-ALIAS: Design chốt alias→product · Dev mount
- next: team_lead · e2e queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.assetSearch | assetSearch | Button/Nav | → /cuc/tai-san/tra-cuu · drop placeholder |
| hub.twin | assetSearch | Button/Nav | twin list nếu hàng có |
| list.search | search | Text/Search | GET search Live |
| list.row | Code/Type/Route | ListRow | RO |
| list.pager | page/pageSize | Pager | query |
| empty/error | Empty+retry | Empty+Button | toast · cấm alert |
| detail.* | DTO RO | Text RO | GET {id} · hide-null |
| auth.gate | login | Navigate | next=/cuc/tai-san/tra-cuu |
| public.keep | — | — | /cuc + hotline |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl=file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/ui/prototype/index.html
- peerStdUrl=http://localhost:9301/web-rmms-ph-asset-search
- productRoute=/cuc/tai-san/tra-cuu · /:id
- DES-GRID / filterBar Kind B: N/A

## API / tasks (ids only)
- FormMode↔API: List(+Detail RO) · API-01 GET …/asset/road-assets?search&page&pageSize · API-02 GET …/{id}
- TZ=n/a · XCO=n/a · SHARE=tenant_keep
- T-* (TL): hub wire · list+detail Live · auth next= · mount alias · no invent AssetSearch* · no write/chart

## UNCLEAR
- GAP-PH-DOMAIN-MAP = resolved
- GAP-PH-ROUTE-ALIAS → Dev mount
- NOTE-STAT CLOSED (list+search only)

## Full paths (Read only if needed)
- sa: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/be/solution-discovery.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/ui/design.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-search-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-search-real-data.md
- DOMAIN-MAP: D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/STATUS.md
- next: team_lead · task/web-rmms-ph-asset-search.md
