# Dev — Implement — tuan-duong-lich-su (iOS)

| Field | Value |
|-------|-------|
| feature | `tuan-duong-lich-su` |
| role | `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review` |
| status | **done** |
| changeScope | `new_page` (HistoryPage SSOT · cite peer `patrol-history` · **cấm** overwrite peer pack) |
| packKind | `list` |
| taskId | `task_4fe8e2de` |
| tasks | T-TDLS-IOS-01..04 **done** |
| updatedAt | `2026-11-20T11:01:00.000Z` |
| contentHash | `sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06` |

## Notes

- HistoryPage `#sc-patrol-history` / DES-MOB-TDLS-LIST ships via cited peer `Presentation/Features/PatrolHistory/*` (shared screen ID · **không** fork duplicate a11y).
- Route_a: deep link `lich-su` → `showPatrolHistoryFromField` · hub quick `patrol-history` / `lich-su`.
- API-01: `GET patrol/check-ins` + `patrolType=Tuần đường` · search/status/from/to · page/pageSize · App→Bff · **cấm** sessions primary · **cấm** invent ctrl · Step 4b N/A.
- Journal: `PatrolHistoryJournalGrouper` day→ca→points · LargeTitle «Nhật ký tuần đường».
- Filter sheet `sheet-history-filter` · status · ≤62d · Today/Apply · chip `history-filter-chip`.
- Search debounce **300ms** · max 80.
- Print: local `UIActivityViewController` · disable empty · **≠** Excel.
- Offline: last-good keep days + Toast `patrol.history.toast.offline` · **cấm** invent queue API.
- Ca row → `patrol-history-detail` stub for sibling `tuan-duong-detail` (pending_confirm · **cấm** start sibling pack).
- Zone SSOT: `history-search` · `history-filter-chip` · `sheet-history-filter` · `history-list-empty` · `history-filter-empty` · `row-history-*`.

## Layers

| Layer | Path |
|-------|------|
| Presentation | `Presentation/Features/PatrolHistory/PatrolHistoryView.swift` · `PatrolHistoryViewModel.swift` · `PatrolHistoryUiState.swift` |
| Domain | `Domain/Entities/PatrolHistoryModels.swift` · `FetchPatrolHistoryUseCase` |
| Data | `Data/Repositories/PatrolRepositoryImpl.swift` · `searchCheckIns` |
| Nav | `App/AppRouter.swift` · `App/FeatureDeepLink.swift` (`lich-su`) |
| Copy | `Presentation/Shared/LinmCopy.swift` (+ `patrol.history.toast.offline`) |

## Delta (this task)

| ID | Fix |
|----|-----|
| T-TDLS-IOS-01 | Shell `#sc-patrol-history` · DES-MOB-TDLS-LIST annotate · route_a already wired |
| T-TDLS-IOS-02 | Live check-ins bind · empty/toast · **cấm** fake |
| T-TDLS-IOS-03 | debounce 300 · zone tags TDLS · last-good offline Toast · print local |
| T-TDLS-IOS-04 | ca → detail stub · implement doc · VERIFY GATE |

## Build (VERIFY GATE)

**PASS** — `xcodegen generate` + `xcodebuild` scheme `LinmRmms` dest **iPhone 17 Pro** · `2026-11-20T11:00:09Z` · exit 0.

## Cấm

- mfeStdUrl · yarn start:std · ERP.* · Excel · sessions primary · invent controller · e2e ở Dev · overwrite peer analy/task

## Next

- `/agent-qa-mobile` · T-TDLS-QA-01 · `yarn e2e-qa-mobile` (queued)
