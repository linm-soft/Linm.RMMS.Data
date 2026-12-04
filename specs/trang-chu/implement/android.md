# Dev — Implement Android — trang-chu

| Field | Value |
|-------|-------|
| feature | `trang-chu` |
| role | `dev` · `/agent-dev-android` |
| status | **done** |
| packKind | `hub` |
| changeScope | `new_page` |
| taskId | `task_d85871fd` |
| updatedAt | `2026-11-18T12:20:00.000Z` |

## Delivered

| Item | Path / note |
|------|-------------|
| Feature | `presentation/feature/trangchu/` · `TrangChuScreen` · `TrangChuViewModel` · `TrangChuUiState` |
| Shell tab | `MainTabScreen` `composable("home")` → `TrangChuScreen` (peer `home/*` giữ) |
| Deep link | `FeatureDeepLink` · `AppDeepLinkTarget.Home` · `/trang-chu` · `/trangchu` |
| Copy | `LinmCopy` `trangChu.*` |
| Guest sheets | reuse `HomeFaqScreen` / `HomePrivacyScreen` |

## Zones

| Zone | Native |
|------|--------|
| HM-00 | `LinmHeroTools` · `LinmStatusCapsule` (`orgSignal`) · who |
| HM-01 | `activeView` → toast **Chọn vai trò** |
| HM-02 | `LinmQuickActions` · roleCaps → toast |
| LAY-SUP | 2 supervise cards → toast |
| HM-03/04 | `LinmSectionLabel` + `LinmHomeGrid` · roleCaps → toast |
| HM-05 | `LinmWalletCard` live · fail «—» |
| HM-06 | guest FAQ / brand / login / privacy |
| DES-MOB-TABBAR | shell · ẩn guest |

## APIs

Same API-01…04 via Retrofit `ApiService` / use cases (profile · notification/overview · road-routes/search · asset-types).

## Build

| Gate | Result |
|------|--------|
| `./gradlew :app:assembleDebug` | **PASS** |
| BFF `dotnet build` | **PASS** (no BFF Write · Step 4b N/A) |

## Debt

- Signal 3 kit cases · offline → `Yeu` (4th tier kit debt)
- roleCaps = `ViewRole` heuristic
- Sibling toast only · QA e2e queued

## Version meta

skillId=agent-dev-android · skillVersion=2026.11.18.1 · schemaVersion=1 · status=done · versionGate=ok
