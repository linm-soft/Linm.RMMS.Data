# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-ph-asset-bridge
packKind: list
role: sa
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:cbc1eb01fc38699aa24e0c98add571309e41498b50ea10bf57a18fb8fc009dfa
writtenAt: 2026-11-14T05:43:00.000Z
taskId: task_8ebd2585
autoApprove: true
e2eQa: queued
solution_confirm: approve
sourceFormReady: no
changeScope: edit_page

## Decisions
- changeScope: edit_page · formPattern: Mobile hub placeholder · N/A ERP Modal/filterBar
- mfe: Linm.Web.RMMS.Mobile · be: Linm.RMMS.WebService Asset · BFF Mobile :5202 proxy
- DOMAIN-MAP slug `web-rmms-ph-asset-bridge` → asset · GAP-PH-DOMAIN-MAP ownership closed · Live deferred
- FormMode↔API: Placeholder hub · **no** Live GET/write P1 · **cấm** Nav `/cau` · **cấm** road-routes (≠ ph-net)
- cite only: GET integration/asset-types · GET asset/road-assets
- entity/migration: **none** · Step 4b skip @ SA
- TZ/XCO/SHARE: n/a / n/a / n/a (P1) · reopen khi Live
- write Out · cấm invent PhAssetBridge* · cấm ERP.* · cấm web-bff · cấm gán mã type
- Dev P1: giữ placeholder · alias hub-focus · cấm list mount

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.assetBridge | assetBridge | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |
| std.alias | PH-STD | — | hub-focus · no list |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC
- PH-LIST / twin deferred
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-bridge/ui/prototype/index.html
- peerStdUrl / mfeStdUrl: http://localhost:9301/web-rmms-ph-asset-bridge

## API / tasks (ids only)
- FormMode↔API: Placeholder · Live none P1
- entity/migration: none
- TZ/XCO/SHARE: n/a / n/a / n/a
- T-*: (TL)

## UNCLEAR
- GAP-PH-ASSET-TYPE-CODE / LIST-API → BE/SA re-pass trước Live
- GAP-PH-ROUTE-ALIAS → Dev hub-focus
- none blocking placeholder DoD

## Full paths (Read only if needed)
- solution: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-bridge/be/solution-discovery.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-bridge/ui/design.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-bridge-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-bridge-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-bridge/handoff/design-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-bridge/STATUS.md
