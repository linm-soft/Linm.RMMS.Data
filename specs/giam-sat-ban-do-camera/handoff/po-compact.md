# Handoff compact — po

schemaVersion: 1
feature: giam-sat-ban-do-camera
packKind: map
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T00:20:00.000Z
taskId: task_ab3138fa

## Decisions
- changeScope: new_page (map + sheet + live RO · **cấm** typed CRUD)
- formPattern: N/A
- route: `/giam-sat/ban-do-camera` · SuperviseCameraMapPage BY-URL
- DoD: pin thật + basemap/locate + sheet search/list/page + live slide · empty/fail map mở
- peer OUT: ≠ gis-camera-map wall · ≠ giam-sat-ban-do patrol · ≠ camera-connect CRUD
- open: LIVE-01 HLS parity · COORD-01 geojson join (Design/Dev · không chặn PO)
- autoApprove: ON · e2eQa: ON queued QA

## Inventory (slim · cite analy)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| mapHost | Bản đồ | Map | clip MVT · R1–R11 |
| overlayPins | (camera) | MapPin | online/offline |
| baseStd/Sat | Basemap | Chip | **cấm** OSM.org |
| locateMe | Vị trí của tôi | Chip | hide when slide |
| searchHint | Tìm camera… | SearchField | debounce |
| camRow · btnMore | List / Xem thêm | ListRow/Button | pageSize 200 |
| livePane · hit* | Live + detail | VideoPlayer/Text | HLS lease |
| guestMsg · btnLogin | Gate | EmptyState/Button | unauth |

## Screens / zones (ids only)
- GSCAM-00..09 · reviewUrl= (Design next)
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- demo=N/A
- tabs: none

## Action tree (ids)
- this: giam-sat-ban-do-camera (map · enqueue once)
- same-slug chrome: basemap/locate/search/page/select/live — **không** enqueue
- reuse: dang-nhap gate
- **cấm** enqueue: giam-sat-ban-do · gis-camera-map · camera-connect · ban-do

## API / AC (ids only)
- GET cameras · gis/tiles · optional gis/geojson/cameras
- POST cameras/{id}/live/start|heartbeat|stop
- AC: NAV/AUTH/MAP/BASE/LOC/PIN/SHEET/LIVE/EMPTY/OFF/OUT-01
- OUT: invent path · CRUD · wall · patrol · hardcode pins · WebView · ERP.*

## real-data
- §A/B cite analy · bind prefix mobile-bff/api/v1
- §D map: view/locate/select only · no draw
- §E: overlay refresh + live lease · CRUD sibling OUT

## UNCLEAR
- none blocking PO DoR
- LIVE-01 · COORD-01 → Design/Dev

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-ban-do-camera-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-ban-do-camera-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-ban-do-camera-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/STATUS.md
