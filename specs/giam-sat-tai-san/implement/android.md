# Dev — Android implement — giam-sat-tai-san

| Field | Value |
|-------|-------|
| feature | `giam-sat-tai-san` |
| platform | Android |
| status | **done** |
| task | `T-AND-GIAM-SAT-TAI-SAN` · `task_6bf3a0e6` |
| changeScope | `new_page` (hub dash RO · **cấm** typed CRUD) |
| packKind | `hub` |
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| verifiedAt | `2026-11-20T02:45:00.000Z` |
| build | **PASS** · `./gradlew :app:assembleDebug` |

## Shipped

- New `#sc-supervise-asset-dash` · guestGate · GET `gis/summary-by-type` · total + typeRow · LABEL-01 client label/icon · Segment List/Map · empty/error+Retry · dual parity iOS
- TrangChu tile `assetDash` → navigate `giam-sat/tai-san`
- typeRow → `asset-list/type/{type}` · segMap → `ban-do` · guest → login next `/giam-sat/tai-san`
- Deep link `/giam-sat/tai-san` · **≠** AssetHub · **cấm** road-assets summary primary
- APIs: GET only · BFF proxy reuse · Step 4b **N/A** · **cấm** mfeStdUrl / ERP

## Files

- `presentation/feature/giamsattaisan/*`
- `domain/model/GiamSatTaiSanModels.kt`
- `domain/usecase/FetchGiamSatTaiSanSummaryUseCase.kt`
- `presentation/navigation/FeatureDeepLink.kt` · `MainTabScreen.kt` · `AppNavHost.kt`
- `app/MainActivity.kt`
- `presentation/feature/trangchu/*` · `presentation/copy/LinmCopy.kt`

## AC map

| AC | Result |
|----|--------|
| GSTS guestGate · no GET | PASS |
| GET gis/summary-by-type · total Live | PASS |
| typeRow LABEL-01 + icon · → list?type= | PASS |
| segMap → ban-do | PASS |
| empty/error+Retry · cấm fake | PASS |
| peer ≠ AssetHub / cuc-tai-san | PASS |
| VERIFY assembleDebug | PASS |
