# Handoff compact — design

schemaVersion: 1
feature: web-rmms-ph-map
packKind: map
role: design
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T00:05:00.000Z
taskId: task_cf9da984
contentHash: sha256:53fa109a4eb246b47d118cf19335943e956e8da757ebb6b88d73ed6de4dcf85e
design_confirm: approve
autoApprove: ON
real_view_parity: v1
shared_grid_example: N/A

## Decisions
- changeScope: edit_page (bác new_page+Asset)
- formPattern: Mobile Map(+tra cứu RO) Full phone ≤430 · N/A ERP Kind B · no write/draw P1
- Grid AC / DES-GRID / LinErpListFilterBar: N/A · Report AC / DES-RPT: N/A
- Leave: true · LeaveConfirmModal dirty search · cấm native alert
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · product `/cuc/ban-do-so` · std `/web-rmms-ph-map`
- peerStdUrl: http://localhost:9301/web-rmms-gis · mfeStdUrl: http://localhost:9301/web-rmms-ph-map
- be: Linm.RMMS.WebService Gis · Mobile.Bff :5202 · cấm ERP.* / Web BFF / invent PhMap*
- demo: N/A · hash skip · cấm rescan (GAP-DES-DEMO-RESCAN-01)
- 1 nút hub `/cuc/thong-tin` map → `/cuc/ban-do-so` · giữ map+mapSub · bỏ wait · cấm `/ban-do`
- `/hoat-dong`: no-op · Auth next=/cuc/ban-do-so · public `/cuc`+hotline giữ
- labels: useFormOptions web-rmms-cuc-public / LOOKUP_STATIC
- devSlash: /agent-dev-oms-map · next: /agent-sa · roleOnly stop (GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.map | map/mapSub | Button/Nav | → `/cuc/ban-do-so` |
| navBack | back | Button/Nav | → hub · dirty→Leave |
| title | map | Text RO | LOOKUP |
| search | search | Text/Search | geojson query |
| map.host | tiles+overlays | Map | Live Gis |
| basemap/legend | chips | Chip | local isolate |
| emptyError | toast | Toast | cấm alert |
| pin.popup | Feature RO | Popup | no write |
| auth.gate | login | Navigate | next= path |
| leave | LeaveConfirm | Modal | dirty only |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-06 · PH-AUTH · PH-PUBLIC · PH-STD · Leave
- reviewUrl= file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/ui/prototype/index.html
- peerStdUrl= http://localhost:9301/web-rmms-gis
- real_view_parity= v1
- DES-GRID / LinErpListFilterBar: N/A phone Map

## API / tasks (ids only)
- GET mobile-bff/api/v1/gis/geojson/all · tuyen-duong · layers · tiles/…
- opt: incidents · basemap-config · asset/road-assets/{id}
- Auth session / dang-nhap next=
- real-data §A+§B PASS · T-*: (team_lead) · devSlash=/agent-dev-oms-map

## UNCLEAR
- GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-HOAT-DONG · NOTE-PEER

## Full paths (Read only if needed)
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/ui/prototype/index.html
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-map-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-map-real-data.md
- po: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/po/requirement.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/STATUS.md
