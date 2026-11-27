# Handoff compact — team_lead

schemaVersion: 1
feature: web-rmms-ph-asset-road
packKind: list
role: team_lead
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:ac3dd792d18d58db01f96750c8ebf6820a4867f36d3affadd0d9557f518d2093
writtenAt: 2026-11-14T05:25:00.000Z
taskId: task_b380b196
autoApprove: true
e2eQa: queued
team_lead_confirm: approve
route_confirm: alias→hub-focus
sourceFormReady: no
changeScope: edit_page

## Decisions
- changeScope: edit_page · formPattern: Mobile hub placeholder · Kind B/DES-GRID/filterBar: N/A
- mfe: Linm.Web.RMMS.Mobile · be: WebService Asset + Mobile.Bff :5202
- route: alias `/web-rmms-ph-asset-road` → hub-focus `/cuc/tai-san` · **cấm** `/tuyen` P1
- Live: **none P1** · cite only asset-types + road-assets · write Out · cấm invent PhAssetRoad* · cấm ERP.* · cấm gán mã
- 1 nút hub road/assetRoad (+ twin) · **giữ** data-placeholder=1 · cấm Nav · siblings Out · ≠ ph-net road-routes
- entity/migration: none · Step 4b skip · TZ/XCO/SHARE n/a
- open: GAP-PH-ASSET-TYPE-CODE · GAP-PH-LIST-API → Live · GAP-PH-ROUTE-ALIAS → Dev stub

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.assetRoad | assetRoad | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | deferred P1 |
| auth.gate | login | Navigate | next=/cuc/tai-san |
| std.alias | PH-STD | — | hub-focus · no list |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC
- PH-LIST / twin deferred
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-road/ui/prototype/index.html
- mfeStdUrl: http://localhost:9301/web-rmms-ph-asset-road

## API / tasks (ids only)
- FormMode↔API: Placeholder · Live none P1
- Kind B T-UI-FILTER/FORM/ACT/CFG/LEAVE-dirty · T-BE-CRUD/UISCHEMA/INIT · T-QA-CRUD/FORM/FILTER*: N/A
- T-UI-LIST/EMPTY/DETAIL · T-BE-RO Live · T-QA-LIST: deferred
- ACTIVE T-*: T-UI-HUB-01 · T-UI-MOUNT-01 · T-UI-AUTH-01 · T-UI-ALERT-01 · T-UI-UX-01 · T-UI-RESP-01 · T-UI-PROD-01 · T-PERM-01 · T-BE-GUARD-01 · T-QA-HUB-01 · T-QA-TYP-01 · T-QA-TAB-01
- devSlash: /agent-dev (+ /dev-web-responsive · /dev-ui-review on RESP)
- deps: HUB→UX→RESP · AUTH→PERM · QA after Dev PASS

## UNCLEAR
- GAP-PH-ASSET-TYPE-CODE / LIST-API → BE re-pass trước Live
- GAP-PH-ROUTE-ALIAS → Dev hub-focus
- none blocking TL placeholder DoD

## Full paths (Read only if needed)
- task: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-road/task/web-rmms-ph-asset-road.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-road/ui/design.md
- sa: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-road/be/solution-discovery.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-road/handoff/sa-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-road/STATUS.md
