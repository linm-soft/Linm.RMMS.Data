# Handoff compact — team_lead

schemaVersion: 1
feature: web-rmms-ph-asset-search
packKind: list
role: team_lead
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:946c753bc8102c884e08d590c066b7d4f4ad4755bfd8ab518a8d6077c823a6e2
writtenAt: 2026-11-14T08:30:00.000Z
taskId: task_ebc66487
autoApprove: true
e2eQa: queued
team_lead_confirm: approve
route_confirm: alias→product
sourceFormReady: yes
changeScope: edit_page
nextRole: dev

## Decisions
- changeScope: edit_page · formPattern: Mobile List(+Detail RO) ≤430 · Kind B/DES-GRID/filterBar: N/A
- mfe: Linm.Web.RMMS.Mobile · be: WebService Asset + Mobile.Bff :5202 · cấm ERP.* · cấm Web BFF
- route: alias `/web-rmms-ph-asset-search` → product `/cuc/tai-san/tra-cuu` · detail `/:id`
- Live: GET …/asset/road-assets?search&page&pageSize · GET …/{id} RO · write Out · chart Out · cấm invent AssetSearch*
- 1 nút hub assetSearch (+ twin) · **bỏ** placeholder · Nav → list · siblings Out
- entity/migration: none · Step 4b skip · TZ/XCO n/a · SHARE=tenant_keep
- open→Dev: GAP-PH-ROUTE-ALIAS mount · DOMAIN-MAP/NOTE-STAT closed

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.assetSearch | assetSearch | Button/Nav | drop placeholder · → /cuc/tai-san/tra-cuu |
| hub.twin | assetSearch | Button/Nav | twin nếu hàng có |
| list.search | search | Text/Search | GET Live |
| list.row | Code/Type/Route | ListRow | RO + pager |
| empty/error | Empty+retry | Empty+Button | toast · cấm alert |
| detail.* | DTO RO | Text RO | GET {id} · hide-null |
| auth.gate | login | Navigate | next=/cuc/tai-san/tra-cuu |
| public.keep | — | — | /cuc + hotline |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/ui/prototype/index.html
- mfeStdUrl: http://localhost:9301/web-rmms-ph-asset-search
- product: /cuc/tai-san/tra-cuu · /:id

## API / tasks (ids only)
- FormMode↔API: List(+Detail RO) · API-01 GET road-assets search · API-02 GET {id}
- Kind B T-UI-FILTER/FORM/ACT/CFG/LEAVE-dirty · T-BE-CRUD/UISCHEMA/INIT · T-QA-CRUD/FORM/FILTER*: N/A
- ACTIVE T-*: T-UI-HUB-01 · T-UI-MOUNT-01 · T-UI-LIST-01 · T-UI-EMPTY-01 · T-UI-DETAIL-01 · T-UI-AUTH-01 · T-UI-ALERT-01 · T-UI-UX-01 · T-UI-RESP-01 · T-UI-PROD-01 · T-PERM-01 · T-BE-RO-01 · T-BE-GUARD-01 · T-QA-LIST-01 · T-QA-DETAIL-01 · T-QA-HUB-01 · T-QA-TYP-01 · T-QA-TAB-01
- devSlash: /agent-dev (+ /dev-web-responsive · /dev-ui-review on RESP)
- deps: MOUNT→LIST→EMPTY/DETAIL · LIST→UX→RESP · AUTH→PERM · BE-RO→GUARD · QA after Dev PASS

## UNCLEAR
- GAP-PH-ROUTE-ALIAS → Dev mount (Design chốt)
- GAP-PH-DOMAIN-MAP / NOTE-STAT = resolved
- none blocking TL DoD

## Full paths (Read only if needed)
- task: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/task/web-rmms-ph-asset-search.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/ui/design.md
- sa: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/be/solution-discovery.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/handoff/sa-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/STATUS.md
- next: /agent-dev · implement/web-rmms-ph-asset-search.md
