# Dev — Implement Android — cuc-tai-san

> Status: **done** · task `task_9073ef7a` · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review`  
> skillVersion: 2026.11.15.2 · contentHash: sha256:e93c26e19ebb542308071a73262c85284bfaa2b5fb92bfc8cb4ba9b1a10e2522

| | |
|--|--|
| Feature | `cuc-tai-san` |
| Path | `presentation/feature/cuctaisan/*` |
| Route | `/cuc/tai-san` · `#sc-cuc-tai-san` · `testTag=sc-cuc-tai-san` |
| Dest | emulator · assembleDebug |
| API | none · BFF none · Step 4b N/A |

## Done

- Hub static LOOKUP parity iOS: title · 6 placeholder tiles + pending · ATGT/Other sub · Search CTA → tra-cuu
- Tile tap → LoginToastHub info «Chưa có màn hình.» · **cấm** invent tile NavLink
- Deep link `AppDeepLinkTarget.CucTaiSan` · focus query · navigate cuc → dbvn → cuc-tai-san · auth gate
- **cấm** gộp AssetHubScreen / list-detail bodies
- Build: `./gradlew assembleDebug` **PASS** (jvm heap bumped 4g for multi-flavor OOM)

## Files

- `CucTaiSanScreen.kt` · `CucTaiSanViewModel.kt` · `CucTaiSanUiState.kt`
- Wire: `FeatureDeepLink` · `MainActivity` · `AppNavHost` · `MainTabScreen`

## Debt

- Twin `hoat-dong-tai-san` pending_confirm
- BringIntoView on focus scroll (id wired · Maestro ready)
- gradle.properties `-Xmx4096m` (was OOM at 2g)

## Gates

| Gate | Result |
|------|--------|
| assembleDebug | PASS |
| BFF write | N/A · Mobile.Bff `dotnet build` PASS |
