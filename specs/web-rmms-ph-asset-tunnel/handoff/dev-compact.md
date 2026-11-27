# Handoff compact — dev

schemaVersion: 1
feature: web-rmms-ph-asset-tunnel
packKind: list
role: dev
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:fd468497e5a6e25afa78b3fb9dff4bb12055d07e5a482130b016da49c52f8450
writtenAt: 2026-11-14T13:25:00.000Z
taskId: task_25535c97
autoApprove: true
e2eQa: queued
dev_confirm: approve
sourceFormReady: no
changeScope: edit_page
route_confirm: alias→hub-focus

## Decisions
- changeScope: edit_page · formPattern: Mobile hub placeholder · Kind B/DES-GRID/filterBar: N/A
- mfe: Linm.Web.RMMS.Mobile · be: WebService Asset · **no** P1 HTTP · Step 4b SKIP
- route: alias `/web-rmms-ph-asset-tunnel` → Navigate `/cuc/tai-san?focus=assetTunnel` · focus also `tunnel` · **cấm** `/ham` P1
- 1 nút hub tunnel/assetTunnel (+ twin) · **giữ** data-placeholder=1 · **cấm** Nav · siblings Out · ≠ ph-net
- Auth: ActivityScreen guest → `/dang-nhap?next=/cuc/tai-san…`
- yarn build PASS · BE untouched · E2E cấm @ Dev
- open: GAP-PH-ASSET-TYPE-CODE / LIST-API → Live

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.assetTunnel | assetTunnel | Placeholder | data-placeholder=1 · data-feature · cấm Nav |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | next=/cuc/tai-san |
| std.alias | PH-STD | Navigate | → /cuc/tai-san?focus=assetTunnel |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC
- PH-LIST / twin deferred
- mfeStdUrl: http://localhost:9301/web-rmms-ph-asset-tunnel
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-tunnel/ui/prototype/index.html

## API / tasks (ids only)
- Live GET/Write: none · FormMode: Placeholder hub
- entity/migration/BFF invent: none
- cite only: GET integration/asset-types · GET asset/road-assets
- T-UI-HUB/MOUNT/PLACE/AUTH/ALERT/UX/RESP/PROD · T-PERM-01 · T-BE-NONE-01: **done**
- T-QA-HUB/TYP/TAB: pending (queued e2e)
- APIs bound: none · debt: GAP Live list

## UNCLEAR
- none blocking Dev P1
- GAP-PH-* reopen when Live list

## Full paths
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-tunnel/implement/web-rmms-ph-asset-tunnel.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-tunnel/handoff/team_lead-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-tunnel/STATUS.md
