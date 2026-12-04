# Implement — Android · tuan-kiem

| Field | Value |
|-------|-------|
| feature | `tuan-kiem` |
| platform | Android Compose |
| tasks | T-TK-AND-01..04 **done** |
| screen | `#sc-tuan-kiem` / DES-MOB-TK-HUB |
| peer | cite `PatrolHomeScreen` · **không** overwrite |
| Step 4b | SKIP |
| build | `./gradlew :app:assembleDebug` **PASS** |
| updatedAt | `2026-11-20T06:12:00.000Z` |

## Files

| Path | Role |
|------|------|
| `presentation/feature/tuankiemhome/TuanKiemHomeScreen.kt` | Shell + zones |
| `presentation/feature/tuankiemhome/TuanKiemHomeViewModel.kt` | GET bind + gates · Hilt |
| `presentation/feature/tuankiemhome/TuanKiemHomeUiState.kt` | UiState / Intent |
| `domain/model/TuanKiemHomeModels.kt` | InspectSessionDefaults · work ×6 |
| `presentation/navigation/MainTabScreen.kt` | `tuan-kiem-home` · pending deep link |
| `presentation/navigation/FeatureDeepLink.kt` | `/tuan-kiem` · `/field/tuan-kiem` |
| `presentation/feature/trangchu/*` | Tile → Field hub |
| `domain/repository/PatrolRepository.kt` (+ Impl / UseCase) | optional `patrolType` |

## Zones / APIs / Nav

Parity iOS `implement/ios.md` · dual kit · Toast via `LoginToastHub` · **cấm** AlertDialog.

## Debt

- Sibling stubs toast-only · same as iOS
- GAP-TK-CTX-05 hide check-in KPI
