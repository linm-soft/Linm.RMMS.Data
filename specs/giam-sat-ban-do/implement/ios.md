# Implement — iOS — giam-sat-ban-do

| Field | Value |
|-------|-------|
| feature | `giam-sat-ban-do` |
| task | **T-IOS-GIAM-SAT-BAN-DO** |
| status | done |
| screen | `#sc-giam-sat-ban-do` · `DES-MOB-GSBD` |
| path | `Presentation/Features/GiamSatBanDo/*` |
| build | `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** · **PASS** |
| Step 4b | **N/A** (reuse Patrol + Gis) |
| writtenAt | `2026-11-19T05:45:00.000Z` |

## Shipped

- `GiamSatBanDoView` / `ViewModel` / `UiState` — MapLibre `GisClipMapView` clip/sat · locate · query ≤62d · sheet list/detail · PHOTO RO · EMPTY float+toast · **cấm** Fit/Ghim/legend/POST/fake
- `FetchGiamSatBanDoOverlayUseCase` — `GET patrol/check-ins` pageSize **500** · group session · OSRM-01 bake (fail→straight)
- `SuperviseRepository.fetchMapCheckins` + `SuperviseDtoMapper.mapHit` — keep lat/lng + photos
- Nav: Supervise hub `setOnOpenMap` → `#sc-giam-sat-ban-do` (peer `ban-do-tuan` vẫn field map)
- Multi-track: `GisClipMapView.corridors`

## Zones

GSBD-01..11 bound · e2e ids: `sc-giam-sat-ban-do` · `map-gsbd-host` · `mb-clip` · `mb-sat` · `mb-locate` · `sheet-list` · `sheet-detail` · `hit-photos` · `empty-float`

## API

| Call | Path |
|------|------|
| Overlay | `GET patrol/check-ins` |
| Tiles | `GET gis/tiles/...` via `MapTileUrl` |
| Photos | `GET files/{id}/object` RO |

## Debt

- Date fields = text `yyyy-MM-dd` (QA may prefer DatePicker kit later)
- Colored per-session track paint = single corridor color (P1)
