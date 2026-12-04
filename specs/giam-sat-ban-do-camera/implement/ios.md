# implement/ios — giam-sat-ban-do-camera

| | |
|---|---|
| feature | `giam-sat-ban-do-camera` |
| repo | `Linm.RMMS.Mobile.iOS` |
| screen | `#sc-giam-sat-ban-do-camera` · `GiamSatBanDoCameraView` |
| route | `/giam-sat/ban-do-camera` · Home tile camera · deep link |
| packKind | map |
| writtenAt | 2026-11-19T00:40:00.000Z |
| taskId | `task_09629d8b` |

## Done

- Feature: `Presentation/Features/GiamSatBanDoCamera/` (View · ViewModel · UiState · HlsView AVPlayer)
- Camera stack: lat/lng · search · pageSize 200 · live start/heartbeat/stop · COORD-01 `gis/geojson/cameras` join (**cấm** hardcode pins)
- Map: `GisClipMapView` · basemap clip/sat · locate hide when live slide · empty sheet + toast · guest gate
- Nav: `TrangChu.gridCamera` · `FeatureDeepLink.banDoCamera` · `AppRouter` Home stack
- LIVE-01: native HLS AVPlayer + lease heartbeat

## APIs

- `GET cameras?search&page&pageSize=200`
- `GET gis/geojson/cameras` (coord join)
- `GET gis/tiles/{layer}/{z}/{x}/{y}.pbf`
- `POST cameras/{id}/live/start|heartbeat|stop`

## Verify

- `xcodegen generate` + `xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build` → **PASS**

## OUT

- invent API · ERP.* · mfeStdUrl · wall · patrol overlay · OSM.org · hardcode pins
