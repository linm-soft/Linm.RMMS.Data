# Dev — Implement — tuan-duong-lich-su (Android)

| Field | Value |
|-------|-------|
| feature | `tuan-duong-lich-su` |
| role | `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review` |
| status | **done** |
| changeScope | `new_page` (HistoryPage SSOT · cite peer `patrol-history` · **cấm** overwrite peer pack) |
| packKind | `list` |
| taskId | `task_4fe8e2de` |
| tasks | T-TDLS-AND-01..04 **done** |
| updatedAt | `2026-11-20T11:01:00.000Z` |
| contentHash | `sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06` |

## Notes

- HistoryPage `#sc-patrol-history` / DES-MOB-TDLS-LIST ships via cited peer `presentation/feature/patrolhistory/*` (shared testTag · **không** fork duplicate).
- Route_a: `FieldDeepLinkTarget.History` (`lich-su`) → composable `"patrol-history"` · hub quick same.
- API-01: Retrofit `searchCheckIns` · `patrolType=Tuần đường` · App→Bff · **cấm** sessions primary · Step 4b N/A.
- Journal day→ca→points · LargeTitle «Nhật ký tuần đường» · filter sheet · print `ACTION_SEND` local.
- Search debounce **300ms** · max 80 · last-good + Toast offline · zones TDLS SSOT.
- Ca row → `patrol-history-detail/{id}` stub for `tuan-duong-detail` (pending_confirm).

## Layers

| Layer | Path |
|-------|------|
| Presentation | `…/patrolhistory/PatrolHistoryScreen.kt` · `PatrolHistoryViewModel.kt` · `PatrolHistoryUiState.kt` |
| Domain | `…/domain/model/PatrolHistoryModels.kt` · `FetchPatrolHistoryUseCase` |
| Data | `…/data/repository/PatrolRepositoryImpl.kt` · `ApiService.searchCheckIns` |
| Nav | `MainTabScreen.kt` · `FeatureDeepLink.kt` |
| Copy | `…/presentation/copy/LinmCopy.kt` (+ `patrol.history.toast.offline`) |

## Delta (this task)

| ID | Fix |
|----|-----|
| T-TDLS-AND-01 | Shell + route_a wired · DES-MOB-TDLS-LIST annotate |
| T-TDLS-AND-02 | Live check-ins journal bind · **cấm** fake |
| T-TDLS-AND-03 | debounce 300 · zone tags · last-good · print local |
| T-TDLS-AND-04 | detail stub · implement doc · assembleDebug |

## Build (VERIFY GATE)

**PASS** — `./gradlew :app:assembleDebug` · `2026-11-20T11:00:09Z` · exit 0.

## BFF

**PASS** — `dotnet build` `Linm.RMMS.Mobile.Bff` · 0 error · Step 4b N/A (proxy catch-all).

## Cấm

- mfeStdUrl · yarn start:std · ERP.* · Excel · sessions primary · invent controller · e2e ở Dev

## Next

- `/agent-qa-mobile` · T-TDLS-QA-01
