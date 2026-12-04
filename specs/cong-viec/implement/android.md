# Dev — Implement Android — cong-viec

| Field | Value |
|-------|-------|
| feature | `cong-viec` |
| role | `dev` · `/agent-dev-android` |
| status | **done** |
| changeScope | `new_page` (list GV-W · filter sheet+orgBand · hub qlHat · peer toast) |
| stack | `native_dual` · Compose |
| route | `/cong-viec` · `testTag("GV-W")` · Work stack start |
| writtenAt | `2026-11-20T05:00:00.000Z` |
| contentHashPrior | `sha256:cong-viec-tl-task-20261120a` |
| contentHash | `sha256:cong-viec-dev-and-20261120a` |
| Step 4b | **SKIP** (SA) |

## Delivered (T-CV-AND-01..04)

| id | DoD |
|----|-----|
| T-CV-AND-01 | WorkStack start `cong-viec` · TopBar title · filter trailing · back Home · Home tile + deep link |
| T-CV-AND-02 | `LinmSheet` filter + orgBand + SearchField debounce · road-routes · today ICT |
| T-CV-AND-03 | Cards · EmptyChrome · toast · **cấm** AlertDialog / mock |
| T-CV-AND-04 | Hub qlHat → Estimate · peer toast P1 · `./gradlew :app:assembleDebug` PASS |

## Files

- `presentation/feature/congviec/CongViecListScreen.kt` · `CongViecListViewModel.kt` · `CongViecListUiState.kt`
- `domain/model/CongViecListModels.kt`
- `ApiService.workOrders` query params · `MaintenanceRepository` (+Impl) · `FetchWorkOrdersUseCase.filtered`
- Wire: `MainTabScreen` · `FeatureDeepLink` · `MainActivity` · `AppNavHost` · `TrangChu*` · `CucVanHanh*` · `LinmCopy`

## API

- Same as iOS · BFF catch-all Maintenance · **cấm** invent cong-viec path

## VERIFY

- `./gradlew :app:assembleDebug` **BUILD SUCCESSFUL** (w0–w3)
- BFF `dotnet build` PASS
- **cấm** e2e / mfeStdUrl / start:std ở Dev

## Debt

- Sibling toast P1 · assign embed Estimate · dual field/API lock với iOS
