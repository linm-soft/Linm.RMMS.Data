# Dev — iOS implement — tai-san-danh-sach

| Field | Value |
|-------|-------|
| feature | `tai-san-danh-sach` |
| platform | iOS |
| status | **done** |
| task | `T-IOS-TAI-SAN-DANH-SACH` · `task_4c3021d9` |
| changeScope | `new_page` (align live AssetList/Detail → pack) |
| packKind | `list` |
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| verifiedAt | `2026-11-19T14:10:00.000Z` |
| build | **PASS** · `xcodegen generate` + `xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build` |

## Shipped

- Align `AssetList*` → `#sc-tai-san-danh-sach` · guestGate · error+retry · pager pageSize=50 · debounce **320ms**
- Same-slug detail `?id=` · nest list under `#sc-tai-san` · hub `tileList` → navigate (cấm toast)
- Deep link `/tai-san/danh-sach` · alias `/asset/list` · qs `id?`
- `AssetDetail` pin disable `!hasCoords` · retry on loadFailed
- APIs: GET `asset/road-assets` + `/{id}` · BFF reuse · Step 4b N/A · **cấm** mfeStdUrl / ERP / demoItems

## Files

- `Presentation/Features/AssetList/*` · `AssetDetail/*` · `TaiSan/TaiSanViewModel.swift`
- `App/FeatureDeepLink.swift` · `App/AppRouter.swift`
- `Domain/UseCases/FetchAssetListUseCase.swift` · `Domain/Repositories/AssetRepository.swift` · `Data/Repositories/AssetRepositoryImpl.swift`
- `Presentation/Shared/LinmCopy.swift`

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
| VERIFY xcodegen + iPhone 17 Pro | PASS |
