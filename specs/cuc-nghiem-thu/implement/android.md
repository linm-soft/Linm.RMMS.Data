# Dev — Implement Android — cuc-nghiem-thu

> Status: **done** · task `task_605be44a` · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review`  
> skillVersion: 2026.11.18.1 · contentHash: sha256:a7c3e91f2b84d6e05f1a9c8b7d4e6f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e

| | |
|--|--|
| Feature | `cuc-nghiem-thu` |
| Path | `presentation/feature/cucnghiemthu/*` |
| Route | `/cuc/nghiem-thu` · `#sc-cuc-nghiem-thu` · `data-testid=cuc-nghiem-thu` |
| Dest | assembleDebug (W0–W3) |
| API | none · BFF none · Step 4b N/A |

## Done

- Hub parity LOOKUP + tileAccept `LinmHubTile` live + tilePay placeholder pending · toast only
- Parent `CucDbvn.onOpenAccept` → navigate `cuc-nghiem-thu` · DELTA list→hub
- Deep link `/cuc/nghiem-thu` · `AppDeepLinkTarget.CucNghiemThu(focus)` · auth gate · loginNextPath
- Build: `./gradlew :app:assembleDebug` **PASS**
- UI review: LAY-NT · PH-HUB · 1 live + 1 placeholder · **cấm** invent API · mfeStdUrl · gộp list/detail

## Files

- `CucNghiemThuScreen.kt` · `CucNghiemThuViewModel.kt` · `CucNghiemThuUiState.kt`
- Wire: `CucDbvnViewModel` · `MainTabScreen` · `FeatureDeepLink` · `MainActivity` · `AppNavHost`

## Debt

- Twin `hoat-dong-nghiem-thu` pending_confirm (cấm auto start / fork)
- Pay / PhPay deferred (placeholder intentional)

## Gates

| Gate | Result |
|------|--------|
| assembleDebug | PASS |
| BFF write | N/A (none) · `dotnet build` Mobile.Bff PASS (gate) |
