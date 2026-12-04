# Handoff compact — data_analy

schemaVersion: 1
feature: giam-sat-ban-do-camera
packKind: map
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T00:15:00.000Z
taskId: task_f525b5d4

## Decisions
- changeScope: new_page (map + live RO · **cấm** typed CRUD · **cấm** wall/KPI)
- formPattern: N/A (map view + sheet + live slide)
- mfe / be: BY-URL `/giam-sat/ban-do-camera` → SuperviseCameraMapPage · BE `Linm.RMMS.WebService` Camera+Gis · BFF mobile-bff proxy
- peer: ≠ gis-camera-map wall · ≠ giam-sat-ban-do patrol · reuse cameras+clip only
- open questions: native HLS parity · geojson coord-join (PO/Design)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| mapHost | Bản đồ | Map | clip MVT live |
| overlayPins | (camera) | MapPin | CAM online/offline |
| baseStd/Sat | Basemap | Chip | clip · cấm OSM.org |
| locateMe | Vị trí của tôi | Chip | hide when slide |
| searchHint | Tìm camera, tuyến, lý trình | SearchField | sheet debounce |
| camRow · btnMore | List / Xem thêm | ListRow/Button | pageSize 200 |
| livePane · hit* | Live + detail | VideoPlayer/Text | HLS lease |
| guestMsg · btnLogin | Gate | EmptyState/Button | unauth |

## Screens / zones (ids only)
- GSCAM-00..09 · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A

## API / tasks (ids only)
- GET cameras · gis/tiles · optional gis/geojson/cameras
- POST cameras/{id}/live/start|heartbeat|stop
- OUT: invent giam-sat-ban-do-camera · CRUD · wall · patrol overlay · hardcode primary pins
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: yes (view/locate/select) · §E: overlay refresh + live lease · CRUD = sibling OUT

## UNCLEAR
- none on live cameras + gis/tiles
- LIVE-01 · COORD-01

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-ban-do-camera-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-ban-do-camera-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-ban-do-camera-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-ban-do-camera-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/giam-sat-ban-do-camera.md
