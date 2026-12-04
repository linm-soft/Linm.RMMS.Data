# Dev — Implement Android — cuc-mang-luoi-detail

| Field | Value |
|-------|-------|
| Feature | `cuc-mang-luoi-detail` |
| Title | [Mobile] Chi tiết tuyến RO |
| Role | `dev-android` · `/agent-dev-android` · `/dev-android-compose` |
| Status | **done** |
| changeScope | `new_page` · sheet RO · dual parity iOS |
| route_confirm | **route_a** |
| taskId | `task_e4cbed69` |
| build | **PASS** · `./gradlew :app:assembleDebug` |
| updatedAt | `2026-11-18T17:44:57.000Z` |

## Screen

| | |
|--|--|
| Slug | `#sc-cuc-mang-luoi-detail` · `DES-MOB-CUC-NET-DETAIL` · `testTag=cuc-mang-luoi-detail` |
| Nav | `cuc-mang-luoi-detail/{id}` · `MainTabScreen` · Back = `popBackStack` |
| TopBar | icon-only ArrowBack (Android OK per design) |
| API | `GET integration/road-routes/{id}` · Retry=same · **cấm** write |

## Files

| Layer | Path |
|-------|------|
| Screen | `presentation/feature/cucmangluoidetail/CucMangLuoiDetailScreen.kt` |
| VM / State | `CucMangLuoiDetailViewModel.kt` · `CucMangLuoiDetailUiState.kt` |
| Use case | `domain/usecase/FetchRoadRouteByIdUseCase.kt` |
| Domain | `domain/model/RoadRouteDetail.kt` |
| Repo | `IntegrationRepository` + `IntegrationRepositoryImpl.fetchRoadRouteById` |
| API / DTO | `ApiService.roadRouteById` · `RoadRouteDetailDto.kt` · mapper |
| Nav / Copy | `MainTabScreen.kt` · `LinmCopy.kt` · `docs/mobile-strings.json` |

## Bind

| Field | Rule |
|-------|------|
| code / name / routeKind / roadClass | empty → `—` · label 13sp / value 16sp |
| parent / notes | conditional show (parity iOS) |
| empty / retry / toast / loading | EmptyChrome + LinmSecondaryButton · danger toast · LinmBusyOverlay |

## Verify

- `assembleDebug` **BUILD SUCCESSFUL**
- BFF reuse · Step 4b **N/A** · **cấm** mfeStdUrl / e2e ở role Dev

## Debt

- Parent list navigate hook khi sibling `cuc-mang-luoi` ships (`navigate("cuc-mang-luoi-detail/$id")`)
- Local `LinmDetailField` helper (kit public chưa ship)

## Version meta

| skillVersion | rulesVersion | schemaVersion |
|--------------|--------------|---------------|
| 2026.11.15.2 | 2026.11.15.2 | 1 |
