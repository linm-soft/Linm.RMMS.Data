# Dev — Implement Android — cuc-atgt

> Status: **done** · task `task_cecead0a` · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review`  
> skillVersion: 2026.11.18.1 · contentHash: sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1

| | |
|--|--|
| Feature | `cuc-atgt` |
| Path | `presentation/feature/cucatgt/*` |
| Route | `/cuc/atgt` · `#sc-cuc-atgt` · `testTag=sc-cuc-atgt` |
| Dest | emulator · assembleDebug |
| API | none · BFF none · Step 4b N/A |

## Done

- Hub static LOOKUP: `safetyTitle` · 2 PlaceholderRow + pending · hero `bg_safety_hq`
- Row tap no-op · **cấm** invent NavLink / Safety* API
- Parent `CucDbvn.RowSafety` → `cuc-atgt` · auth gate `next=/cuc/atgt`
- Deep link `AppDeepLinkTarget.CucAtgt` · `?focus=safetyReport|safetyResult`
- Build: `./gradlew :app:assembleDebug` **PASS**
- UI review: LAY-ATGT · PH-HUB · shield trailing · **cấm** mfeStdUrl · gộp twin

## Files

- `CucAtgtScreen.kt` · `CucAtgtViewModel.kt` · `CucAtgtUiState.kt`
- Drawable: `res/drawable/bg_safety_hq.jpg`
- Wire: `CucDbvnViewModel` · `CucDbvnScreen` · `MainTabScreen` · `FeatureDeepLink` · `AppNavHost` · `MainActivity`

## Debt

- Twin `hoat-dong-atgt` pending_confirm
- listDeferred do-not-mount

## Gates

| Gate | Result |
|------|--------|
| assembleDebug | PASS |
| BFF write | N/A · Mobile.Bff `dotnet build` PASS (gate) |
