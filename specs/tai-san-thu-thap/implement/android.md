# Dev — Implement Android — tai-san-thu-thap

| Field | Value |
|-------|-------|
| feature | `tai-san-thu-thap` |
| role | `dev` · `/agent-dev-android` |
| status | **done** |
| taskId | `task_130c2646` |
| T-id | `T-AND-TAI-SAN-THU-THAP` |
| changeScope | `new_page` (align live assetcollect → pack) |
| packKind | `sheet` · Pattern B create · dual parity iOS |
| writtenAt | `2026-11-19T20:23:00.000Z` |
| skillVersion | `2026.11.18.1` |
| contentHashPrior | `sha256:tstt-ch-20261119a` |

## Summary

Compose parity with iOS pack: `#sc-tai-san-thu-thap`, Pattern B errBanner, SearchInput route + kmFrom/kmTo, POST `source=manual`, guest gate, photos local ≥1, Leave DES, hub `tai-san` TileCollect → `asset-collect`, deep link `/tai-san/thu-thap` · `/asset/collect`.

## Files

| Path | Change |
|------|--------|
| `…/assetcollect/AssetCollectUiState.kt` | fieldErrors · routeHits · guest · Pattern B |
| `…/assetcollect/AssetCollectViewModel.kt` | SearchRoadRoutesLookup · validate→banner · Source=manual · guest |
| `…/assetcollect/AssetCollectScreen.kt` | dual-id · AC zones · SearchField · cancel · guestGate |
| `…/taisan/TaiSanViewModel.kt` · `TaiSanScreen.kt` | TileCollect → onOpenCollect |
| `…/navigation/MainTabScreen.kt` | wire collect · deep link pending · route `tai-san/thu-thap` |
| `…/navigation/FeatureDeepLink.kt` · `AppNavHost.kt` · `app/MainActivity.kt` | `TaiSanThuThap` |
| `…/copy/LinmCopy.kt` | LOOKUP + err* + leave DES + guest |

## Zones / test tags

`sc-tai-san-thu-thap` · `tai-san-thu-thap` · `name` · `type` · `route` · `kmFrom` · `kmTo` · `status` · `gps` · `photos` · `btnSubmit` · `btnCancel` · `errBanner` · `acGuestGate` · `leave-modal`

## APIs

Same as iOS · BFF RoadAssetsMobile + Integration · Step 4b **N/A** · media GAP

## Build

- `./gradlew :app:assembleDebug` **PASS**
- BFF `dotnet build` **PASS** (shared VERIFY)

## Debt

- GAP-MOB-ASSET-COLLECT-MEDIA-01 — local photos only
- e2e queued `/agent-qa-mobile`

## OUT

invent CollectController · media POST · Excel · ERP.* · mfeStdUrl · demoItems · e2e@dev
