# Dev — Android implement — tai-san-dieu-chinh

| Field | Value |
|-------|-------|
| feature | `tai-san-dieu-chinh` |
| platform | Android |
| status | **done** |
| task | `T-AND-TAI-SAN-DIEU-CHINH` · `task_564cecd5` |
| changeScope | `new_page` (align live AssetAdjust → pack) |
| packKind | `list` |
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| verifiedAt | `2026-11-19T16:30:00.000Z` |
| build | **PASS** · `./gradlew assembleDebug` |
| contentHash | `sha256:tsdc-ch-20261119a` |

## Shipped

- Align `assetadjust/*` → `#sc-tai-san-dieu-chinh` · guestGate · error+retry · pager pageSize=50 · debounce **320ms**
- Soft DELETE `#md-asset-remove` · Sửa → peer `asset-list` + `asset-detail/{id}`
- Hub `#sc-tai-san` TileAdjust → `asset-adjust` · deep link `/tai-san/dieu-chinh` · alias `/asset/adjust`
- APIs: GET `asset/road-assets` + DELETE `/{id}` soft · BFF reuse · Step 4b N/A · **cấm** mfeStdUrl / ERP / demoItems / PUT

## Files

- `presentation/feature/assetadjust/*` · `taisan/TaiSanViewModel.kt` · `TaiSanScreen.kt`
- `domain/usecase/FetchAssetAdjustListUseCase.kt` · `domain/model/AssetAdjustModels.kt`
- `presentation/navigation/FeatureDeepLink.kt` · `MainTabScreen.kt` · `AppNavHost.kt`
- `app/MainActivity.kt` · `presentation/copy/LinmCopy.kt`

## AC map

| AC | Result |
|----|--------|
| AA-03 search debounce 320ms | PASS |
| AA-04 list pageSize 50 + pager | PASS |
| AA-05 empty/error/retry · cấm demo | PASS |
| AA-06/08 Bớt → soft DELETE modal | PASS |
| AA-07 Sửa → tai-san-danh-sach?id= | PASS |
| guestGate · no GET · Login → trang-chu | PASS |
| hub TileAdjust → adjust | PASS |
| deep link `/tai-san/dieu-chinh` | PASS |
| VERIFY assembleDebug | PASS |
