# Handoff compact — design

schemaVersion: 1
feature: web-rmms-layout
packKind: list
role: design
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T03:40:00.000Z
contentHash: sha256:c25ff2f81308a9e0f894d39c6de418c2cbad017d70c74e226bff271445f69009
taskId: task_d043fd48
autoApprove: ON
design_confirm: approve

## Decisions
- changeScope: edit_page · cấm new_page · cấm invent product route
- formPattern: Full page phone hub/nav · N/A Modal/Slideout Kind B
- DES-GRID / LinErpListFilterBar / DES-RPT: N/A
- real_view_parity: v1
- activity_hub=six · phone ≤430 · header media/* · cấm JPEG tờ nền
- Menu tờ: works→/cuc/tai-san · map→/ban-do · mail→/phan-anh
- Inner child: placeholder only · cấm deep list/map/reflect
- Hub: REMOVE asset row (/hoat-dong) · asset chỉ /…/tai-san
- mfeStdUrl alias · product = /cuc* · /hoat-dong*
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/ui/prototype/index.html
- peerStdUrl: http://localhost:9301/web-rmms-layout · /ban-do · /phan-anh
- be: RMMS.WebService + Mobile.Bff · cấm ERP.* · cấm invent Layout CRUD
- demo N/A · hash skip · cấm re-scan GAP-DES-DEMO-RESCAN-01
- Leave: N/A dirty · errors useAlert/Modal · cấm native

## Inventory (slim)
| id | controlHint | note |
|----|-------------|------|
| door.* | Button/Nav | /cuc |
| hub.6 | Button/Nav | no asset row |
| infoWorks/Map | Button/Nav | menu tờ |
| hotMail | Button/Nav | → /phan-anh |
| assetTiles/Search | Tile/Placeholder | cấm deep list |
| plan/patrol/nt/storm/atgt/rpt | Placeholder | đúng nhãn/sub |
| auth.gate | Button | next=/cuc/dbvn |
| headerPhoto/iconKey | Image/Icon | media files |

## Screens / zones (ids only)
- LAY-00 · LAY-M1 · LAY-M2 · LAY-HUB · LAY-ASSET · LAY-MAP · LAY-M4 · LAY-MAIL · LAY-PLAN · LAY-PAT · LAY-NT · LAY-STORM · LAY-ATGT · LAY-RPT · BANNER · auth.gate
- reviewUrl= file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/ui/prototype/index.html
- peerStdUrl= http://localhost:9301/web-rmms-layout · /ban-do · /phan-anh
- DES-GRID / LinErpListFilterBar: N/A phone
- real_view_parity=v1 · formPattern=Full page hub

## API / tasks (ids only)
- Auth login/session · optional GET auth/profile
- Cite peers Gis/Incident/Asset · no Layout CRUD
- T-*: hub=6 · menu wire · inner placeholder · media header

## UNCLEAR
- GAP-LAY-HUB-7 · GAP-LAY-MENU-WIRE · GAP-LAY-INNER-DEEP → Dev
- UNCLEAR-DOMAIN-MAP-LAYOUT → SA
- UNCLEAR-CATALOG-PATH · keep tờ+CTX

## Full paths
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/ui/prototype/index.html
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-layout-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-layout-real-data.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/STATUS.md
- next: sa · be/solution-discovery.md
