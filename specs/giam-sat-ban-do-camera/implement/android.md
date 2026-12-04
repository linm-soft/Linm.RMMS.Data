# implement/android — giam-sat-ban-do-camera

| | |
|---|---|
| feature | `giam-sat-ban-do-camera` |
| repo | `Linm.RMMS.Mobile.Android` |
| screen | `#sc-giam-sat-ban-do-camera` · `GiamSatBanDoCameraScreen` |
| route | `giam-sat/ban-do-camera` · Home tile · deep link |
| packKind | map |
| writtenAt | 2026-11-19T00:40:00.000Z |
| taskId | `task_09629d8b` |

## Done

- Feature: `presentation/feature/giamsatbandocamera/` (Screen · ViewModel · UiState · HlsView ExoPlayer/media3)
- Camera stack: lat/lng · search · pageSize 200 · live lease · COORD-01 geojson join (**cấm** hardcode pins)
- Map: `GisClipMapView` · basemap · locate hide when live · empty + toast · guest gate
- Nav: `TrangChuIntent.TileCamera` · `AppDeepLinkTarget.BanDoCamera` · `HomeStack`
- LIVE-01: media3 ExoPlayer HLS + heartbeat

## APIs

- same as iOS (BFF proxy + GisTiles)

## Verify

- `./gradlew :app:assembleW1Debug` → **PASS** (map flavor · STORE_W1)
- BFF Step4b **N/A** (proxy already complete)

## OUT

- invent API · ERP.* · mfeStdUrl · wall · patrol · OSM · hardcode pins
