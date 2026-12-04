# Dev — Implement Android — cuc-tai-san-tra-cuu-detail

| Field | Value |
|-------|-------|
| Feature | `cuc-tai-san-tra-cuu-detail` |
| Title | [Mobile] Chi tiết tài sản (Tra cứu) |
| Role | `dev-android` · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review` |
| Status | **done** |
| changeScope | `new_page` · sheet RO hide-null |
| route_confirm | **route_a** |
| taskId | `task_6eb72809` · T-AND-CUC-TAI-SAN-TRA-CUU-DETAIL + T-AND-ASSET-SEARCH-LIST-WIRE |
| build | **PASS** · `./gradlew :app:assembleDebug` |
| updatedAt | `2026-11-19T06:10:00.000Z` |
| skillVersion | `2026.11.18.1` |
| contentHash | `sha256:road-assets-id+mobile-bff-getbyid+and-ph10-20261119` |
| priorContentHash | `sha256:road-assets-id+mobile-bff-getbyid+tl-sheet-ro-20261119` |

## Screen

| | |
|--|--|
| Slug | `#sc-cuc-tai-san-tra-cuu-detail` · `DES-MOB-ASSET-SEARCH-DETAIL` · `testTag=sc-cuc-tai-san-tra-cuu-detail` |
| Pattern | PH-10 · DetailField hide-null · pinMap → `ban-do/{id}` · **cấm** gộp asset-detail / CRUD |
| Entry | list row · deep link `/cuc/tai-san/tra-cuu/{id}` (+ twin) |
| Back | LinmTopBar back → list |
| API | `GET asset/road-assets/{id}` · reuse `FetchRoadAssetByIdUseCase` · retry same |
| Fields | code/name/type/route/km/status/gps · updated hide (wire omit) · pin disabled !coords |

## Files

| Layer | Path |
|-------|------|
| Screen / VM / State | `presentation/feature/cuctaisantracuudetail/*` |
| List wire | `cuctaisantracuu/CucTaiSanTraCuuViewModel.kt` · `Screen` `onOpenDetail` |
| Domain DELTA | `domain/model/AssetDetailModels.kt` · richer fields |
| Mapper | `data/mapper/AssetDtoMapper.kt` |
| Nav | `MainTabScreen.kt` · `FeatureDeepLink.kt` · `MainActivity.kt` · `AppNavHost.kt` |
| Copy | `presentation/copy/LinmCopy.kt` · `assetSearch.detail.*` |

## Verify

- `./gradlew :app:assembleDebug` · **BUILD SUCCESSFUL**
- BFF reuse · Step 4b **SKIP** · **cấm** mfeStdUrl / e2e ở role Dev
