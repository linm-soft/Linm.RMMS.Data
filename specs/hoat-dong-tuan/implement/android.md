# Dev — Implement Android — hoat-dong-tuan

> Status: **done** · task `task_b7e30d59` · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review`  
> skillVersion: 2026.11.18.1 · contentHash: sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4

| | |
|--|--|
| Feature | `hoat-dong-tuan` |
| Path | `presentation/feature/hoatdongtuan/*` |
| Route | `/hoat-dong/tuan` · `#sc-hoat-dong-tuan` · `data-testid=hoat-dong-tuan` |
| Dest | emulator · assembleDebug |
| API | none · BFF none · Step 4b N/A |

## Done

- Hub static LOOKUP parity iOS · 2 HubTile · `tile-road` / `tile-inspect`
- Parent `HoatDong.RowPatrol` → navigate `hoat-dong-tuan` · DELTA toast→nav
- Tiles → twin share `cuc-tuan-tuan-duong` / `cuc-tuan-tuan-kiem` (sibling pending_confirm · **cấm** auto start)
- Deep link `/hoat-dong/tuan` · auth gate · loginNextPath · nested under `hoat-dong`
- Twin share PatrolActivityPage layout · **cấm** overwrite CucTuan*
- Build: `./gradlew assembleDebug` **PASS**
- UI review: LAY-PAT · PH-HUB · DES-MOB-HDTU-HUB · **cấm** tile 3+ · invent API · mfeStdUrl

## Files

- `HoatDongTuanScreen.kt` · `HoatDongTuanViewModel.kt` · `HoatDongTuanUiState.kt`
- Wire: `HoatDongScreen`/`HoatDongViewModel` · `MainTabScreen` · `FeatureDeepLink` · `MainActivity` · `AppNavHost`

## Debt

- Sibling list features pending_confirm (nav stub via twin share · **cấm** auto start)

## Gates

| Gate | Result |
|------|--------|
| assembleDebug | PASS |
| BFF write | N/A (none) · `dotnet build` Mobile.Bff PASS (gate) |
