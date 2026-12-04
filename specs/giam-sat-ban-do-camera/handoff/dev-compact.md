# Handoff compact — dev

schemaVersion: 1
feature: giam-sat-ban-do-camera
packKind: map
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T00:40:00.000Z
taskId: task_09629d8b
priorTaskId: task_c6282a52
contentHash: sha256:giam-sat-ban-do-camera-control-hint-20261119
bffContentHash: sha256:cameras-gis-tiles-live-20261119
realDataHash: sha256:giam-sat-ban-do-camera-real-data-20261119
autoApprove: ON
route_confirm: route_a
changeScope: new_page
formPattern: N/A (Map + sheet + live · FormMode none)
mfeStdUrl: — (native · **cấm** mfeStdUrl)

## Decisions
- Dual native MapLibre · iOS AVPlayer HLS · Android media3 ExoPlayer HLS (LIVE-01)
- COORD-01: device lat/lng then `gis/geojson/cameras` by code · no coord → list only · **cấm** hardcode pins
- EMPTY: sheet empty+toast · map mở · Fit VN via map host
- locate hide when live slide · back closes slide first
- Step4b / T-BE: **N/A** · BFF proxy+tiles already live
- Entry: Home tile camera · BY-URL `/giam-sat/ban-do-camera`

## Inventory (slim)
| id | controlHint | bind |
|----|-------------|------|
| mapHost | Map | gis/tiles MVT |
| overlayPins | MapPin | GET cameras (+ geojson) |
| baseStd/Sat | Chip | clip/sat · cấm OSM |
| locateMe | Chip | GPS · hide when slide |
| searchHint · camRow · btnMore | Search/List/Button | pageSize 200 |
| livePane | VideoPlayer | live start/heartbeat/stop |
| guestMsg · btnLogin | Empty/Button | dang-nhap |
| emptySheet · toastErr | Empty/Toast | map mở |

## Screens / zones (ids only)
- `#sc-giam-sat-ban-do-camera` · GSCAM-00..09
- ios: `GiamSatBanDoCameraView` · android: `GiamSatBanDoCameraScreen`
- peerStdUrl= — · demo=N/A

## API / debt
- GET `cameras` · `gis/tiles/...` · `gis/geojson/cameras`
- POST `cameras/{id}/live/start|heartbeat|stop`
- debt: none blocking · LIVE-01/COORD-01 implemented
- OUT: invent · wall · patrol · ERP.* · WebView · mfeStdUrl

## Verify
- iOS xcodegen + iPhone 17 Pro build: PASS
- Android assembleW1Debug: PASS
- BFF `dotnet build`: PASS
- Step4b: N/A

## UNCLEAR
- none

## Full paths
- ios: …/implement/ios.md
- android: …/implement/android.md
- STATUS: …/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| QA | e2eQa ON · `/agent-qa*` only · Maestro sim+emulator |
| Review | after QA |

## Cấm
- ERP.* · invent API · e2e ở Dev · mfeStdUrl · start:std

<!-- compact schemaVersion=1 role=dev feature=giam-sat-ban-do-camera taskId=task_09629d8b -->
