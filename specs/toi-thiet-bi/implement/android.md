# Dev — Implement — toi-thiet-bi (Android)

> Status: **done** · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review`  
> task `task_0d8e95f0` · **T-AND-TTB**

| Feature | `toi-thiet-bi` |
| Tree | `presentation/feature/medevices` · nav `me-devices` từ `toi` |
| assembleDebug | **PASS** (`./gradlew :app:assembleDebug`) |
| Kit | `LinmTopBar` · card · badge · confirm overlay · `LoginToastHub` / `LinmBannerKind` · **cấm** raw AlertDialog |
| mfeStdUrl | — (**cấm**) |

## Layers

| Presentation | `MeDevicesScreen` · `MeDevicesViewModel` · `MeDevicesUiState` · `MainTabScreen` `ProfileStack` route `me-devices` |
| Domain | `AuthRepository.fetchDeviceSessions` / `revokeDeviceSession` · reuse `LogoutUseCase` (revoke current) |
| Data | **API-01** GET `auth/sessions` · **API-02** POST `auth/sessions/{deviceId}/revoke` · `X-Device-Id` · label fallback «Thiết bị» · **cấm** ERP.* |

## IA / zones

- S-TTB-01 · DES-MOB-DEVICES · ME-DEVICES · `#sc-toi-thiet-bi` · `data-field=device`
- e2e testTag: `btn-back` · `devicesHint` · `device-row` · `btn-device-logout` · `btn-confirm-ok` / `btn-confirm-cancel` · `meDevicesConfirm`
- Fields dual iOS · OUT ipAddress / revoke-all UI · filter/export none

## VERIFY GATE

`./gradlew :app:assembleDebug` **PASS**.  
BFF `dotnet build` **PASS** · Step 4b **SKIP**.

## Debt

- none

## Notes

changeScope=`new_page` · packKind=`list` · e2eQa queued QA only · **cấm** e2e Dev.
