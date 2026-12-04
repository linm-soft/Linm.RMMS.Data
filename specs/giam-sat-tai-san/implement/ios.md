# Dev — iOS implement — giam-sat-tai-san

| Field | Value |
|-------|-------|
| feature | `giam-sat-tai-san` |
| platform | iOS |
| status | **done** |
| task | `T-IOS-GIAM-SAT-TAI-SAN` · `task_6bf3a0e6` |
| changeScope | `new_page` (hub dash RO · **cấm** typed CRUD) |
| packKind | `hub` |
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| verifiedAt | `2026-11-20T02:45:00.000Z` |
| build | **PASS** · `xcodegen generate` + `xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build` |

## Shipped

- New `#sc-supervise-asset-dash` · guestGate · GET `gis/summary-by-type` · total + typeRow · LABEL-01 client label/icon · Segment List/Map · empty/error+Retry · **cấm** fake/FilterBar/CRUD
- TrangChu tile `assetDash` → push `/giam-sat/tai-san` (cấm toast)
- typeRow → `tai-san-danh-sach?type=` · segMap → `ban-do` · guest → `dang-nhap` · back → pop (Giám sát)
- Deep link `/giam-sat/tai-san` · **≠** AssetHub `tai-san` · **≠** `cuc-tai-san` · **cấm** primary `asset/road-assets/summary-by-type`
- APIs: GET only · BFF proxy reuse · Step 4b **N/A** · **cấm** mfeStdUrl / ERP / invent path

## Files

- `Presentation/Features/GiamSatTaiSan/*`
- `Domain/Entities/GiamSatTaiSanModels.swift`
- `Domain/UseCases/FetchGiamSatTaiSanSummaryUseCase.swift`
- `App/AppContainer.swift` · `App/AppRouter.swift` · `App/FeatureDeepLink.swift`
- `Presentation/Features/TrangChu/TrangChuViewModel.swift`
- `Presentation/Shared/LinmCopy.swift`

## AC map

| AC | Result |
|----|--------|
| GSTS guestGate · no GET | PASS |
| GET gis/summary-by-type · total Live | PASS |
| typeRow LABEL-01 + icon · → list?type= | PASS |
| segMap → ban-do | PASS |
| empty/error+Retry · cấm fake | PASS |
| peer ≠ AssetHub / cuc-tai-san | PASS |
| VERIFY xcodegen + iPhone 17 Pro | PASS |
