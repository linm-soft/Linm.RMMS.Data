# Handoff compact — design

schemaVersion: 1
feature: web-rmms-ph-asset-search
packKind: list
role: design
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:946c753bc8102c884e08d590c066b7d4f4ad4755bfd8ab518a8d6077c823a6e2
writtenAt: 2026-11-14T08:05:00.000Z
taskId: task_d9bf6855
autoApprove: true
e2eQa: queued
design_confirm: approve
sourceFormReady: yes

## Decisions
- changeScope: edit_page (reject new_page+Asset)
- formPattern: Mobile List(+Detail RO) · N/A ERP Modal/Slideout · N/A Kind B
- real_view_parity: v1
- 1 nút: hub `/cuc/tai-san` (+ twin) LOOKUP `assetSearch` · **bỏ** placeholder · Nav → `/cuc/tai-san/tra-cuu`
- product list `/cuc/tai-san/tra-cuu` · detail `/cuc/tai-san/tra-cuu/:id` · alias `/web-rmms-ph-asset-search` → product (GAP-PH-ROUTE-ALIAS RESOLVED)
- Live: GET mobile-bff/api/v1/asset/road-assets?search&page&pageSize (+ detail RO) · cấm invent AssetSearch* · write Out · chart/stat Out (NOTE-STAT)
- Labels: useFormOptions web-rmms-activity / LOOKUP assetSearch · cấm hardcode VN
- DES-GRID / LinErpListFilterBar / filter-bar-layout-hard / DES-RPT: N/A
- Leave: N/A dirty · cấm alert · GPS display-only · map cite /gis?focus= only
- open→SA: GAP-PH-DOMAIN-MAP

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.assetSearch | assetSearch | Button/Nav | drop placeholder · → /cuc/tai-san/tra-cuu |
| hub.twin | assetSearch | Button/Nav | twin list nếu hàng có |
| list.search | search | Text/Search | Live GET |
| list.row | Code/Type/Route | ListRow | RO + pager |
| detail | DTO RO | Text RO | GET {id} · hide-null |
| auth.gate | login | Navigate | next=/cuc/tai-san/tra-cuu |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/ui/prototype/index.html
- peerStdUrl: http://localhost:9301/web-rmms-ph-asset-search
- mfeStdUrl: http://localhost:9301/web-rmms-ph-asset-search
- product: /cuc/tai-san/tra-cuu · /:id

## API / tasks (ids only)
- GET …/asset/road-assets?search&page&pageSize
- GET …/asset/road-assets/{id} RO
- Auth dang-nhap next= · public /cuc+hotline keep
- design_confirm approve · Grid Kind B N/A · DES A–D PASS

## UNCLEAR
- GAP-PH-DOMAIN-MAP → SA (Asset road-assets · cấm invent)
- GAP-PH-ROUTE-ALIAS → RESOLVED (alias → product)

## Full paths
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/ui/prototype/index.html
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-search-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-search-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/handoff/po-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/STATUS.md
