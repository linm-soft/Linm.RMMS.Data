# Dev — Implement iOS — tai-san-ai

| Field | Value |
|-------|-------|
| feature | `tai-san-ai` |
| role | `dev` · `/agent-dev-ios` |
| status | **done** |
| taskId | `task_b7f9aa4a` |
| T-id | `T-IOS-TAI-SAN-AI` |
| changeScope | `new_page` |
| packKind | `sheet` · Pattern B detect |
| writtenAt | `2026-11-20T05:25:00.000Z` |
| skillVersion | `2026.11.18.1` |
| contentHashPrior | `sha256:tsai-tl-task-20261120a` |

## Summary

Shipped `#sc-tai-san-ai` `DES-MOB-TAI-SAN-AI` AA-01..09: PhotoRow+still camera → uploads ImageUrl → POST detect-assets · SearchInput road-routes · GPS Acc≤30 on submit · SCORE **ẩn** · toast Code → enqueue HITL · hub `#tile-ai` toast→**push** · guestGate · Leave dirty · **cấm** overwrite AssetAi/AssetHub.

## Files

| Path | Change |
|------|--------|
| `Presentation/Features/TaiSanAi/TaiSanAiUiState.swift` | **NEW** · Pattern B state · Acc · routeHits |
| `Presentation/Features/TaiSanAi/TaiSanAiViewModel.swift` | **NEW** · REUSE AiVision UC · lookup search · Acc≤30 · SCORE ẩn · HITL enqueue |
| `Presentation/Features/TaiSanAi/TaiSanAiView.swift` | **NEW** · AA-01..09 · errBanner · SearchInput · guest · leave |
| `Presentation/Features/TaiSan/TaiSanViewModel.swift` | `.tileAi` → `onOpenAi` (no toast stub) |
| `App/AppRouter.swift` | nest `showTaiSanAi` under TaiSan · HITL · wire · login next `/tai-san/ai` |
| `Presentation/Shared/LinmCopy.swift` | `taiSan.ai.*` VN SSOT |

## Zones / test ids

`sc-tai-san-ai` · `nav-back` · `photos` · `photo-row` · `i-camera` · `gps` · `route` · `routeHits` · `patrol-trip` · `btn-send` · `btn-cancel` · `errBanner` · `guestGate` · `leave-modal` · `banner-gpsdeny`

## APIs

- POST `ai-vision/uploads/init` · PUT `uploads/{id}/object` · POST `ai-vision/detect-assets`
- GET `integration/road-routes/search` (typeahead ≥2 · no empty seed)
- opt GET `patrol/sessions` prefill trip/route
- nearby AA-07 **deferred** soft (optional P1)

## Build

- `xcodegen generate` **PASS**
- `xcodebuild` dest **iPhone 17 Pro** **PASS**

## Debt

- AA-07 nearby soft banner — optional · not blocking
- Sibling Confirm/Dismiss UI → `tai-san-ai-hitl` enqueue only
- Step 4b **N/A** (uploads+detect LIVE · T-BE/T-BFF n/a)

## OUT

invent TaiSanAiController · Excel · ERP.* · mfeStdUrl · Score% detect · Confirm/Dismiss on slug · overwrite AssetAi · e2e@dev
