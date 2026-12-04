# Dev — Implement iOS — trang-chu

| Field | Value |
|-------|-------|
| feature | `trang-chu` |
| role | `dev` · `/agent-dev-ios` |
| status | **done** |
| packKind | `hub` |
| changeScope | `new_page` |
| taskId | `task_d85871fd` |
| updatedAt | `2026-11-18T12:20:00.000Z` |

## Delivered

| Item | Path / note |
|------|-------------|
| Feature | `Presentation/Features/TrangChu/` · `TrangChuView` · `TrangChuViewModel` · `TrangChuUiState` |
| Shell tab | `AppRouter` `.home` → `TrangChuView` (peer `Home/*` giữ) |
| Deep link | `FeatureDeepLink` · `/trang-chu` · `/trangchu` → `AppTab.home` |
| Copy | `LinmCopy` `trangChu.*` |
| Guest sheets | reuse `HomeFaqView` / `HomePrivacyView` (static · no API) |

## Zones

| Zone | Native |
|------|--------|
| HM-00 | `LinmHeroTools` · `LinmStatusCapsule` (`orgSignal`) · who / skeleton |
| HM-01 | `activeView` chip → toast **Chọn vai trò** |
| HM-02 | `LinmQuickActions` (roleCaps `showPatrol`) → toast sibling |
| LAY-SUP | 2 cards GS tuần đường / tuần kiểm → toast |
| HM-03/04 | `LinmSectionLabel` + `LinmHomeGrid` · roleCaps filter → toast |
| HM-05 | `LinmWalletCard` live API-03+04 · fail «—» → toast sibling |
| HM-06 | guest FAQ / brand / login / privacy |
| DES-MOB-TABBAR | shell `LinmTabBar` · ẩn guest |

## APIs

| id | Path | Bind |
|----|------|------|
| API-01 | GET `auth/profile` | who + companyId |
| API-02 | GET `notification/overview` | notify badge |
| API-03 | GET `integration/road-routes/search` | wallet title |
| API-04 | GET `integration/asset-types` | wallet subtitle |

## Build

| Gate | Result |
|------|--------|
| `xcodegen generate` | **PASS** |
| `xcodebuild` · iPhone 17 Pro Max | **PASS** |
| BFF `dotnet build` | **PASS** (no BFF Write · Step 4b N/A) |

## Debt

- Kit `LinmSignalQuality` 3 cases · offline → `.yeu` (4th «Mất mạng» label = kit debt · T-KIT n/a)
- roleCaps = `ViewRole` heuristic (no `enabledViewCodes` on profile yet)
- Sibling = toast only · **cấm** start pending_confirm screens ở Dev

## Version meta

skillId=agent-dev-ios · skillVersion=2026.11.18.1 · schemaVersion=1 · status=done · versionGate=ok
