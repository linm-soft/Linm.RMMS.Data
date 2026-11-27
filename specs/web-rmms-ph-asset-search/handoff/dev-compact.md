# Handoff compact — dev

schemaVersion: 1
feature: web-rmms-ph-asset-search
packKind: list
role: dev
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:946c753bc8102c884e08d590c066b7d4f4ad4755bfd8ab518a8d6077c823a6e2
writtenAt: 2026-11-14T08:10:00.000Z
taskId: task_abf46276
autoApprove: ON
devSlash: /agent-dev
mfeStdUrl: http://localhost:9301/web-rmms-ph-asset-search
mfeStdRoute: /web-rmms-ph-asset-search
productRoute: /cuc/tai-san/tra-cuu
peerStdUrl: http://localhost:9301/web-rmms-ph-asset-search

## Decisions
- changeScope: edit_page · Mobile List(+Detail RO) ≤430 · Kind B/DES-GRID N/A
- FE: AssetHub assetSearch wire · alias→product · twin list · auth next= · toast no native alert
- Live: GET road-assets (?search/page/pageSize) · GET {id} RO · map cite /gis?focus=
- BE: wire-only · reuse RoadAsset · Step4b **none** · DOMAIN-MAP Asset · **cấm** AssetSearch*/ERP.*
- Build: yarn build PASS · dotnet build sln PASS
- e2e/start:std: skipped (queued QA)
- next: /agent-qa* · roleOnly stop (GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.assetSearch | assetSearch | Button/Nav | → list · placeholder removed |
| hub.twin | assetSearch | Button/Nav | /hoat-dong/tai-san |
| list.search | search | Text/Search | API-01 ?search |
| list.row | Code/Type/Route | ListRow RO | API-01 |
| pager | page | Pager | page/pageSize |
| detail | DTO RO | Text RO | API-02 · hide-null |
| auth.gate | login | Navigate | next= product |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01..05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- mfeStdUrl= http://localhost:9301/web-rmms-ph-asset-search
- product= /cuc/tai-san/tra-cuu · /:id · twin=/hoat-dong/tai-san/tra-cuu

## API / tasks (ids only)
- GET mobile-bff/api/v1/asset/road-assets · GET …/{id}
- T-UI-HUB/MOUNT/LIST/EMPTY/DETAIL/AUTH/ALERT/UX/RESP/PROD · T-PERM · T-BE-RO/GUARD **done**
- T-QA-LIST/DETAIL/HUB/TYP/TAB pending QA

## Debt
- none P1 · E2E → QA · sibling type tiles Out

## UNCLEAR
- none · GAP-PH-ROUTE-ALIAS closed · DOMAIN-MAP/NOTE-STAT closed

## Full paths (Read only if needed)
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/implement/web-rmms-ph-asset-search.md
- task: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/task/web-rmms-ph-asset-search.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/STATUS.md
