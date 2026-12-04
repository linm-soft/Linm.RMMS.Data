# Dev — Implement Android — cuc-khu

| | |
|--|--|
| Feature | `cuc-khu` |
| Role | `dev` · `/agent-dev-android` |
| Task | `T-AND-CKH` · queue `task_3276debc` |
| Status | **done** |
| writtenAt | `2026-11-19T19:10:00.000+07:00` |
| contentHash | `sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102` |
| analyHash | `sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102` |

## Delivered

- Hub `#sc-cuc-khu` · `testTag=cuc-khu` · deep link `/cuc/:khuKey` (+ `?mat=khu`)
- Parallel GET `cuc/zones/{code}` + `cuc/zones/{code}/infrastructure` via Retrofit + BFF proxy
- 2-face LinmSegment · KPI/donut/office/summary · opsTile · area routes · empty/error/retry
- Sibling nav → `cuc-ha-tang` / `cuc-van-hanh`
- **Cấm** invent API · dashboard/detail bind · mfeStdUrl · ERP.* · CRUD

## Files

- `presentation/feature/cuckhu/{CucKhuScreen,CucKhuViewModel,CucKhuUiState}.kt`
- `domain/model/CucKhuModels.kt` · `FetchCucZoneDetailUseCase` · `FetchCucInfraOverviewUseCase`
- `data/remote/{ApiService,CucZoneDetailDto}` · `CucKhuDtoMapper` · `CucRepository(+Impl)`
- Wire: `FeatureDeepLink.CucKhu` · `MainActivity` · `AppNavHost` · `MainTabScreen` · `LinmCopy` `cuc.khu.*`

## VERIFY

- `./gradlew assembleDebug` → **PASS** (W0–W3)

## AC map

Same CKH-AC-01…10 · AC-OUT-01 as iOS.

## Debt

- Same as iOS: parent board wire · optional soft cache.
