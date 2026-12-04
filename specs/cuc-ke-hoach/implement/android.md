# Dev — Implement Android — cuc-ke-hoach

> Status: **done** · task `task_aba2930f` · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review`  
> skillVersion: 2026.11.15.2 · contentHash: sha256:a62b41cdae3d7c811291017721778c2717abcb2a69eb05e804addd789fd89ca0

| | |
|--|--|
| Feature | `cuc-ke-hoach` |
| Path | `presentation/feature/cuckehoach/*` |
| Route | `/cuc/ke-hoach` · `#sc-cuc-ke-hoach` · `data-testid=cuc-ke-hoach` |
| Dest | emulator · family phone |
| API | none · BFF none · Step 4b N/A |

## Done

- Hub static LOOKUP: planTitle · planInfo HubRow · 4 zone accordion (zone1 default open) · 12 PlaceholderRow kids no-op + pendingCopy
- Parent `CucDbvn.rowPlan` → navigate `cuc-ke-hoach` (auth gate `next=/cuc/ke-hoach`) · DELTA toast→nav
- planInfo → `cuc-ke-hoach-thong-tin`
- Deep link `/cuc/ke-hoach` · optional `?focus=` · loginNextPath consume
- Build: `./gradlew :app:assembleDebug` **PASS**
- UI review frame 412×915 Must=0 · **cấm** invent kid BY-URL / mfeStdUrl

## Files

- `CucKeHoachScreen.kt` · `CucKeHoachViewModel.kt` · `CucKeHoachUiState.kt`
- Wire: `CucDbvnViewModel` · `CucDbvnScreen` · `FeatureDeepLink` · `MainActivity` · `AppNavHost` · `MainTabScreen`

## Debt

- Twin `hoat-dong-ke-hoach` pending_confirm
- Kid scroll-into-view soft (zone open + testTag ready · Maestro)

## Gates

| Gate | Result |
|------|--------|
| assembleDebug | PASS |
| BFF write | N/A (none) · `dotnet build` Mobile.Bff PASS (gate) |
