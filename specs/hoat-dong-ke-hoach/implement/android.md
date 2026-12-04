# Dev — Implement Android — hoat-dong-ke-hoach

> Status: **done** · task `task_65a43ab0` · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review`  
> skillVersion: 2026.11.15.2 · contentHash: sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9

| | |
|--|--|
| Feature | `hoat-dong-ke-hoach` |
| Path | `presentation/feature/hoatdongkehoach/*` |
| Route | `/hoat-dong/ke-hoach` · `#sc-hoat-dong-ke-hoach` · `testTag=sc-hoat-dong-ke-hoach` |
| Dest | assembleDebug |
| API | none · BFF none · Step 4b N/A |

## Done

- Hub static LOOKUP: planTitle · planInfo HubRow · 4 zone accordion (zone1 default open) · 12 PlaceholderRow kids no-op + pendingCopy
- Parent `HoatDong.rowPlan` → navigate `hoat-dong-ke-hoach` · DELTA toast→nav
- planInfo → toast sibling `hoat-dong-ke-hoach-thong-tin` (pending_confirm)
- Deep link `/hoat-dong/ke-hoach` · optional `?focus=` · MainActivity / AppNavHost / MainTabScreen wire
- Twin cite `cuc-ke-hoach` · **cấm** overwrite CucKeHoach
- Build: `./gradlew :app:assembleDebug` **PASS**
- **cấm** invent kid BY-URL · **cấm** mfeStdUrl · **cấm** ERP.*

## Files

- `HoatDongKeHoachScreen.kt` · `HoatDongKeHoachViewModel.kt` · `HoatDongKeHoachUiState.kt`
- Wire: `HoatDongViewModel` · `HoatDongScreen` · `FeatureDeepLink` · `MainActivity` · `AppNavHost` · `MainTabScreen`

## Debt

- Sibling `hoat-dong-ke-hoach-thong-tin` pending_confirm · planInfo toast only
- 12 kid screens placeholder (by design)

## Gates

| Gate | Result |
|------|--------|
| assembleDebug | PASS |
| BFF write | N/A (none) · `dotnet build` Mobile.Bff PASS (gate) |
