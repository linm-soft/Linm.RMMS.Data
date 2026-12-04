# Dev — Implement Android — tai-san-ai

| Field | Value |
|-------|-------|
| feature | `tai-san-ai` |
| role | `dev` · `/agent-dev-android` |
| status | **done** |
| taskId | `task_b7f9aa4a` |
| T-id | `T-AND-TAI-SAN-AI` |
| changeScope | `new_page` |
| packKind | `sheet` · Pattern B detect |
| writtenAt | `2026-11-20T05:25:00.000Z` |
| skillVersion | `2026.11.18.1` |
| contentHashPrior | `sha256:tsai-tl-task-20261120a` |

## Summary

Compose parity `#sc-tai-san-ai`: CameraX still · uploads→detect · SearchInput · GPS Acc≤30 on submit · SCORE **ẩn** · toast Code → `tai-san-ai-hitl/{id}` · hub `#tile-ai` → navigate · guestGate · Leave · **cấm** overwrite assetai/assethub.

## Files

| Path | Change |
|------|--------|
| `presentation/feature/taisanai/TaiSanAiUiState.kt` | **NEW** |
| `presentation/feature/taisanai/TaiSanAiViewModel.kt` | **NEW** · REUSE AiVision UC · lookup · Acc≤30 · HITL |
| `presentation/feature/taisanai/TaiSanAiScreen.kt` | **NEW** · AA-01..09 dual chrome |
| `presentation/feature/taisan/TaiSanViewModel.kt` | `TileAi` → `onOpenAi` |
| `presentation/feature/taisan/TaiSanScreen.kt` | `onOpenAi` wire |
| `presentation/navigation/MainTabScreen.kt` | `tai-san-ai` · `tai-san-ai-hitl/{id}` |
| `presentation/copy/LinmCopy.kt` | `taiSan.ai.*` |

## Zones / test ids

`sc-tai-san-ai` · `nav-back` · `photos` · `photo-row` · `i-camera` · `gps` · `route` · `routeHits` · `patrol-trip` · `btn-send` · `btn-cancel` · `errBanner` · `guestGate` · `leave-modal` · `banner-gpsdeny`

## APIs

Same BFF as iOS — uploads · detect-assets · road-routes/search · opt sessions

## Build

- `./gradlew :app:assembleDebug` **PASS**
- BFF `dotnet build` **PASS** (proxy catch-all · no invent)

## Debt

- AA-07 nearby soft — optional deferred
- Step 4b **N/A**

## OUT

invent controller · Excel · ERP.* · mfeStdUrl · Score% detect · Confirm UI · e2e@dev
