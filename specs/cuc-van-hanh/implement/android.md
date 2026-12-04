# Implement — Android · cuc-van-hanh

| Field | Value |
|-------|-------|
| feature | `cuc-van-hanh` |
| platform | Android · Compose |
| task | T-AND-CVH |
| status | **done** |
| writtenAt | `2026-11-19T16:45:00.000+07:00` |
| contentHash | `sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea` |
| changeScope | `new_page` |
| Step 4b | **N/A** (reuse live GET) |

## Delivered

- Hub `#sc-cuc-van-hanh` · `testTag=cuc-ops` · deep link `/cuc/:khuKey/van-hanh`
- GET `cuc/zones/{code}/dashboard?from&to` via Retrofit `ApiService.cucZoneDashboard` · BFF 1:1
- LinmTopBar title = GET `name` (fallback Vận hành) · navBack pop
- FilterRow + LinmSheet from/to · Today · Apply → re-GET
- LEAD HubTiles + WORK ×4 · counts from DTO only
- States: skeleton · empty · error+retry · content
- Card nav: inspect → `cuc-phien` · other siblings → toast pending_confirm
- Auth gate via MainTabScreen deep link → openLogin nextPath

## Files

| path | note |
|------|------|
| `presentation/feature/cucvanhanh/*` | Screen · VM · UiState |
| `domain/model/CucVanHanhModels.kt` | route · dashboard · ICT · links |
| `data/remote/CucZoneDashboardDto.kt` + mapper | decode |
| `domain/usecase/FetchCucZoneDashboardUseCase.kt` | live-only |
| `domain/repository/CucRepository.kt` + Impl · `ApiService` | endpoint |
| `presentation/navigation/FeatureDeepLink.kt` · `MainTabScreen.kt` · `AppNavHost.kt` · `MainActivity.kt` | route |
| `presentation/copy/LinmCopy.kt` | copy keys |

## VERIFY

- `./gradlew assembleDebug` → **PASS**
- BFF `dotnet build` → **PASS** (proxy only · Step 4b N/A)

## Debt / OUT

- Entry parent `cuc-khu` chưa native — deep link QA đủ
- Sibling list bind giam-sat / van-de / cong-viec = **cấm**
- Soft last-200 cache = optional skip
- **cấm** invent API · CRUD · ERP · mfeStdUrl · MapLibre · toolbar/export
