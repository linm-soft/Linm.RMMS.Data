# Handoff compact — team_lead

schemaVersion: 1
feature: web-rmms-ph-map
packKind: map
role: team_lead
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T05:30:00.000Z
taskId: task_d804b4cc
contentHash: sha256:53fa109a4eb246b47d118cf19335943e956e8da757ebb6b88d73ed6de4dcf85e
route_confirm: A
autoApprove: ON
devSlash: /agent-dev-oms-map

## Decisions
- changeScope: edit_page · formPattern: Mobile Map(+tra cứu RO) Full ≤430 · N/A ERP Kind B · no write/draw P1
- formType pack: map §2b · **cấm** T-UI-LIST/FILTER/RPT · DES-GRID/filterBar N/A
- Leave: true · T-UI-LEAVE-01 + T-UI-MAP-FORM-01 (RO popup · dirty search Modal) · cấm native alert
- mfe: Linm.Web.RMMS.Mobile · product `/cuc/ban-do-so` · std `/web-rmms-ph-map` · peer `/web-rmms-gis`
- be: Gis + Mobile.Bff :5202 · wire Live GET only · cấm ERP.* / invent PhMap* / migration
- Hub: 1 nút map → `/cuc/ban-do-so` · giữ map+mapSub · bỏ wait · cấm `/ban-do` · `/hoat-dong` no-op
- route_confirm A (autoApprove) · Auth next=/cuc/ban-do-so
- Gates: TZ=n/a · XCO=get_only · SHARE=tenant_keep
- next: /agent-dev-oms-map · roleOnly stop (GAP-PKT-ROLE-01) · e2e queued QA only

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.map | map/mapSub | Button/Nav | → `/cuc/ban-do-so` |
| search | search | Text/Search | geojson ?search= · dirty→Leave |
| map.host | tiles+overlays | Map | Live Gis · OMS R1–R11 |
| basemap/legend | chips | Chip | local · cfg opt |
| pin.popup | Feature RO | Popup | no write P1 |
| focus | ?focus= | MapMarker | road-assets/{id} |
| auth.gate | login | Navigate | next= path |
| leave | LeaveConfirm | Modal | dirty search only |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-06 · PH-AUTH · PH-PUBLIC · PH-STD · Leave
- reviewUrl= file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/ui/prototype/index.html
- mfeStdUrl= http://localhost:9301/web-rmms-ph-map
- peerStdUrl= http://localhost:9301/web-rmms-gis
- DES-GRID / LinErpListFilterBar: N/A

## API / tasks (ids only)
- FormMode↔API: API-01…07 Live GET · no write P1
- T-UI-MAP-01 · T-UI-MAP-FORM-01 · T-UI-LEAVE-01 · T-UI-UX-01 · T-UI-RESP-01 · T-BE-GIS-01 · T-PERM-01 · T-QA-MAP-01
- deps: T-BE-GIS-01 → T-UI-MAP-01 → Leave/FORM/RESP · T-QA-MAP-01 after Dev
- devSlash=/agent-dev-oms-map · T-QA → /agent-qa*

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/task/web-rmms-ph-map.md
- sa compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/handoff/sa-compact.md
- design compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/handoff/design-compact.md
- solution: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/be/solution-discovery.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/STATUS.md
