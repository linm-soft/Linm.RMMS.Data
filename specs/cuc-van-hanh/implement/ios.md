# Implement — iOS · cuc-van-hanh

| Field | Value |
|-------|-------|
| feature | `cuc-van-hanh` |
| platform | iOS · SwiftUI |
| task | T-IOS-CVH |
| status | **done** |
| writtenAt | `2026-11-19T16:45:00.000+07:00` |
| contentHash | `sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea` |
| changeScope | `new_page` |
| Step 4b | **N/A** (reuse live GET) |

## Delivered

- Hub `#sc-cuc-van-hanh` · `data-testid=cuc-ops` · deep link `/cuc/:khuKey/van-hanh`
- GET `cuc/zones/{code}/dashboard?from&to` via `FetchCucZoneDashboardUseCase` · BFF MobileApiProxy 1:1
- LinmTopBar title = GET `name` (fallback Vận hành) · navBack pop
- FilterRow + BottomSheet from/to · Today · Apply → re-GET
- LEAD HubTiles: patrol / inspect / incident counts · WORK ×4 status counts
- States: loading skeleton (4 cards) · empty · error+retry · content
- Card nav: inspect → `cuc-phien` · patrol/incident/work → toast sibling pending (pending_confirm)
- Auth gate: guest → login nextPath deep link

## Files

| path | note |
|------|------|
| `Presentation/Features/CucVanHanh/*` | View · VM · UiState |
| `Domain/Entities/CucVanHanhModels.swift` | route · DTO domain · ICT · links |
| `Data/Dto/CucZoneDashboardDto.swift` | decode + mapper |
| `Domain/UseCases/FetchCucZoneDashboardUseCase.swift` | live-only |
| `Domain/Repositories/CucRepository.swift` + Impl | `fetchZoneDashboard` |
| `App/FeatureDeepLink.swift` · `AppRouter.swift` · `AppContainer.swift` | route + DI |
| `Presentation/Shared/LinmCopy.swift` | copy keys |

## VERIFY

- `xcodegen generate` + `xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build` → **PASS**

## Debt / OUT

- Entry parent `cuc-khu` chưa native — deep link QA đủ
- Sibling list bind giam-sat / van-de / cong-viec = **cấm** (pending_confirm)
- Soft last-200 cache = optional skip
- **cấm** invent API · CRUD · ERP · mfeStdUrl · MapLibre · toolbar/export
