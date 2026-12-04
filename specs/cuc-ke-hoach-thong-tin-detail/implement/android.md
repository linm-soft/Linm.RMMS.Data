# Dev — Implement Android — cuc-ke-hoach-thong-tin-detail

| Field | Value |
|-------|-------|
| Feature | `cuc-ke-hoach-thong-tin-detail` |
| Title | [Mobile] Chi tiết kế hoạch RO |
| Role | `dev-android` · `/agent-dev-android` · `/dev-android-compose` |
| Status | **done** |
| changeScope | `new_page` · sheet RO · dual parity iOS |
| route_confirm | **route_a** |
| taskId | `task_def98f30` |
| build | **PASS** · `./gradlew :app:assembleDebug` |
| updatedAt | `2026-11-18T20:33:21.000Z` |

## Screen

| | |
|--|--|
| Slug | `#sc-cuc-ke-hoach-thong-tin-detail` · `DES-MOB-PLAN-INFO-DETAIL` · `testTag=cuc-ke-hoach-thong-tin-detail` |
| Nav | `cuc-ke-hoach-thong-tin-detail/{id}` · `MainTabScreen` · Back = `popBackStack` |
| TopBar | icon-only ArrowBack (Android OK per design) |
| API | `GET maintenance/work-orders/{id}` · Retry=same · **cấm** write / PATCH progress |

## Files

| Layer | Path |
|-------|------|
| Screen | `presentation/feature/cuckehoachthongtindetail/CucKeHoachThongTinDetailScreen.kt` |
| VM / State | `CucKeHoachThongTinDetailViewModel.kt` · `CucKeHoachThongTinDetailUiState.kt` |
| Use case | `GetWorkOrderUseCase.invokeOutcome` · `MntProgressUseCases.kt` |
| Domain / DTO | `WorkOrderDetail` widen · `MntProgressDto.kt` |
| Repo | `MaintenanceRepositoryImpl.fetchWorkOrder` → `HttpException` (404 detect) |
| List wire | `CucKeHoachThongTinScreen.onOpenDetail` · `MainTabScreen.kt` |
| Copy | `LinmCopy.kt` · `planInfo.detail*` / `planInfo.field.*` |

## Bind

| Field | Rule |
|-------|------|
| code / title / route / workType / status | empty → `—` · LOOKUP · label 13sp / value 16sp |
| dueAt / progress / team / assignee / note | dueAt display · `{n}%` · note\|\|description |
| empty / retry / toast / loading | EmptyChrome + LinmSecondaryButton · danger toast · LinmBusyOverlay |

## Verify

- `assembleDebug` **PASS** (exit 0)
- BFF reuse · Step 4b **N/A** · **cấm** mfeStdUrl / e2e ở role Dev

## Debt

- Deep-link `/cuc/ke-hoach/thong-tin/{id}` still opens list only
- Local `LinmDetailField` helper (kit public chưa ship)

## Version meta

| skillVersion | rulesVersion | schemaVersion |
|--------------|--------------|---------------|
| 2026.11.15.2 | 2026.11.15.2 | 1 |
