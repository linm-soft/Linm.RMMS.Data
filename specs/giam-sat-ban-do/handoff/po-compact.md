# Handoff compact — po

schemaVersion: 1
feature: giam-sat-ban-do
packKind: map
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T05:07:00.000Z
taskId: task_01653f35

## Decisions
- changeScope: new_page (map-only RO · **cấm** typed CRUD · **cấm** POST check-in)
- formPattern: N/A (map + sheet)
- BY-URL: `/giam-sat/ban-do` → SuperviseMapPage · BE Patrol+Gis · BFF mobile-bff
- peer: ≠ ban-do-tuan UX · reuse clip/tiles only
- OSRM-01: P1 bake khi có · fail → straight/skip · map mở
- PHOTO-01: gallery RO từ photo ids · empty OK · **cấm** upload/camera CTA
- RANGE-01: max 62d · EMPTY: float+toast · map mở · **cấm** fake pins
- autoApprove: ON → Design next

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| mapHost | Bản đồ | Map | clip MVT live R1 |
| overlayTracks/Pins | Hành trình / Điểm | Polyline/MapPin | OSRM-01 |
| baseStd/Sat | Basemap | Chip | cấm OSM.org |
| locateMe | Vị trí của tôi | Chip | me-dot · cấm fake |
| searchHint · date* · btnToday | Query | Search/Date | ≤62d |
| sheetList/Detail | Sheet | SegmentTab | user/ca · pin hit |
| caRow | (ca) | ListRow | select/fit |
| hit* · hitPhotos | Chi tiết | Text/PhotoGallery | PHOTO-01 |
| emptyFloat · toastErr | Feedback | Empty/Toast | map mở |

## Screens / zones (ids only)
- GSBD-00..11 · reviewUrl= (Design)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A
- action-tree: 1 owner `giam-sat-ban-do` · chrome/GET **không** enqueue

## API / tasks (ids only)
- GET patrol/check-ins · gis/tiles
- OUT: invent path · POST check-in · ERP · CRUD · WebView · gộp ban-do-tuan
- AC: NAV/MAP/BASE/LOC/QRY/SHEET/PHOTO/OSRM/EMPTY/OUT/DUAL/PEER
- T-*: TL next

## real-data
- §A/B cite analy · §D view/locate/select · §E overlay refresh only

## UNCLEAR
- none (OSRM/PHOTO closed by PO decisions)

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-ban-do-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-ban-do-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-ban-do-action-tree.md
- prior: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do/handoff/data_analy-compact.md
