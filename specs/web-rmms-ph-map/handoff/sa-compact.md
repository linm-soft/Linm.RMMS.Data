# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-ph-map
packKind: map
role: sa
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T05:20:00.000Z
taskId: task_3f36dd3f
contentHash: sha256:53fa109a4eb246b47d118cf19335943e956e8da757ebb6b88d73ed6de4dcf85e
solution_confirm: approve
autoApprove: ON

## Decisions
- changeScope: edit_page · formPattern: Mobile Map(+tra cứu RO) Full ≤430 · N/A ERP Modal · no write/draw P1
- domain: Gis (`gis`) · cite Asset focus · DOMAIN-MAP row `web-rmms-ph-map` applied
- mfe: Linm.Web.RMMS.Mobile · product `/cuc/ban-do-so` · std `/web-rmms-ph-map`
- BFF: Mobile.Bff :5202 · mobile-bff/api/v1 · **cấm** web-bff · **cấm** ERP.* · **cấm** invent PhMap*
- Live GET gis/geojson/all|tuyen-duong|incidents · gis/layers · gis/tiles · basemap-config opt · asset/road-assets/{id} opt
- Hub: 1 nút map → `/cuc/ban-do-so` · giữ map+mapSub · bỏ wait · **cấm** `/ban-do` · `/hoat-dong` no-op
- API mới / entity / migration / Step 4b: **none** at SA
- Gates: TZ=n/a · XCO=get_only (API-07) · SHARE=tenant_keep
- Leave: LeaveConfirmModal dirty search · toast no alert
- DES-GRID / filterBar: N/A · labels LOOKUP_STATIC web-rmms-cuc-public
- next: /agent-team-lead · devSlash=/agent-dev-oms-map · roleOnly stop (GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.map | map/mapSub | Button/Nav | → `/cuc/ban-do-so` |
| search | search | Text/Search | geojson ?search= |
| map.host | tiles+overlays | Map | Live Gis |
| basemap/legend | chips | Chip | local · cfg opt |
| pin.popup | Feature RO | Popup | no write |
| focus | ?focus= | MapMarker | road-assets/{id} |
| auth.gate | login | Navigate | next= path |
| leave | LeaveConfirm | Modal | dirty only |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-06 · PH-AUTH · PH-PUBLIC · PH-STD · Leave
- reviewUrl= file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/ui/prototype/index.html
- peerStdUrl= http://localhost:9301/web-rmms-gis
- mfeStdUrl= http://localhost:9301/web-rmms-ph-map
- DES-GRID / LinErpListFilterBar: N/A

## API / tasks (ids only)
- FormMode↔API: API-01…07 Live GET · no write P1
- GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS: resolved SA
- T-*: (team_lead) · devSlash=/agent-dev-oms-map
- TZ=n/a · XCO=get_only · SHARE=tenant_keep

## UNCLEAR
- none open (GAP-PH-* resolved · NOTE-HOAT-DONG/PEER/SCOPE closed)

## Full paths (Read only if needed)
- solution: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/be/solution-discovery.md
- design compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/handoff/design-compact.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-map-real-data.md
- DOMAIN-MAP: D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/STATUS.md
