# Handoff compact — dev

schemaVersion: 1
feature: web-rmms-ph-asset-atgt
packKind: list
role: dev
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:5a21fa708e75d3235cf5b9791abb511d6a56a174fe4948e802489519cc9f1d56
writtenAt: 2026-11-14T14:20:00.000Z
taskId: task_c2ae3695
autoApprove: true
e2eQa: queued
dev_confirm: approve
sourceFormReady: no
changeScope: edit_page
route_confirm: alias→hub-focus

## Decisions
- changeScope: edit_page · formPattern: Mobile hub placeholder · Kind B/DES-GRID/filterBar: N/A
- mfe: Linm.Web.RMMS.Mobile · be: WebService Asset · **no** P1 HTTP · Step 4b SKIP
- route: alias `/web-rmms-ph-asset-atgt` → Navigate `/cuc/tai-san?focus=assetAtgt` · focus also `atgt` · **cấm** `/he-thong-atgt` P1
- 1 nút hub atgt/assetAtgt (+ twin) · **giữ** data-placeholder=1 · **cấm** Nav · siblings Out · ≠ Safety `/cuc/atgt` · ≠ ph-net
- Auth: ActivityScreen guest → `/dang-nhap?next=/cuc/tai-san…`
- yarn build PASS · BE untouched · E2E cấm @ Dev
- open: GAP-PH-ASSET-TYPE-CODE / LIST-API → Live

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.assetAtgt | assetAtgt | Placeholder | data-placeholder=1 · data-feature · cấm Nav |
| hub.assetAtgtSub | assetAtgtSub | Text RO | giữ sub tờ |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | next=/cuc/tai-san |
| std.alias | PH-STD | Navigate | → /cuc/tai-san?focus=assetAtgt |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC
- PH-LIST / twin deferred
- mfeStdUrl: http://localhost:9301/web-rmms-ph-asset-atgt
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-atgt/ui/prototype/index.html

## API / tasks (ids only)
- Live GET/Write: none · FormMode: Placeholder hub
- entity/migration/BFF invent: none
- cite only: GET integration/asset-types · GET asset/road-assets
- T-FE-01..03: **done** · T-BE-01: **skip**
- T-QA-01 / T-RV-01: pending (queued e2e)
- APIs bound: none · debt: GAP Live list

## UNCLEAR
- none blocking Dev P1
- GAP-PH-* reopen when Live list

## Full paths
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-atgt/implement/web-rmms-ph-asset-atgt.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-atgt/handoff/team_lead-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-atgt/STATUS.md
