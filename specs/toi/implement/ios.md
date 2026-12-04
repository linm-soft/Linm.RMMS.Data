# Dev — Implement — toi (iOS)

> Status: **done** · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review`  
> task `task_b65b9008` · T-IOS-TOI

| Feature | `toi` |
| Tree | Me-align `Presentation/Features/Me` (= S-TOI-01 hub · **cấm** sibling screens) |
| dest | **iPhone 17 Pro Max** **BUILD SUCCEEDED** · family `1` (iPad N/A) |
| xcodegen | **PASS** |
| Kit | `LinmLargeTitle` · `LinmNetSignalMark` · `LinmListRow` (leading 30 · chevron · badge) · `LinmPrimaryButton` · `LinmSectionLabel` · `LinmBusyOverlay` · `LinmToast` · shell `LinmTabBar` |
| mfeStdUrl | — (**cấm**) |

## Layers

| Presentation | `MeView` · `MeViewModel` · `MeUiState` · `AppRouter` tab `.me` → `/toi` |
| Domain | reuse `FetchProfileUseCase` · `LogoutUseCase` · `ViewRoleStore` · `FetchOfflineQueueCountUseCase` |
| Data | **API-01** GET `auth/profile` · logout **reuse** POST `auth/logout` (login-logout) · **cấm** invent API / ERP.* |

## IA / zones

- S-TOI-01 · DES-MOB-ME · `#meRoot` · `#meProfile` · `#orgSignal` (companyId + signal) · `displayName` · `activeView` · `data-field=views` · `#meOffline` · `#meNotify` · `#meFeedback`…`#meLogout` · guest `#meLoginCta`
- Layout: LargeTitle → hero (pill + name) → guest CTA / view tiles → sync rows → account rows
- Removed list-row `#meSignal` (signal OS path only in `#orgSignal` · **không** tap)
- Guest: `Khách` + `LinmPrimaryButton` Đăng nhập · ẩn staff rows/views
- Logout confirm title `Đăng xuất?` · body reuse · toast `Đã đăng xuất`
- Sibling rows **nav only** · **cấm** implement sibling packs

## VERIFY GATE

`xcodegen generate` + `xcodebuild` dest **iPhone 17 Pro Max** **PASS**.  
BFF `dotnet build` **PASS** (no BFF/service Write this turn · Step 4b **SKIP**).

## Debt

- Kit `LinmSignalQuality` = Tốt/TB/Yếu only — **chưa** grade `Mất mạng` (cấm T-KIT mới trong pack)
- `LinmStatusCapsule` not used as named control — capsule styling inline (same visual)
- Peer slug `me` kept separate · tree folder name remains `Me`

## Notes

changeScope=`new_page` · packKind=`shell` · formPattern N/A · e2eQa queued QA only.
