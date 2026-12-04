# Handoff compact — design

schemaVersion: 1
feature: giam-sat-ban-do-camera
packKind: map
role: design
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T07:20:00.000Z
taskId: task_9e77d03f
priorTaskId: task_ab3138fa
contentHash: sha256:giam-sat-ban-do-camera-control-hint-20261119
realDataHash: sha256:giam-sat-ban-do-camera-real-data-20261119
autoApprove: ON
design_confirm: approve
formPattern: N/A (Map + sheet + live slide · FormMode none)
real_view_parity: v1
analyReuse: hash skip · cấm re-scan demo

## Decisions
- changeScope: new_page · map+live RO · cấm typed CRUD / invent API / ERP / WebView / mfeStdUrl / wall / patrol / hardcode pins
- dual chrome: iOS chevron · Android icon · same zones GSCAM-00..09
- LIVE-01: native HLS parity · Dev both platforms
- COORD-01: no Lat/Lng → list only · hitGps «Chưa có tọa độ»
- EMPTY: sheet empty+toast · map mở · Fit VN · cấm fake pins
- locate hide when slide · close slide first on back
- peer: ≠ gis-camera-map wall · ≠ giam-sat-ban-do patrol · reuse cameras+clip only
- open: LIVE-01 · COORD-01 → Dev (không chặn Design DoR)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| mapHost | Bản đồ | Map | GSCAM-03 · R1 live · clip MVT |
| overlayPins | (camera) | MapPin | GSCAM-06 · online/offline |
| baseStd/Sat | Basemap | Chip | GSCAM-04 · cấm OSM.org |
| locateMe | Vị trí của tôi | Chip | GSCAM-05 · hide when slide |
| searchHint · camRow · btnMore | Sheet | Search/List/Button | GSCAM-07 · pageSize 200 |
| livePane · hit* | Live slide | VideoPlayer/Text | GSCAM-08 · HLS lease |
| guestMsg · btnLogin | Gate | Empty/Button | GSCAM-02 |
| emptySheet · toastErr | Feedback | Empty/Toast | GSCAM-09 · map mở |

## Screens / zones (ids only)
- DES-MOB-GSCAM `#sc-giam-sat-ban-do-camera` · GSCAM-00..09
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/ui/prototype/ios/index.html#sc-giam-sat-ban-do-camera`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/ui/prototype/android/index.html#sc-giam-sat-ban-do-camera`
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- demo=N/A · BY-URL `/giam-sat/ban-do-camera` SuperviseCameraMapPage
- devSlash=`/agent-dev-ios` + `/agent-dev-android` + `/agent-dev-oms-map`

## Map AC (ids)
- AC-NAV/AUTH/MAP/BASE/LOC/PIN/SHEET/LIVE/EMPTY/OFF/OUT · R1–R11

## API / bind (ids only)
- GET cameras · gis/tiles · optional gis/geojson/cameras
- POST cameras/{id}/live/start|heartbeat|stop
- OUT: invent path · CRUD · wall · patrol · hardcode pins · WebView · ERP.*
- FormMode: none · Step 4b N/A

## UNCLEAR
- none blocking Design DoR
- LIVE-01 · COORD-01 → Dev

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/ui/ux-analy.md
- html-to-native: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/ui/html-to-native-map.md
- prototype ios/android: …/ui/prototype/{ios,android}/index.html
- prior compact: …/handoff/po-compact.md · data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| SA | Keep cameras + Gis tiles (+ geojson) · live lease · cấm invent · migration=none |
| TL/Dev | Dual native MapLibre · HLS · OMS R1–R11 · §B bind · LIVE-01 · COORD-01 |
| QA | After Dev · e2e queued |

## Cấm
- ERP.* · re-scan demo · Dev/BE/e2e/start:std ở Design · start role khác trong task này

<!-- compact schemaVersion=1 role=design feature=giam-sat-ban-do-camera taskId=task_9e77d03f -->
