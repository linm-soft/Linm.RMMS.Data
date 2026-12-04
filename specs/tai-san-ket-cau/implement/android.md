# Dev — Android implement — tai-san-ket-cau

| Field | Value |
|-------|-------|
| feature | `tai-san-ket-cau` |
| platform | Android |
| status | **done** |
| task | `T-AND-TAI-SAN-KET-CAU` · `task_d96b012a` |
| changeScope | `new_page` (hub type-grid Live · **cấm** typed CRUD) |
| packKind | `hub` |
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| verifiedAt | `2026-11-19T15:22:00.000Z` |
| build | **PASS** · `./gradlew assembleDebug` |

## Shipped

- New `#sc-tai-san-ket-cau` · guestGate · GET `integration/asset-types` pageSize=**200** · client search fold · 3-col pict grid · empty/error/retry · toast cấm alert
- Hub `#sc-tai-san` `tileKcht` → `tai-san/ket-cau` · tile → `asset-list/type/{type}`
- Deep link `/tai-san/ket-cau` · alias `/asset/kcht` · **≠** hang-muc `asset-kcht`
- APIs: GET only · BFF reuse · Step 4b **N/A** · **cấm** mfeStdUrl / ERP / invent asset/kcht / hardcode 32/36

## Files

- `presentation/feature/taisanketcau/*`
- `presentation/feature/taisan/TaiSanScreen.kt` · `TaiSanViewModel.kt`
- `domain/usecase/FetchAssetTypesUseCase.kt`
- `presentation/navigation/FeatureDeepLink.kt` · `MainTabScreen.kt` · `AppNavHost.kt`
- `app/MainActivity.kt`
- `presentation/copy/LinmCopy.kt`

## AC map

| AC | Result |
|----|--------|
| AK-03 search client fold | PASS |
| AK-04/06 Live grid pageSize 200 | PASS |
| AK-05 empty/filter/error+retry · cấm demo | PASS |
| guestGate · no GET | PASS |
| tile → list?type= | PASS |
| hub tileKcht → ket-cau | PASS |
| VERIFY assembleDebug | PASS |
