# Dev — Implement Android — cuc-tuan

> Status: **done** · task `task_35356a78` · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review`  
> skillVersion: 2026.11.18.1 · contentHash: sha256:9bf5f86868e49295f0707b3a3c2ed5b0aa7550f700a8afd3a64298218da414fa

| | |
|--|--|
| Feature | `cuc-tuan` |
| Path | `presentation/feature/cuctuan/*` |
| Route | `/cuc/tuan` · `#sc-cuc-tuan` · `data-testid=cuc-tuan` |
| Dest | assembleDebug (W0–W3) |
| API | none · BFF none · Step 4b N/A |

## Done

- Hub parity LOOKUP + 2 `LinmHubTile` (`tile-road` / `tile-inspect`) · same nav sibling lists
- Parent `CucDbvn.RowPatrol` → navigate `cuc-tuan` · DELTA toast→nav
- Deep link `/cuc/tuan` · `AppDeepLinkTarget.CucTuan` · auth gate · loginNextPath
- Build: `./gradlew :app:assembleDebug` **PASS**
- UI review: LAY-PAT · PH-HUB · TILE-ROAD · TILE-INSPECT · **cấm** tile 3+ · invent API · mfeStdUrl

## Files

- `CucTuanScreen.kt` · `CucTuanViewModel.kt` · `CucTuanUiState.kt`
- Wire: `CucDbvnViewModel` · `CucDbvnScreen` · `MainTabScreen` · `FeatureDeepLink` · `MainActivity` · `AppNavHost`

## Debt

- Twin `hoat-dong-tuan` pending_confirm (cấm auto start / fork)

## Gates

| Gate | Result |
|------|--------|
| assembleDebug | PASS |
| BFF write | N/A (none) · `dotnet build` Mobile.Bff PASS (gate) |
