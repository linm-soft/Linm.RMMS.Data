# Dev — Implement Android — toi-doi-mat-khau

> Status: **done** · task `task_da0a8654` · skillVersion `2026.11.18.1`  
> VERIFY GATE: `./gradlew :app:assembleDebug` · **PASS**

| | |
|--|--|
| Feature | `toi-doi-mat-khau` |
| Title | [Mobile Android] Đổi mật khẩu |
| Role | `dev` · `/agent-dev-android` |
| changeScope | `new_page` · sheet ME-PASSWORD |
| Route | `/toi/doi-mat-khau` · nav `change-password` · `#mePassword` |
| API | `POST auth/change-password` `{ currentPassword, newPassword }` |
| Step 4b | **SKIP** (Auth live · T-BE n/a) |

## Delivered

| Gap | Resolution |
|-----|------------|
| GAP-MOB-TDMK-NAV-01 | `FeatureDeepLink` → `MeDeepLinkTarget.ChangePassword` · `MainTabScreen` composable · Me `#mePassword` |
| GAP-MOB-TDMK-SCR-01 | `ChangePasswordScreen` `#passwordSheet` · 3 `LinmSecureTextField` + rules + primary |
| GAP-MOB-TDMK-POST-01 | `ChangePasswordUseCase` → `ApiService.changePassword` · confirm **local only** |
| GAP-MOB-TDMK-POLICY-01 | ≥6 + digit + match · idle/ok/bad |
| GAP-MOB-TDMK-LEAVE-01 | Dirty → `#leave-modal` DES copy · BackHandler |
| GAP-MOB-TDMK-PEER-01 | MeProfile **không** chứa pwd |
| GAP-MOB-TDMK-OFF-01 | Offline → `pwd.error.offline` · no queue |

## Files

- `presentation/feature/changepassword/ChangePasswordScreen.kt`
- `presentation/feature/changepassword/ChangePasswordViewModel.kt`
- `presentation/feature/changepassword/ChangePasswordUiState.kt`
- `domain/usecase/ChangePasswordUseCase.kt`
- `data/remote/ApiService.kt` · `AuthDto.kt` · `repository/AuthRepositoryImpl.kt`
- `presentation/navigation/MainTabScreen.kt` · `FeatureDeepLink.kt`
- `presentation/feature/me/MeScreen.kt`
- `presentation/copy/LinmCopy.kt` (`pwd.*` · leave DES)

## Behavior

1. Entry: Me `mePassword` / deep link `/toi/doi-mat-khau`
2. Policy live; CTA gated; busy = `isSaving`
3. 200 → toast `pwd.toast.ok` · session Bearer **giữ** · `popBackStack` → `/toi`
4. Invalid credentials → logout local + toast loggedOut
5. `showPass` = kit toggle trong `LinmSecureTextField`

## OUT

- confirm wire · GET load · forgot · invent API · mfeStdUrl · ERP.*

## Build

```
./gradlew :app:assembleDebug
→ BUILD SUCCESSFUL
```

## BFF (shared)

```
dotnet build …/RMMS.Mobile.Bff.csproj → PASS (0 warn / 0 err)
Auth rewrite: mobile-bff/api/v1/auth/* → web-bff (NuGet) · no local ChangePassword controller
```
