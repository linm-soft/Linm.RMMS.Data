# Dev — Implement — toi-thiet-bi (iOS)

> Status: **done** · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review`  
> task `task_0d8e95f0` · **T-IOS-TTB**

| Feature | `toi-thiet-bi` |
| Tree | `Presentation/Features/MeDevices` · push từ `toi` `#meDevices` |
| dest | **iPhone 17 Pro** **BUILD SUCCEEDED** |
| xcodegen | **PASS** |
| Kit | `LinmTopBar` · card surface · badge current · confirm overlay · `LinmToast` · **cấm** raw UIAlert |
| mfeStdUrl | — (**cấm**) |

## Layers

| Presentation | `MeDevicesView` · `MeDevicesViewModel` · `MeDevicesUiState` · `AppRouter` `showMeDevicesFromMe` |
| Domain | `FetchDeviceSessionsUseCase` · `RevokeDeviceSessionUseCase` · reuse `LogoutUseCase` (revoke current) |
| Data | **API-01** GET `auth/sessions` · **API-02** POST `auth/sessions/{deviceId}/revoke` `{}` · Bearer + `X-Device-Id` · label fallback «Thiết bị» · **cấm** ERP.* / invent devices |

## IA / zones

- S-TTB-01 · DES-MOB-DEVICES · ME-DEVICES · `#sc-toi-thiet-bi` · `data-field=device`
- e2e: `btn-back` · `devicesHint` · `device-row` · `btn-device-logout` · `btn-confirm-ok` / `btn-confirm-cancel` · `meDevicesConfirm`
- Fields: label · isCurrent badge · signedInAt / lastSeenAt `dd/MM/yyyy HH:mm` · OUT ipAddress / revoke-all UI
- Revoke other → toast OK → refresh · revoke current → reuse login-logout

## VERIFY GATE

`xcodegen generate` + `xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build` **PASS**.  
BFF `dotnet build` **PASS** · Step 4b **SKIP** (T-BE n/a · AuthSessions live).

## Debt

- none (DoD dual e2e ids aligned this turn)

## Notes

changeScope=`new_page` · packKind=`list` · formPattern N/A · e2eQa queued `/agent-qa*` only · **cấm** e2e Dev.
