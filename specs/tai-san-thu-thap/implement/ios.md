# Dev — Implement iOS — tai-san-thu-thap

| Field | Value |
|-------|-------|
| feature | `tai-san-thu-thap` |
| role | `dev` · `/agent-dev-ios` |
| status | **done** |
| taskId | `task_130c2646` |
| T-id | `T-IOS-TAI-SAN-THU-THAP` |
| changeScope | `new_page` (align live AssetCollect → pack) |
| packKind | `sheet` · Pattern B create |
| writtenAt | `2026-11-19T20:23:00.000Z` |
| skillVersion | `2026.11.18.1` |
| contentHashPrior | `sha256:tstt-ch-20261119a` |

## Summary

Aligned `Presentation/Features/AssetCollect/*` to pack `#sc-tai-san-thu-thap` (alias `#sc-asset-collect` OK): Pattern B errBanner, CTA always-on except saving, SearchInput route + kmFrom/kmTo, POST `source=manual`, guest gate, photos local ≥1 UI, Leave DES copy, hub `tai-san` tileCollect → push, deep link `/tai-san/thu-thap` · `/asset/collect`.

## Files

| Path | Change |
|------|--------|
| `Presentation/Features/AssetCollect/AssetCollectUiState.swift` | AC zones · fieldErrors · routeHits · guest · Pattern B |
| `Presentation/Features/AssetCollect/AssetCollectViewModel.swift` | lookup search · validate→errBanner · Source=manual · guest · session prefill only |
| `Presentation/Features/AssetCollect/AssetCollectView.swift` | dual-id · AC-02…10 · SearchInput · Secondary cancel · guestGate |
| `Presentation/Features/TaiSan/TaiSanViewModel.swift` | tileCollect → `onOpenCollect` (no toast) |
| `App/AppRouter.swift` | nest collect under TaiSan · wire · openTaiSanThuThap · lookup UC |
| `App/FeatureDeepLink.swift` | `taiSanThuThap` · `/tai-san/thu-thap` · `/asset/collect` |
| `Presentation/Shared/LinmCopy.swift` | LOOKUP title/labels · err* · leave DES · guest |

## Zones / test ids

`sc-tai-san-thu-thap` · `tai-san-thu-thap` · `name` · `type` · `route` · `kmFrom` · `kmTo` · `status` · `gps` · `photos` · `btnSubmit` · `btnCancel` · `errBanner` · `acGuestGate` · `leave-modal`

## APIs

- GET `asset/road-assets/init-data` · `integration/asset-types` · `integration/road-routes/search` (typeahead ≥2) · opt `patrol/sessions` prefill
- POST `asset/road-assets` · `source=manual` · KmTo optional
- Media POST: **GAP** local only

## Build

- `xcodegen generate` **PASS**
- `xcodebuild` dest **iPhone 17 Pro** **PASS**

## Debt

- GAP-MOB-ASSET-COLLECT-MEDIA-01 — photos local P1 · media POST later (không block create)
- Step 4b **N/A**

## OUT

invent CollectController · media POST · Excel · ERP.* · mfeStdUrl · demoItems · e2e@dev
