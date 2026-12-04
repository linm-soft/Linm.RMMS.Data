# Dev — Implement — toi (Android)

> Status: **done** · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review`  
> task `task_b65b9008` · T-AND-TOI

| Feature | `toi` |
| Tree | Me-align `presentation/feature/me` (= S-TOI-01 hub · dual parity iOS) |
| dest | `assembleDebug` **BUILD SUCCESSFUL** · AVD Pixel_2 (run) |
| Kit | same dual: `LinmLargeTitle` · `LinmNetSignalMark` · `LinmListRow` · `LinmPrimaryButton` · `LinmSectionLabel` · `LinmBusyOverlay` |
| mfeStdUrl | — (**cấm**) |

## Layers

| Presentation | `MeScreen` · `MeViewModel` · `MeUiState` · `MainTabScreen` Me tab · deep link `/toi` |
| Domain | reuse `FetchProfileUseCase` · `LogoutUseCase` · `ViewRoleStore` · `FetchOfflineQueueCountUseCase` |
| Data | **API-01** GET `auth/profile` · logout **reuse** · **cấm** ERP.* / invent API |

## IA / zones

- Dual parity iOS: `#meRoot` · `#meProfile` · `#orgSignal` · `#meLoginCta` guest · rows `#meOffline`…`#meLogout`
- Removed `#meSignal` list row · signal in org pill only
- Copy dual: section sync/account · offlineSub `%d chờ` · logout title
- **Cấm** `Icons.Filled` wifi glyph trên signal mark · **cấm** tab Material Filled invent

## VERIFY GATE

`./gradlew :app:assembleDebug` **PASS**.  
BFF `dotnet build` **PASS** · Step 4b **SKIP**.

## Debt

- Same kit signal grade gap (`Mất mạng` not in `LinmSignalQuality`)
- Folder slug `me` (Me-align) — route/feature id = `toi`

## Notes

changeScope=`new_page` · packKind=`shell` · e2eQa queued `/agent-qa-mobile` only.
