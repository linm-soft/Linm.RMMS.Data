# Dev — Implement — cuc (Android)

| Field | Value |
|-------|-------|
| feature | `cuc` |
| role | `dev` · `/agent-dev-android` |
| status | **done** |
| taskId | `task_1d911d50` |
| changeScope | `new_page` |
| packKind | `hub` |
| APIs | **none** |
| BFF | **none** · Step 4b N/A |
| mfeStdUrl | — (**cấm**) |
| updatedAt | `2026-11-18T15:35:00.000Z` |

## Code

| Path | Note |
|------|------|
| `presentation/feature/cuc/CucScreen.kt` | `#sc-cuc` · brand + map stage + 3 doors |
| `presentation/feature/cuc/CucViewModel.kt` | auth gate · sibling toast |
| `presentation/feature/cuc/CucUiState.kt` | LOOKUP static |
| `presentation/navigation/FeatureDeepLink.kt` | `AppDeepLinkTarget.Cuc` |
| `presentation/navigation/MainTabScreen.kt` | HomeStack `cuc` route |
| `app/MainActivity.kt` | `pendingCucDeepLink` |
| `data/local/SessionState.kt` | `loginNextPath` |
| `presentation/feature/me/Me*.kt` | pickView Cuc → open hub |
| `presentation/copy/LinmCopy.kt` | `cuc.toast.*` |

## DoD

| Gate | Result |
|------|--------|
| `./gradlew :app:assembleDebug` | **BUILD SUCCESSFUL** |
| Zone parity | same DES-MOB-CUC · BRAND · DOORS |
| Auth | guest info/work → `openLogin(nextPath)` |
| Sibling | toast · **cấm** body |
| WebView / OSM | **none** |
| e2e | **cấm** ở Dev |

## Debt

- Same siblings pending_confirm
- `Icons.Filled.AltRoute` deprecated warn → AutoMirrored later
- BFF unchanged (none trên slug) · `dotnet build` PASS verify

## Version meta

skillId=agent-dev-android · skillVersion=2026.11.15.2 · feature=cuc · contentHash=sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc
