# Dev — Implement Android — hoat-dong

> Status: **done** · task `task_3617ebb5` · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review`  
> skillVersion: 2026.11.18.1 · contentHash: sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d

| | |
|--|--|
| Feature | `hoat-dong` |
| Path | `presentation/feature/hoatdong/*` |
| Route | `/hoat-dong` · `#sc-hoat-dong` · `data-testid=activity-home` |
| API | none · BFF none · Step 4b N/A |

## Done

- Dual parity iOS: LOOKUP L1/L2 · ImageHero decorative (≠ OSM) · HubRow×6 · **cấm** viewChip / asset row / AlertDialog
- Deep link `/hoat-dong` · guest → login `next=/cuc/dbvn` · auth → `hoat-dong` composable
- 6 rows toast sibling pending_confirm · navBack → trang-chu
- Build: `./gradlew :app:assembleDebug` **PASS**
- **cấm** mfeStdUrl / yarn start:std

## Files

- `HoatDongScreen.kt` · `HoatDongViewModel.kt` · `HoatDongUiState.kt`
- Wire: `FeatureDeepLink` · `MainActivity` · `AppNavHost` · `MainTabScreen`

## Debt

- Hero gradient (asset `bg-home-hq` chưa) — map:none OK
- 6 siblings pending_confirm · toast only

## Gates

| Gate | Result |
|------|--------|
| assembleDebug | PASS |
| BFF write | N/A (none) · `dotnet build` Mobile.Bff PASS (gate) |
