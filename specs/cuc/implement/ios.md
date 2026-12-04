# Dev — Implement — cuc (iOS)

| Field | Value |
|-------|-------|
| feature | `cuc` |
| role | `dev` · `/agent-dev-ios` |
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
| `Presentation/Features/Cuc/CucView.swift` | `#sc-cuc` · brand + map stage + 3 doors |
| `Presentation/Features/Cuc/CucViewModel.swift` | auth gate info/work · sibling toast |
| `Presentation/Features/Cuc/CucUiState.swift` | LOOKUP static |
| `App/AppRouter.swift` | `showCuc` · deep link `/cuc` |
| `App/FeatureDeepLink.swift` | `isCuc` · slug `cuc` → home |
| `App/SessionController.swift` | `loginNextPath` |
| `Presentation/Features/Me/MeViewModel.swift` | pickView `.cuc` → open Cuc |
| `Presentation/Shared/LinmCopy.swift` | `cuc.toast.*` |

## DoD

| Gate | Result |
|------|--------|
| `xcodegen generate` | PASS |
| `xcodebuild` dest **iPhone 17 Pro Max** (id `518BFF77…` OS 26.2) | **BUILD SUCCEEDED** |
| Zone parity | DES-MOB-CUC · BRAND · DOORS · LOOKUP bind |
| Auth | guest doorInfo/work → `openLogin(nextPath:)` · hot public |
| Sibling | toast slug · **cấm** body sibling |
| WebView / MapKit GIS | **none** |
| e2e | **cấm** ở Dev |

## Debt

- Sibling screens `cuc-thong-tin` · `cuc-dbvn` · `cuc-duong-day-nong` = pending_confirm
- Post-login navigate `loginNextPath` → sibling chưa ship (clear path on login)
- Family `1` · iPad build N/A (SA store family 1)

## Version meta

skillId=agent-dev-ios · skillVersion=2026.11.15.2 · feature=cuc · contentHash=sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc
