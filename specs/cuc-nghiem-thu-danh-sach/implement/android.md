# Dev — Implement Android — cuc-nghiem-thu-danh-sach

| Field | Value |
|-------|-------|
| feature | `cuc-nghiem-thu-danh-sach` |
| role | `dev` · `/agent-dev-android` |
| status | **done** |
| taskId | `task_4a911d10` · T-AND-CUC-NGHIEM-THU-DANH-SACH |
| updatedAt | `2026-11-19T04:10:00.000Z` |
| build | `assembleDebug` **PASS** |

## Screen

- `#sc-cuc-nghiem-thu-danh-sach` · DES-MOB-ACCEPT-LIST · PH-01..05 · parity iOS
- `presentation/feature/cucnghiemthudanhsach/` — Screen · ViewModel · UiState
- Copy LOOKUP `accept.*`
- Search + Tìm · empty/error/retry · pager pageSize=20
- Card: code · route · status/result · km (ẩn empty)
- **cấm** FAB / Kind B / demoItems / invent API

## Data / nav

- GET `patrol/nghiem-thu` via `FetchNghiemThuListUseCase.paged` · BFF catch-all
- Repo: `fetchListPage` → `NghiemThuListPage`
- Entry: CucDbvn `onOpenAccept` → route `cuc-nghiem-thu-danh-sach`
- Back pop · row → toast detailPending (sibling pending_confirm)
- Twin shared_action · **cấm** fork

## Files

- `CucNghiemThuDanhSach{Screen,ViewModel,UiState}.kt`
- `NghiemThu{Models,Repository,RepositoryImpl,UseCases}.kt` (paged)
- `CucDbvn{Screen,ViewModel}.kt` · `MainTabScreen.kt` · `LinmCopy.kt`

## Debt

- Hub `cuc-nghiem-thu` pending · interim entry from CucDbvn
- Detail sibling pending · toast only
