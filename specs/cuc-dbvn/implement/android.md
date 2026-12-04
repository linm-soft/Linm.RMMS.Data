# Dev — Implement Android — cuc-dbvn

> Status: **done** · task `task_a682b56b` · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review`  
> skillVersion: 2026.11.15.2 · contentHash: sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54

| | |
|--|--|
| Feature | `cuc-dbvn` |
| Path | `presentation/feature/cucdbvn/*` |
| Route | `/cuc/dbvn` · `#sc-cuc-dbvn` · `data-testid=cuc-home` |
| Dest | assembleDebug · Pixel_2 (run QA) |
| API | none · BFF none · Step 4b N/A |

## Done

- Hub Compose: dual title · hero gradient · 6 LinmListRow · viewChip optional
- Parent `Cuc.DoorWork` → navigate `cuc-dbvn` (auth gate)
- Deep link `AppDeepLinkTarget.CucDbvn` · loginNextPath consume
- Sibling rows → toast · viewChip → Me tab
- Build: `./gradlew :app:assembleDebug` **PASS**
- UI review frame 412×915 Must=0 · no watermark/Gói

## Files

- `CucDbvnScreen.kt` · `CucDbvnViewModel.kt` · `CucDbvnUiState.kt`
- Wire: `CucViewModel`/`CucScreen` · `MainTabScreen` · `FeatureDeepLink` · `MainActivity` · `AppNavHost` · `SessionState`

## Debt

- Hero gradient (no `bg-home-hq` drawable) · 6 siblings pending_confirm

## Gates

| Gate | Result |
|------|--------|
| assembleDebug | PASS |
| BFF write | N/A · Mobile.Bff `dotnet build` PASS |
