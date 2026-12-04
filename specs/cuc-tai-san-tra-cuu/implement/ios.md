# Dev — Implement iOS — cuc-tai-san-tra-cuu

| Field | Value |
|-------|-------|
| Feature | `cuc-tai-san-tra-cuu` |
| Title | [Mobile] Tra cứu, thống kê tài sản |
| Role | `dev-ios` · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review` |
| Status | **done** |
| changeScope | `new_page` · list RO |
| route_confirm | **route_a** |
| taskId | `task_8a8fb3b0` · T-IOS-ASSET-SEARCH-LIST |
| build | **PASS** · xcodegen + `xcodebuild` dest **iPhone 17 Pro** |
| updatedAt | `2026-11-19T04:50:00.000Z` |
| skillVersion | `2026.11.18.1` |
| contentHash | `sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0` |

## Screen

| | |
|--|--|
| Slug | `#sc-cuc-tai-san-tra-cuu` · `DES-MOB-ASSET-SEARCH-LIST` · `data-testid=cuc-tai-san-tra-cuu` |
| Entry | deep link `/cuc/tai-san/tra-cuu` (+ twin `/hoat-dong/tai-san/tra-cuu` share) · `openCucTaiSanTraCuu()` · hub assetSearch wires later |
| Back | LinmTopBar **Tài sản** + chevron → pop |
| API | `GET asset/road-assets?search&page&pageSize=20` · retry same · **cấm** Kind B type / GET `{id}` / export / FAB |
| Pattern | PH-02 search+Tìm · cards (code/name/type/route) · pager · empty/error/retry · row → toast sibling stub |

## Files

| Layer | Path |
|-------|------|
| View / VM / State | `Presentation/Features/CucTaiSanTraCuu/*` |
| Domain DELTA | `AssetListPage` · `FetchAssetListUseCase.executePaged` · `AssetRepository.fetchListPage` |
| Repo | `AssetRepositoryImpl.fetchListPage` → totalCount |
| Nav | `App/AppRouter.swift` · `App/FeatureDeepLink.swift` |
| Copy | `Presentation/Shared/LinmCopy.swift` · `assetSearch.*` |

## Verify

- xcodegen · **BUILD SUCCEEDED** (iPhone 17 Pro)
- BFF reuse · Step 4b **N/A** · **cấm** mfeStdUrl / e2e ở role Dev

## UI review (`/dev-ui-review`)

- PH-01..05 parity vs design-compact · TopBar ≥16 · search submit · cards · pager pageSize=20 · empty/error/retry · **cấm** Kind B / AssetList chrome

## Debt

- Hub `#sc-cuc-tai-san` assetSearch row chưa ship → entry = deep link + `openCucTaiSanTraCuu`
- Detail sibling `cuc-tai-san-tra-cuu-detail` → toast stub only
- Twin `hoat-dong-tai-san-tra-cuu` share page · pending_confirm

## Version meta

| skillVersion | rulesVersion | schemaVersion |
|--------------|--------------|---------------|
| 2026.11.18.1 | 2026.11.18.1 | 1 |
