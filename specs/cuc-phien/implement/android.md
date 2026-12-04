# Dev — Implement — cuc-phien (Android)

| | |
|--|--|
| Feature | `cuc-phien` |
| Title | [Mobile] Tuần kiểm — danh sách phiên |
| Role | `dev` · `/agent-dev-android` |
| Status | **done** |
| taskId | `task_80c64d35` |
| updatedAt | `2026-11-18T16:12:58.000Z` |

## Surface

| Zone | Kit / impl |
|------|------------|
| `#sc-cuc-phien` | `CucPhienScreen` · `testTag=sc-cuc-phien` |
| TopBar | `LinmTopBar` · ArrowBack · title LOOKUP |
| FILTER | Text strip Khu · Từ · Đến · RO |
| ROW | `LinmListRow` · title/meta parity iOS · onClick null |
| EMPTY | `EmptyChrome` |
| ERROR | Text + `LinmSecondaryButton` retry |

## API

Same dual: `GET patrol/sessions` · `FetchCucInspectSessionsUseCase` · `ApiService.patrolSessions` query filters · pageSize 500 · max 20.

## Nav

- `AppDeepLinkTarget.CucPhien` · `/cuc/phien?zone&from&to`
- `HomeStack` route `cuc-phien?zone={zone}&from={from}&to={to}`
- Auth gate → `openLogin(nextPath=)`

## Files

- `presentation/feature/cucphien/{CucPhienScreen,ViewModel,UiState}.kt`
- `domain/model/CucPhienModels.kt` · `FetchCucInspectSessionsUseCase.kt`
- `PatrolRepository.fetchInspectSessions` · `PatrolDtoMapper.cucPhienRow`
- `MainTabScreen` · `MainActivity` · `AppNavHost` · `FeatureDeepLink` · `LinmCopy`

## Build

| Gate | Result |
|------|--------|
| `./gradlew :app:assembleDebug` | **PASS** |
| BFF `dotnet build` | **PASS** |

## Debt

- Same as iOS: hub `cuc-van-hanh` tile pending · deep link ready
- **cấm** M3 NavigationBar / demoItems / status chip
