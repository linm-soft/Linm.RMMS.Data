# Dev — iOS implement — tai-san-ket-cau

| Field | Value |
|-------|-------|
| feature | `tai-san-ket-cau` |
| platform | iOS |
| status | **done** |
| task | `T-IOS-TAI-SAN-KET-CAU` · `task_d96b012a` |
| changeScope | `new_page` (hub type-grid Live · **cấm** typed CRUD) |
| packKind | `hub` |
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| verifiedAt | `2026-11-19T15:22:00.000Z` |
| build | **PASS** · `xcodegen generate` + `xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build` |

## Shipped

- New `#sc-tai-san-ket-cau` · guestGate · GET `integration/asset-types` pageSize=**200** · client search fold · 3-col pict grid · empty/error/retry · toast cấm alert
- Hub `#sc-tai-san` `tileKcht` → push ket-cau (cấm toast) · tile → `tai-san-danh-sach?type=`
- Deep link `/tai-san/ket-cau` · alias `/asset/kcht` · **≠** hang-muc `#sc-asset-kcht`
- APIs: GET only · BFF AssetTypesMobileController reuse · Step 4b **N/A** · **cấm** mfeStdUrl / ERP / invent asset/kcht / hardcode 32/36

## Files

- `Presentation/Features/TaiSanKetCau/*`
- `Presentation/Features/TaiSan/TaiSanViewModel.swift`
- `Domain/UseCases/FetchAssetTypesUseCase.swift`
- `App/FeatureDeepLink.swift` · `App/AppRouter.swift`
- `Presentation/Shared/LinmCopy.swift`

## AC map

| AC | Result |
|----|--------|
| AK-03 search client fold | PASS |
| AK-04/06 Live grid pageSize 200 | PASS |
| AK-05 empty/filter/error+retry · cấm demo | PASS |
| guestGate · no GET | PASS |
| tile → list?type= | PASS |
| hub tileKcht → ket-cau | PASS |
| VERIFY xcodegen + iPhone 17 Pro | PASS |
