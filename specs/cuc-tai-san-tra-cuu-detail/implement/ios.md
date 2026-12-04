# Dev — Implement iOS — cuc-tai-san-tra-cuu-detail

| Field | Value |
|-------|-------|
| Feature | `cuc-tai-san-tra-cuu-detail` |
| Title | [Mobile] Chi tiết tài sản (Tra cứu) |
| Role | `dev-ios` · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review` |
| Status | **done** |
| changeScope | `new_page` · sheet RO hide-null |
| route_confirm | **route_a** |
| taskId | `task_6eb72809` · T-IOS-CUC-TAI-SAN-TRA-CUU-DETAIL + T-IOS-ASSET-SEARCH-LIST-WIRE |
| build | **PASS** · xcodegen + `xcodebuild` dest **iPhone 17 Pro** |
| updatedAt | `2026-11-19T06:10:00.000Z` |
| skillVersion | `2026.11.18.1` |
| contentHash | `sha256:road-assets-id+mobile-bff-getbyid+ios-ph10-20261119` |
| priorContentHash | `sha256:road-assets-id+mobile-bff-getbyid+tl-sheet-ro-20261119` |

## Screen

| | |
|--|--|
| Slug | `#sc-cuc-tai-san-tra-cuu-detail` · `DES-MOB-ASSET-SEARCH-DETAIL` · `data-testid=cuc-tai-san-tra-cuu-detail` |
| Pattern | PH-10 · LinmDetailField hide-null · pinMap → GIS focus · **cấm** gộp `#sc-asset-detail` / CRUD |
| Entry | list row `#sc-cuc-tai-san-tra-cuu` · deep link `/cuc/tai-san/tra-cuu/{id}` (+ twin) |
| Back | LinmTopBar **Tra cứu tài sản** + chevron → list |
| API | `GET asset/road-assets/{id}` · reuse `FetchRoadAssetByIdUseCase` · retry same |
| Fields | code/name/type/route/km/status/gps · updated hide (wire omit) · pin disabled !coords |

## Files

| Layer | Path |
|-------|------|
| View / VM / State | `Presentation/Features/CucTaiSanTraCuuDetail/*` |
| List wire | `Presentation/Features/CucTaiSanTraCuu/CucTaiSanTraCuuViewModel.swift` · `setOnOpenDetail` |
| Domain DELTA | `Domain/Entities/AssetDetailModels.swift` · richer fields |
| Mapper | `Data/Mappers/AssetDtoMapper.swift` · status/km/name |
| Nav | `App/AppRouter.swift` · `App/FeatureDeepLink.swift` · `cucTaiSanTraCuuAssetId` |
| Copy | `Presentation/Shared/LinmCopy.swift` · `assetSearch.detail.*` |

## Verify

- xcodegen · **BUILD SUCCEEDED** (iPhone 17 Pro)
- BFF reuse · Step 4b **SKIP** · **cấm** mfeStdUrl / e2e ở role Dev
