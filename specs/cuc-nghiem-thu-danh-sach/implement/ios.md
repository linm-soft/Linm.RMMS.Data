# Dev — Implement iOS — cuc-nghiem-thu-danh-sach

| Field | Value |
|-------|-------|
| feature | `cuc-nghiem-thu-danh-sach` |
| role | `dev` · `/agent-dev-ios` |
| status | **done** |
| taskId | `task_4a911d10` · T-IOS-CUC-NGHIEM-THU-DANH-SACH |
| updatedAt | `2026-11-19T04:10:00.000Z` |
| build | xcodegen + `iPhone 17 Pro` **PASS** |

## Screen

- `#sc-cuc-nghiem-thu-danh-sach` · DES-MOB-ACCEPT-LIST · PH-01..05
- `Presentation/Features/CucNghiemThuDanhSach/` — View · ViewModel · UiState
- Copy LOOKUP `accept.*` · title «Nghiệm thu»
- Search + Tìm · empty/error/retry · pager pageSize=20
- Card: code · route · status/result chips · km (ẩn empty)
- **cấm** FAB / Kind B / demoItems / invent API

## Data / nav

- GET `patrol/nghiem-thu` (?search&page&pageSize=20) via `FetchNghiemThuListUseCase.executePaged` · BFF catch-all
- Repo: `fetchListPage` → `NghiemThuListPage` (items + totalCount)
- Entry: CucDbvn `rowAccept` → list (hub `cuc-nghiem-thu` pending · interim)
- Back → CucDbvn · row → toast `accept.toast.detailPending` (detail sibling pending_confirm)
- Twin `hoat-dong-nghiem-thu-danh-sach` = shared_action · **cấm** fork

## Files

- `CucNghiemThuDanhSach{View,ViewModel,UiState}.swift`
- `NghiemThu{Models,Repository,RepositoryImpl,UseCases}.swift` (paged)
- `CucDbvnViewModel.swift` · `AppRouter.swift` · `LinmCopy.swift`

## Debt

- Hub `cuc-nghiem-thu` still draft — wire via CucDbvn until hub lands
- Detail `cuc-nghiem-thu-danh-sach-detail` pending_confirm — toast only
