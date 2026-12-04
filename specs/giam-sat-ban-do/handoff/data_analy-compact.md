# Handoff compact — data_analy

schemaVersion: 1
feature: giam-sat-ban-do
packKind: map
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T22:10:00.000Z
taskId: task_6fbe9f21

## Decisions
- changeScope: new_page (map-only RO · **cấm** typed CRUD · **cấm** POST check-in)
- formPattern: N/A (map view + sheet)
- mfe / be: BY-URL `/giam-sat/ban-do` → SuperviseMapPage · BE `Linm.RMMS.WebService` Patrol+Gis · BFF mobile-bff proxy
- peer: ≠ ban-do-tuan field ca · reuse clip/tiles only · no fork
- open questions: OSRM native parity · photo media bind (PO/Design)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| mapHost | Bản đồ | Map | clip MVT live |
| overlayTracks/Pins | Hành trình / Điểm tuần | Polyline/MapPin | check-ins · OSRM |
| baseStd/Sat | Basemap | Chip | clip · cấm OSM.org |
| locateMe | Vị trí của tôi | Chip | me-dot |
| searchHint | Tìm người, tuyến, điểm | SearchField | sheet |
| dateFrom/To · btnToday | Khoảng ngày | DateField | max 62d |
| sheetList/Detail | Danh sách / Chi tiết | SegmentTab | user/ca · pin hit |
| caRow | (ca) | ListRow | select/fit |
| hit* · hitPhotos | Chi tiết điểm | Text/PhotoGallery | RO |

## Screens / zones (ids only)
- GSBD-00..11 · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A

## API / tasks (ids only)
- GET patrol/check-ins · gis/tiles
- OUT: invent giam-sat-ban-do · POST check-in · asset geojson · gộp ban-do-tuan
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: yes (view/locate/select) · §E: overlay refresh only · POST = sibling OUT

## UNCLEAR
- none on live patrol/check-ins + gis/tiles
- OSRM-01 · PHOTO-01

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-ban-do-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-ban-do-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-ban-do-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-ban-do-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/giam-sat-ban-do.md
