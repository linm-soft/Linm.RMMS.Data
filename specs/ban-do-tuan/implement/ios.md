# Dev — Implement — ban-do-tuan (iOS)

| Field | Value |
|-------|-------|
| feature | `ban-do-tuan` |
| task | `T-IOS-BAN-DO-TUAN` · `/agent-dev-ios` · OMS R1–R11 |
| role | `/agent-dev-ios` |
| changeScope | `new_page` · packKind=`map` |
| status | **confirmed** |
| taskId | `task_16f5c25d` |
| writtenAt | `2026-11-18T19:59:47.000Z` |

## Layers

| Layer | Path |
|-------|------|
| Presentation | `Presentation/Features/BanDoTuan/*` (`BanDoTuanView` · `BanDoTuanViewModel` · `BanDoTuanUiState`) |
| Map host SSOT | `GisClipMapView` · `MapTileUrl` (reuse peer `#sc-gis-map`) |
| Domain | `RoutePatrolOverlayUseCase` · `SnapMapPinUseCase` · `FetchGisChainageUseCase` · `FetchPatrolSessionsUseCase` |
| Data | `GisRepository.fetchChainage` · `GisChainageDto` · BFF proxy |
| Shell | `AppContainer` · `AppRouter` · hub quick `ban-do-tuan` |

## Behavior

- Route owner `/ban-do-tuan` → `#sc-ban-do-tuan` · host `map-bdt-host` · back pop hub
- Dual chrome: iOS **text** leading (`Tuần đường`) · trailing check-in sibling (**cấm** POST on map)
- Basemap: `mb-clip` / `mb-sat` · locate `mb-locate` · **cấm** Fit · **cấm** OSM.org
- Overlay live: GET `patrol/sessions` → active · `plan-points` + `check-ins` via `RoutePatrolOverlayUseCase`
- Ghim: GPS + snap + opt GET `gis/chainage` label · handoff sheet → sibling check-in
- Legend isolate `lg-all|track|done|next` · mePopup GPS decimals (BDT-10)
- Peer `patrol-map` kept shared_action (DTO/UC) · hub map CTA → BanDoTuan

## Build

- `xcodegen generate` **PASS**
- `xcodebuild` dest **iPhone 17 Pro** Debug **PASS**
- Step 4b **N/A** (reuse Patrol+Gis)

## Debt

- none blocking · peer `#sc-patrol-map` still shippable for shared_action
