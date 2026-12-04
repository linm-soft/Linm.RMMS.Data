# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-ph-asset-culvert
packKind: list
role: sa
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:90887af7f8d6bca1abfb72d134d6028d71bb0783580c98efc656e699796559f1
writtenAt: 2026-11-14T06:50:00.000Z
taskId: task_04ba1bfb
autoApprove: true
e2eQa: queued
solution_confirm: approve
sourceFormReady: no
changeScope: edit_page

## Decisions
- changeScope: edit_page · formPattern: Mobile hub placeholder · N/A ERP Modal/filterBar
- mfe: Linm.Web.RMMS.Mobile · be: Linm.RMMS.WebService Asset · BFF Mobile :5202 proxy
- DOMAIN-MAP slug `web-rmms-ph-asset-culvert` → asset · GAP-PH-DOMAIN-MAP ownership closed · Live deferred
- FormMode↔API: Placeholder hub · **no** Live GET/write P1 · **cấm** Nav `/cong` · **cấm** road-routes (≠ ph-net)
- cite only: GET integration/asset-types · GET asset/road-assets
- entity/migration: **none** · Step 4b skip @ SA
- TZ/XCO/SHARE: n/a / n/a / n/a (P1) · reopen khi Live
- write Out · cấm invent PhAssetCulvert* · cấm ERP.* · cấm web-bff · cấm gán mã type
- Dev P1: giữ placeholder · alias hub-focus · cấm list mount

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.assetCulvert | assetCulvert | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |
| std.alias | PH-STD | — | hub-focus · no list |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC
- PH-LIST / twin deferred
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-culvert/ui/prototype/index.html
- peerStdUrl / mfeStdUrl: http://localhost:9301/web-rmms-ph-asset-culvert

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
- solution: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-culvert/be/solution-discovery.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-culvert/ui/design.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-culvert-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-culvert-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-culvert/handoff/design-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-culvert/STATUS.md
