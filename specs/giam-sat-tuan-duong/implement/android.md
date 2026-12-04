# Dev — Implement Android — giam-sat-tuan-duong

> Status: **done** · 2026-11-20 · task `task_ed15d029` · `/agent-dev-android`

| | |
|--|--|
| Feature | `giam-sat-tuan-duong` |
| Screen | `#sc-giam-sat-tuan-duong` · `SuperviseRoadScreen` |
| BY-URL | `/giam-sat/tuan-duong` |
| API | `GET patrol/check-ins?patrolType=Tuần đường&…` |
| Build | `./gradlew assembleDebug` **PASS** |

## Decisions

- `SuperviseRoadScreen` wraps `SuperviseScreen` with `lockedPatrolType` + testTag + titleKey.
- `SuperviseCheckinsQuery.patrolType` → `ApiService.searchCheckIns` (param sẵn).
- Deep link `AppDeepLinkTarget.GiamSatTuanDuong` trước catch-all `giam-sat/`.
- Home `SuperviseRoad` → navigate `giam-sat/tuan-duong`.
- Seg map → ban-do · card → supervise-detail · **cấm** invent / POST / ERP.*.
- Step 4b **N/A**.

## Files

- `presentation/feature/superviseroad/SuperviseRoadScreen.kt`
- `domain/model/SuperviseModels.kt` · `SuperviseRoadDefaults`
- `data/repository/SuperviseRepositoryImpl.kt`
- `presentation/feature/supervise/SuperviseScreen.kt` · `SuperviseViewModel.kt`
- `presentation/navigation/FeatureDeepLink.kt` · `MainTabScreen.kt` · `AppNavHost.kt`
- `app/MainActivity.kt`
- `presentation/feature/trangchu/TrangChuScreen.kt` · `TrangChuViewModel.kt`
- `presentation/copy/LinmCopy.kt` · `supervise.title.road`

## Tasks

| id | status |
|----|--------|
| T-GSTD-AND-LIST | **done** |
| T-GSTD-FILTER | **done** |
| T-GSTD-NAV | **done** |

## Debt

- Thumb FileService hydrate · kit promote RichCard/Summary
