# Dev — Android implement — tai-san-danh-sach

| Field | Value |
|-------|-------|
| feature | `tai-san-danh-sach` |
| platform | Android |
| status | **done** |
| task | `T-AND-TAI-SAN-DANH-SACH` · `task_4c3021d9` |
| changeScope | `new_page` (align live AssetList/Detail → pack) |
| packKind | `list` |
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| verifiedAt | `2026-11-19T14:10:00.000Z` |
| build | **PASS** · `./gradlew :app:assembleDebug` |

## Shipped

- Align `AssetList*` → `#sc-tai-san-danh-sach` · guestGate · error+retry · pager pageSize=50 · debounce **320ms**
- Hub `#sc-tai-san` `tileList` → `asset-list` (cấm toast)
- Deep link `/tai-san/danh-sach` · alias `/asset/list` · qs `id?` → list + optional `asset-detail/{id}`
- `AssetDetail` pin disable `!hasCoords` · retry on loadFailed
- APIs: GET `asset/road-assets` + `/{id}` · BFF reuse · Step 4b N/A · **cấm** mfeStdUrl / ERP / demoItems

## Files

- `presentation/feature/assetlist/*` · `assetdetail/*` · `taisan/TaiSanScreen.kt` · `TaiSanViewModel.kt`
- `presentation/navigation/FeatureDeepLink.kt` · `MainTabScreen.kt` · `AppNavHost.kt`
- `app/MainActivity.kt`
- `domain/usecase/FetchAssetListUseCase.kt` · `domain/repository/AssetRepository.kt` · `data/repository/AssetRepositoryImpl.kt`
- `presentation/copy/LinmCopy.kt`

## AC map

| AC | Result |
|----|--------|
| AL-03 search debounce 320ms | PASS |
| AL-04/06 list pageSize 50 + pager | PASS |
| AL-05 empty/error/retry · cấm demo | PASS |
| guestGate · no GET | PASS |
| same-slug `?id=` detail RO | PASS |
| AL-12 pin ban-do · disable !coords | PASS |
| hub tileList → list | PASS |
| VERIFY assembleDebug | PASS |
