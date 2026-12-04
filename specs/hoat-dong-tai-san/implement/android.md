# Dev — Implement Android — hoat-dong-tai-san

> Status: **done** · task `task_f3b0a225` · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review`  
> skillVersion: 2026.11.15.2 · contentHash: sha256:1ae47497f0bec42c3dc5e4eb2720e473515e3e3bbf023683ab1e0bc553fcfdec

| | |
|--|--|
| Feature | `hoat-dong-tai-san` |
| Path | `presentation/feature/hoatdongtaisan/*` |
| Route | `hoat-dong-tai-san` · deep link `/hoat-dong/tai-san` · `#sc-hoat-dong-tai-san` |
| Dest | assembleDebug |
| API | none · BFF none · Step 4b N/A |

## Done

- Hub static LOOKUP dual parity: title · 6 HubTile placeholder · pendingCopy · CTA search
- CTA → `cuc-tai-san-tra-cuu` (twin share · wire only) · tile tap toast · **cấm** invent tile routes
- Deep link `AppDeepLinkTarget.HoatDongTaiSan` · optional `?focus=` · auth loginNext
- Nest under `hoat-dong` nav stack · **cấm** gộp AssetHub / CucTaiSan / overwrite peer
- GAP-LAY-HUB-7: **không** row Tài sản trên hoat-dong root
- Build: `./gradlew :app:assembleDebug` **PASS** · BFF `dotnet build` **PASS**
- mfeStdUrl —

## Files

- `HoatDongTaiSanScreen.kt` · `HoatDongTaiSanViewModel.kt` · `HoatDongTaiSanUiState.kt`
- Wire: `FeatureDeepLink` · `MainActivity` · `AppNavHost` · `MainTabScreen`

## Debt

- Sibling `hoat-dong-tai-san-tra-cuu` pending_confirm
- 6 tile product screens placeholder
- Deep-link entry only (no parent list row)

## Gates

| Gate | Result |
|------|--------|
| assembleDebug | PASS |
| BFF write | N/A (none) · Mobile.Bff `dotnet build` PASS |
