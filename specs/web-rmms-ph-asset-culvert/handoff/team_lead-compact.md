# Handoff compact — team_lead

schemaVersion: 1
feature: web-rmms-ph-asset-culvert
packKind: list
role: team_lead
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:90887af7f8d6bca1abfb72d134d6028d71bb0783580c98efc656e699796559f1
writtenAt: 2026-11-14T06:55:00.000Z
taskId: task_3fa3cfbb
autoApprove: true
e2eQa: queued
team_lead_confirm: approve
route_confirm: hub-focus stub
sourceFormReady: no
changeScope: edit_page

## Decisions
- changeScope: edit_page · formPattern: Mobile hub placeholder · Kind B/DES-GRID/filterBar: N/A
- mfe: Linm.Web.RMMS.Mobile · be: WebService + Mobile.Bff :5202 · **no** P1 HTTP
- route: alias `/web-rmms-ph-asset-culvert` = hub-focus · **cấm** mount list `/cong` P1
- Live: **none** · cite only asset-types / road-assets · write Out · cấm invent PhAssetCulvert* · cấm ERP.* · ≠ road-routes
- 1 nút culvert/assetCulvert · **giữ** data-placeholder=1 · **cấm** Nav list · siblings Out
- entity/migration: none · Step 4b skip · TZ/XCO/SHARE: none/none/n/a
- open: GAP-PH-ROUTE-ALIAS→Dev hub-focus · ASSET-TYPE-CODE/LIST-API→BE when Live · DOMAIN-MAP ownership closed

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.assetCulvert | assetCulvert | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | next=/cuc/tai-san |
| std.alias | PH-STD | — | hub-focus · no list |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC
- PH-LIST / PH-LIST-TWIN deferred
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-culvert/ui/prototype/index.html
- mfeStdUrl: http://localhost:9301/web-rmms-ph-asset-culvert

## API / tasks (ids only)
- FormMode↔API: Placeholder hub · no Live
- Kind B T-UI-FILTER/FORM/ACT/CFG/LEAVE-dirty · T-UI-LIST/EMPTY/DETAIL · T-BE-CRUD/UISCHEMA/INIT/RO · T-QA-CRUD/FORM/FILTER/LIST*: N/A
- ACTIVE T-*: T-UI-HUB-01 · T-UI-MOUNT-01 · T-UI-PLACE-01 · T-UI-AUTH-01 · T-UI-ALERT-01 · T-UI-UX-01 · T-UI-RESP-01 · T-UI-PROD-01 · T-PERM-01 · T-BE-NONE-01 · T-QA-HUB-01 · T-QA-TYP-01 · T-QA-TAB-01
- devSlash: /agent-dev (+ /dev-web-responsive · /dev-ui-review on RESP)
- deps: HUB→PLACE/UX→RESP · AUTH→PERM · QA after Dev PASS

## UNCLEAR
- GAP-PH-ROUTE-ALIAS → Dev hub-focus (no list)
- GAP-PH-ASSET-TYPE-CODE / LIST-API → BE/SA re-pass trước Live
- GAP-PH-DOMAIN-MAP → ownership closed · reopen when Live
- none blocking TL

## Full paths (Read only if needed)
- task: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-culvert/task/web-rmms-ph-asset-culvert.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-culvert/ui/design.md
- sa: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-culvert/be/solution-discovery.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-culvert/handoff/sa-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-culvert/STATUS.md
