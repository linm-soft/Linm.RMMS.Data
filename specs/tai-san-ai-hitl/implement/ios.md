# Dev — Implement iOS — tai-san-ai-hitl

| Field | Value |
|-------|-------|
| feature | `tai-san-ai-hitl` |
| role | `dev` · `/agent-dev-ios` |
| status | **done** |
| taskId | `task_bb5d7f3e` |
| T-id | `T-IOS-TAI-SAN-AI-HITL` |
| changeScope | `new_page` |
| packKind | `sheet` · HITL |
| writtenAt | `2026-11-20T00:46:00.000Z` |
| skillVersion | `2026.11.18.1` |
| contentHashPrior | `sha256:tai-san-ai-hitl-control-hint-20261120` |

## Summary

Shipped `#sc-tai-san-ai-hitl` `DES-MOB-TSAIH` AA-10…14: GET Draft by id · RO class/route/km · SCORE SHOW pill · MapLibre pin local drag → Note `pinLocal=` · POST confirm|dismiss · busy gate · leave-guard dirty pin · guest/empty · toast → hub `tai-san` replace · parent detect push wired off stub.

## Files

| Path | Change |
|------|--------|
| `Domain/Repositories/AiVisionRepository.swift` | +get/confirm/dismiss · bodies |
| `Data/Repositories/AiVisionRepositoryImpl.swift` | LIVE BFF paths |
| `Data/Dto/AssetHubDto.swift` | lat/lng/section · confirm/dismiss DTO |
| `Data/Mappers/AssetHubDtoMapper.swift` | candidateDetail |
| `Domain/Entities/AssetHubModels.swift` | lat/lng/sectionId/routeId/imageUrl |
| `Domain/UseCases/TaiSanAiHitlUseCases.swift` | **NEW** |
| `Presentation/Features/TaiSanAiHitl/*` | **NEW** UiState/VM/View |
| `App/AppContainer.swift` · `App/AppRouter.swift` | DI · replace DetHitlEnqueue on HITL |
| `Presentation/Shared/LinmCopy.swift` | `taiSan.hitl.*` |

## Zones / test ids

`sc-tai-san-ai-hitl` · `nav-back` · `fields-aa11` · `row-class` · `row-route` · `row-km` · `row-score` · `pin-aa12` · `map-pin` · `btn-confirm` · `btn-dismiss` · `guestGate` · `emptyDraft` · `leave-modal`

## APIs

- GET `ai-vision/asset-candidates/{id}`
- POST `ai-vision/asset-candidates/{id}/confirm` · AssetTypeCode=AssetClass · Note pinLocal?
- POST `ai-vision/asset-candidates/{id}/dismiss` · Note optional
- Step 4b **N/A** (BFF LIVE)

## Build

- `xcodegen generate` **PASS**
- `xcodebuild` dest **iPhone 17 Pro** **PASS**

## Debt

- Map chrome = MapLibre peer PhotoGeoCapture (design MapKit wording · **cấm** invent map API)
- `det-hitl` stub kept for asset-ai sibling

## OUT

invent controller · Excel · ERP.* · mfeStdUrl · detect/upload on slug · fake 200 · e2e@dev
