# Implement — Android — giam-sat-ban-do

| Field | Value |
|-------|-------|
| feature | `giam-sat-ban-do` |
| task | **T-AND-GIAM-SAT-BAN-DO** |
| status | done |
| screen | `#sc-giam-sat-ban-do` · `DES-MOB-GSBD` |
| path | `presentation/feature/giamsatbando/*` |
| route | `giam-sat/ban-do` |
| build | `./gradlew :app:assembleDebug` · **PASS** |
| Step 4b | **N/A** |
| writtenAt | `2026-11-19T05:45:00.000Z` |

## Shipped

- `GiamSatBanDoScreen` / `ViewModel` / `UiState` — MapLibre `GisClipMapView` · chip std/sat · locate · query ≤62d · sheet · PHOTO RO · EMPTY · **cấm** Fit/Ghim/legend/POST/fake/osmdroid
- `FetchGiamSatBanDoOverlayUseCase` — pageSize **500** · group · OSRM-01
- `SuperviseRepository.fetchMapCheckins` + `SuperviseDtoMapper.mapHit`
- Nav: Supervise (Home + Field) `onOpenMap` → `giam-sat/ban-do` · peer `ban-do-tuan` giữ field map
- Multi-track: `GisClipMapView.corridors`

## Zones

GSBD-01..11 · testTags mirror iOS e2e ids

## API

Same as iOS — proxy BFF · **cấm** invent controller

## Debt

- Date fields text · single corridor color P1
