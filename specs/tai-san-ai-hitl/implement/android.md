# Dev — Implement Android — tai-san-ai-hitl

| Field | Value |
|-------|-------|
| feature | `tai-san-ai-hitl` |
| role | `dev` · `/agent-dev-android` |
| status | **done** |
| taskId | `task_bb5d7f3e` |
| T-id | `T-AND-TAI-SAN-AI-HITL` |
| changeScope | `new_page` |
| packKind | `sheet` · HITL |
| writtenAt | `2026-11-20T00:46:00.000Z` |
| skillVersion | `2026.11.18.1` |
| contentHashPrior | `sha256:tai-san-ai-hitl-control-hint-20261120` |

## Summary

Compose parity `#sc-tai-san-ai-hitl`: GET Draft · SCORE SHOW · MapLibre pin drag · confirm|dismiss · busy · leave dirty · guest/empty · hub `tai-san` replace · route `tai-san-ai-hitl/{id}` off stub.

## Files

| Path | Change |
|------|--------|
| `domain/repository/AiVisionRepository.kt` | +get/confirm/dismiss |
| `data/repository/AiVisionRepositoryImpl.kt` | LIVE |
| `data/remote/ApiService.kt` · `AssetHubDto.kt` | endpoints + DTO |
| `data/mapper/AssetHubDtoMapper.kt` | candidateDetail |
| `domain/model/AssetHubModels.kt` | lat/lng/section… |
| `domain/usecase/TaiSanAiHitlUseCases.kt` | **NEW** |
| `presentation/feature/taisanaihitl/*` | **NEW** UiState/VM/Screen |
| `presentation/navigation/MainTabScreen.kt` | wire HITL screen |
| `presentation/copy/LinmCopy.kt` | `taiSan.hitl.*` |

## Zones / test ids

Same as iOS dual chrome.

## APIs

Same BFF as iOS — GetById · confirm · dismiss · Step 4b **N/A**

## Build

- `./gradlew :app:assembleDebug` **PASS**
- BFF `dotnet build` **PASS**

## Debt

- MapLibre (peer PGC) · `det-hitl` stub kept for asset-ai

## OUT

invent controller · Excel · ERP.* · mfeStdUrl · detect/upload · e2e@dev
