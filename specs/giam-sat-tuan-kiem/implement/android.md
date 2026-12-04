# Dev — Implement Android — giam-sat-tuan-kiem

| Field | Value |
|-------|-------|
| feature | `giam-sat-tuan-kiem` |
| role | `dev` · `/agent-dev-android` |
| status | **done** |
| changeScope | `new_page` · `#sc-giam-sat-tuan-kiem` · BY-URL `/giam-sat/tuan-kiem` |
| packKind | `list` |
| taskId | `task_c5eae7e7` |
| updatedAt | `2026-11-20T14:30:00.000Z` |
| contentHash | `sha256:giam-sat-tuan-kiem-android-20261120` |
| priorTlHash | `sha256:giam-sat-tuan-kiem-tl-task-20261120` |

## Done

- `SuperviseInspectScreen` wraps shared `SuperviseScreen` · `SuperviseInspectDefaults` (`patrolType=Tuần kiểm` · `sc-giam-sat-tuan-kiem` · `supervise.title.inspect`)
- `lockedPatrolType` before Appear · GET `patrol/check-ins` + type · summary · rich cards · filter sheet · load-more · Empty/Error
- Deep link `AppDeepLinkTarget.GiamSatTuanKiem` · route `giam-sat/tuan-kiem` · TrangChu `onOpenSuperviseInspect` · guest→login `/giam-sat/tuan-kiem`
- Seg map → `giam-sat/ban-do` · card → `supervise-detail/{id}` cite · **cấm** invent API / omit type / mfeStdUrl

## Files

- `presentation/feature/superviseinspect/SuperviseInspectScreen.kt`
- `domain/model/SuperviseModels.kt` · `SuperviseInspectDefaults`
- `presentation/navigation/FeatureDeepLink.kt` · `MainTabScreen.kt` · `AppNavHost.kt`
- `app/MainActivity.kt`
- `presentation/feature/trangchu/TrangChuScreen.kt` · `TrangChuViewModel.kt`
- `presentation/copy/LinmCopy.kt` · `supervise.title.inspect`

## VERIFY

- `./gradlew :app:assembleDebug` → **PASS**

## Debt

- Detail owner `giam-sat-detail` pending_confirm · stub cite OK
- Step 4b / BFF invent · N/A (proxy `patrol/check-ins`)
