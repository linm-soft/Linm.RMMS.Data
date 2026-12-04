# Handoff compact — dev

schemaVersion: 1
feature: web-rmms-ph-map
packKind: map
role: dev
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T05:45:00.000Z
taskId: task_fd01ed28
contentHash: sha256:53fa109a4eb246b47d118cf19335943e956e8da757ebb6b88d73ed6de4dcf85e
autoApprove: ON
devSlash: /agent-dev-oms-map
mfeStdUrl: http://localhost:9301/web-rmms-ph-map
mfeStdRoute: /web-rmms-ph-map
productRoute: /cuc/ban-do-so
peerStdUrl: http://localhost:9301/web-rmms-gis

## Decisions
- changeScope: edit_page · Mobile Map RO Full ≤430 · no write/draw P1
- FE: PhMapPage embeds GisMapPage (phonePublic) · hub map → `/cuc/ban-do-so` · std Navigate
- Leave: dirty search → LeaveConfirmModal · cấm native alert
- Auth: mapLogin next=/cuc/ban-do-so · isPublicCucPath ban-do-so
- BE: wire-only Live Gis GET · **none** invent/migration/Step4b code · DOMAIN-MAP Gis
- Build: yarn build PASS · dotnet build sln PASS
- e2e/start:std: skipped (queued QA)
- next: /agent-qa* · roleOnly stop (GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.map | map/mapSub | Button/Nav | → `/cuc/ban-do-so` |
| navBack | back | Button/Nav | Leave if dirty |
| search | search | Text/Search | geojson ?search= |
| map.host | tiles+overlays | Map | Live Gis clip |
| basemap | chips | Chip | local Tiêu chuẩn/Vệ tinh |
| pin.popup | Feature RO | Popup | no detail CTA P1 |
| auth.gate | login | Navigate | next= path |
| leave | LeaveConfirm | Modal | dirty search |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-06 · PH-AUTH · Leave
- mfeStdUrl= http://localhost:9301/web-rmms-ph-map
- peerStdUrl= http://localhost:9301/web-rmms-gis

## API / tasks (ids only)
- GET mobile-bff/api/v1/gis/geojson/{type} · tuyen-duong · incidents · layers · tiles
- opt: focus asset/road-assets/{id} · basemap-config unused chip (clip local)
- T-UI-MAP-01 · FORM · LEAVE · UX · RESP · T-BE-GIS-01 · T-PERM-01 **done**
- T-QA-MAP-01 pending QA

## Debt
- none P1 · E2E → QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/implement/web-rmms-ph-map.md
- task: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/task/web-rmms-ph-map.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/STATUS.md
