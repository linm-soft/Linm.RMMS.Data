# Dev — Implement Android — cuc-tai-san-tra-cuu

| Field | Value |
|-------|-------|
| Feature | `cuc-tai-san-tra-cuu` |
| Title | [Mobile] Tra cứu, thống kê tài sản |
| Role | `dev-android` · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review` |
| Status | **done** |
| changeScope | `new_page` · list RO |
| route_confirm | **route_a** |
| taskId | `task_8a8fb3b0` · T-AND-ASSET-SEARCH-LIST |
| build | **PASS** · `./gradlew :app:assembleDebug` |
| updatedAt | `2026-11-19T04:50:00.000Z` |
| skillVersion | `2026.11.18.1` |
| contentHash | `sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0` |

## Screen

| | |
|--|--|
| Slug | `#sc-cuc-tai-san-tra-cuu` · `DES-MOB-ASSET-SEARCH-LIST` · testTag `sc-cuc-tai-san-tra-cuu` |
| Entry | deep link `/cuc/tai-san/tra-cuu` (+ twin `/hoat-dong/tai-san/tra-cuu`) · route `cuc-tai-san-tra-cuu` · hub assetSearch wires later |
| Back | LinmTopBar **Tài sản** → popBackStack |
| API | `GET asset/road-assets?search&page&pageSize=20` · retry same · **cấm** Kind B type / GET `{id}` / export / FAB |
| Pattern | PH-02 search+Tìm · LinmCard (code/name/type/route) · pager · empty/error/retry · row → toast sibling stub |

## Files

| Layer | Path |
|-------|------|
| Screen / VM / State | `presentation/feature/cuctaisantracuu/*` |
| Domain DELTA | `AssetListPage` · `FetchAssetListUseCase.paged` · `AssetRepository.fetchListPage` |
| Repo | `AssetRepositoryImpl.fetchListPage` → totalCount |
| Nav | `MainTabScreen.kt` · `FeatureDeepLink.kt` · `MainActivity.kt` · `AppNavHost.kt` |
| Copy | `presentation/copy/LinmCopy.kt` · `assetSearch.*` |

## Verify

- `./gradlew :app:assembleDebug` · **BUILD SUCCESSFUL**
- BFF reuse · Step 4b **N/A** · **cấm** mfeStdUrl / e2e ở role Dev

## UI review (`/dev-ui-review`)

- Dual parity vs iOS · PH-01..05 · TopBar ≥16 · search submit · cards · pager pageSize=20 · empty/error/retry · **cấm** Kind B / AssetList chrome

## Debt

- Hub `#sc-cuc-tai-san` assetSearch row chưa ship → entry = deep link + nav route
- Detail sibling toast stub only
- Twin share page · pending_confirm

## Version meta

| skillVersion | rulesVersion | schemaVersion |
|--------------|--------------|---------------|
| 2026.11.18.1 | 2026.11.18.1 | 1 |
