# Dev — iOS implement — tai-san-dieu-chinh

| Field | Value |
|-------|-------|
| feature | `tai-san-dieu-chinh` |
| platform | iOS |
| status | **done** |
| task | `T-IOS-TAI-SAN-DIEU-CHINH` · `task_564cecd5` |
| changeScope | `new_page` (align live AssetAdjust → pack) |
| packKind | `list` |
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| verifiedAt | `2026-11-19T16:30:00.000Z` |
| build | **PASS** · `xcodegen generate` + `xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build` |
| contentHash | `sha256:tsdc-ch-20261119a` |

## Shipped

- Align `AssetAdjust*` → `#sc-tai-san-dieu-chinh` · guestGate · error+retry · pager pageSize=50 · debounce **320ms**
- Soft DELETE modal `#md-asset-remove` · Sửa → peer `tai-san-danh-sach?id=`
- Hub `#sc-tai-san` `tileAdjust` → push adjust (cấm toast) · deep link `/tai-san/dieu-chinh` · alias `/asset/adjust`
- APIs: GET `asset/road-assets` + DELETE `/{id}` soft · BFF reuse · Step 4b N/A · **cấm** mfeStdUrl / ERP / demoItems / PUT

## Files

- `Presentation/Features/AssetAdjust/*` · `TaiSan/TaiSanViewModel.swift`
- `Domain/UseCases/FetchAssetAdjustListUseCase.swift` · `Domain/Entities/AssetAdjustModels.swift`
- `App/FeatureDeepLink.swift` · `App/AppRouter.swift`
- `Presentation/Shared/LinmCopy.swift`

## AC map

| AC | Result |
|----|--------|
| AA-03 search debounce 320ms | PASS |
| AA-04 list pageSize 50 + pager | PASS |
| AA-05 empty/error/retry · cấm demo | PASS |
| AA-06/08 Bớt → soft DELETE modal | PASS |
| AA-07 Sửa → tai-san-danh-sach?id= | PASS |
| guestGate · no GET · Login → trang-chu | PASS |
| hub tileAdjust → adjust | PASS |
| deep link `/tai-san/dieu-chinh` | PASS |
| VERIFY xcodegen + iPhone 17 Pro | PASS |
