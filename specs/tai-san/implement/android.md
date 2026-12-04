# Dev — Implement — tai-san (Android)

| | |
|--|--|
| Feature | `tai-san` |
| Title | [Mobile] Tài sản — hub `#sc-tai-san` |
| Role | `dev` · `/agent-dev-android` |
| status | **done** |
| taskId | `task_6dccec7a` |
| writtenAt | `2026-11-19T20:35:00.000+07:00` |
| skillVersion | `2026.11.18.1` |
| peer | cite `AssetHub` · **cấm** overwrite |

## Decisions

- changeScope=`new_page` · hub RO · formPattern N/A
- New package `presentation/feature/taisan/*` · testTag `sc-tai-san`
- Route `tai-san` · deep link `/tai-san` alias `/asset` · `AppDeepLinkTarget.TaiSan`
- Entry: TrangChu wallet + TileAsset → navigate `tai-san` · guestGate · no GET guest
- API-01..03 reuse existing use cases · Hilt VM
- GAP-F-TS-01/02: walletTitle / `—` · walletSub Live count fmt · **cấm** «32»
- 5 tiles + pending → toast sibling · rowGis → `ban-do`
- Step 4b **N/A** · BFF proxy sẵn · **cấm** invent asset-hub / ERP / mfeStdUrl
- Peer `asset-hub` composable giữ nguyên

## Files

| Path | Note |
|------|------|
| `.../feature/taisan/TaiSanScreen.kt` | Compose hub |
| `.../feature/taisan/TaiSanViewModel.kt` | load + toast + gis |
| `.../feature/taisan/TaiSanUiState.kt` | state + copy |
| `.../navigation/MainTabScreen.kt` | route + pending |
| `.../navigation/FeatureDeepLink.kt` | TaiSan target |
| `.../navigation/AppNavHost.kt` · `app/MainActivity.kt` | deep link plumb |
| `.../feature/trangchu/*` | onOpenTaiSan |
| `.../copy/LinmCopy.kt` | `taiSan.*` keys |

## VERIFY

| Gate | Result |
|------|--------|
| `./gradlew :app:assembleDebug` | PASS |
| BFF `dotnet build` | PASS (Step 4b N/A) |

## Debt / OUT

- Sibling packs toast đến khi pending_confirm ship
- **Cấm** e2e @ Dev · queued QA
