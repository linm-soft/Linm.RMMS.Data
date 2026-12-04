# Dev — Implement iOS — cong-viec

| Field | Value |
|-------|-------|
| feature | `cong-viec` |
| role | `dev` · `/agent-dev-ios` |
| status | **done** |
| changeScope | `new_page` (list GV-W · filter sheet+orgBand · hub qlHat · peer toast) |
| stack | `native_dual` · SwiftUI |
| route | `/cong-viec` · `#GV-W` / `WORK-L` · Work tab root |
| writtenAt | `2026-11-20T05:00:00.000Z` |
| contentHashPrior | `sha256:cong-viec-tl-task-20261120a` |
| contentHash | `sha256:cong-viec-dev-ios-20261120a` |
| Step 4b | **SKIP** (SA) |

## Delivered (T-CV-IOS-01..04)

| id | DoD |
|----|-----|
| T-CV-IOS-01 | Work tab → `CongViecListView` · LargeTitle «Danh sách công việc» · trailing Lọc · back `trang-chu` · Home tile + deep link `/cong-viec` |
| T-CV-IOS-02 | `filter.sheet` + orgBand + SearchField debounce · Apply → GET query · road-routes typeahead · default today ICT · persist in-session |
| T-CV-IOS-03 | Cards bind `WorkOrderItem` · empty/error live-only + `LinmToast` · **cấm** mock / UIAlert |
| T-CV-IOS-04 | Hub qlHat only → Estimate assign embed · card/act.* → toast P1 siblings · xcodegen + xcodebuild **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS |

## Files

- `Presentation/Features/CongViec/CongViecListView.swift` · `CongViecListViewModel.swift` · `CongViecListUiState.swift`
- `Domain/Entities/CongViecListModels.swift`
- `MaintenanceRepository` (+Impl) · `FetchWorkOrdersUseCase.executeFiltered`
- Wire: `AppRouter` · `FeatureDeepLink` · `TrangChuViewModel` · `LinmCopy` (`cv.list.*`)

## API

- `GET maintenance/work-orders` (+ search/routeName/fromDate/toDate/group/incidentId/status/overdue)
- `GET integration/road-routes/search`
- **OUT:** invent `api/v1/cong-viec` · ERP.* · export · POST on list

## VERIFY

- `xcodegen generate` PASS
- `xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max,OS=26.2'` **BUILD SUCCEEDED**
- `xcodebuild … name=iPad Pro 13-inch (M5),OS=26.2` **BUILD SUCCEEDED**
- BFF `dotnet build` PASS (reuse · no new endpoint)
- **cấm** e2e / mfeStdUrl / start:std ở Dev

## Debt

- Sibling packs (`cong-viec-detail` / tien-do / nhat-ky / trao-doi / uoc-luong / van-de) = toast P1 · `pending_confirm`
- `?mode=assign` → Estimate embed · không primary list DoD
- MntList retained in repo (siblings/history) · Work tab surface = cong-viec GV-W
