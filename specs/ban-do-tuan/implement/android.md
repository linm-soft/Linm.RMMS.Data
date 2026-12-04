# Dev — Implement — ban-do-tuan (Android)

| Field | Value |
|-------|-------|
| feature | `ban-do-tuan` |
| task | `T-AND-BAN-DO-TUAN` · `/agent-dev-android` · OMS R1–R11 |
| role | `/agent-dev-android` |
| changeScope | `new_page` · packKind=`map` |
| status | **confirmed** |
| taskId | `task_16f5c25d` |
| writtenAt | `2026-11-18T19:59:47.000Z` |

## Layers

| Layer | Path |
|-------|------|
| Presentation | `presentation/feature/bandotuan/*` (`BanDoTuanScreen` · `BanDoTuanViewModel` · `BanDoTuanUiState`) |
| Map host SSOT | `GisClipMapView` · `MapTileUrl` (reuse peer `#sc-gis-map`) |
| Domain | `RoutePatrolOverlayUseCase` · `SnapMapPinUseCase` · `FetchGisChainageUseCase` · `FetchPatrolSessionsUseCase` |
| Data | `ApiService.gisChainage` · `GisRepository.fetchChainage` · `GisChainageDto` |
| Shell | `MainTabScreen` route `ban-do-tuan` · hub quick `ban-do-tuan` |

## Behavior

- Route owner `ban-do-tuan` → `#sc-ban-do-tuan` · host `map-bdt-host` · back `popBackStack`
- Dual chrome: Android **icon** back · trailing check-in sibling (**cấm** POST on map)
- Basemap: `mb-clip` / `mb-sat` · locate `mb-locate` · **cấm** Fit · **cấm** OSM.org
- Overlay live: GET sessions → plan-points + check-ins · legend isolate
- Ghim: permission → GPS + snap + opt chainage label · handoff → sibling
- Hub / supervise / history-detail map CTA → `ban-do-tuan` · peer `patrol-map` route kept

## Build

- `./gradlew :app:assembleDebug` **PASS**
- Mobile.Bff `dotnet build` **PASS** (proxy only · Step 4b N/A)

## Debt

- none blocking
