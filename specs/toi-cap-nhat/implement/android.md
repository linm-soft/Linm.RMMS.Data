# Dev — Implement Android — toi-cap-nhat

> Status: **done** · task `task_b2919bd8` · skillVersion `2026.11.18.1`  
> VERIFY GATE: `./gradlew :app:assembleDebug` · **PASS**

| | |
|--|--|
| Feature | `toi-cap-nhat` |
| Title | [Mobile Android] Cập nhật thông tin |
| Role | `dev` · `/agent-dev-android` |
| changeScope | `new_page` · sheet ME-INFO |
| Route | `/toi/cap-nhat` · parent `toi` `#meInfo` · `#infoSheet` |
| API | GET/PUT `auth/profile` · PUT `integration/users/me/profile` (404 OK) |
| Step 4b | **SKIP** (BFF live · T-BE n/a · T-BFF reuse) |

## Delivered

| Task | Resolution |
|------|------------|
| T-TCN-AND-01 | `MeProfileScreen` `#infoSheet` · TopBar · 3 `LinmTextField` · entry `#meInfo` · GET hydrate · VAL · KIT |
| T-TCN-AND-02 | dual PUT Auth hard + RMMS 404 OK · busy · toastOk → `/toi` · OFF-01 · formError |
| T-TCN-AND-03 | dirty leave `#leave-modal` DES copy · **cấm** system AlertDialog · Ở lại / Rời đi |

## Files

- `presentation/feature/meprofile/MeProfileScreen.kt`
- `presentation/feature/meprofile/MeProfileViewModel.kt`
- `presentation/feature/meprofile/MeProfileUiState.kt`
- `domain/usecase/FetchProfileUseCase.kt` · `UpdateProfileUseCase.kt`
- `data/repository/AuthRepositoryImpl.kt` · `data/remote/ApiService.kt` · `AuthDto.kt`
- `presentation/navigation/MainTabScreen.kt` · `FeatureDeepLink.kt` (`cap-nhat`)
- `presentation/feature/me/MeScreen.kt` (`meInfo`)
- `presentation/copy/LinmCopy.kt` (`me.profile.*` · leave DES align)

## Behavior

1. Entry: Me row `meInfo` / deep link → route `me-profile`
2. Appear = GET hydrate · baseline dirty
3. Save = PUT auth then RMMS (404 OK) · offline block
4. Success toast · pop → Me · `MeIntent.Appear` refresh
5. Dirty back / system back → leave modal DES · surface = MeProfile only

## OUT

- invent CapNhat API · password · avatar · mfeStdUrl · ERP.* · AlertDialog system

## Build

```
./gradlew :app:assembleDebug
→ PASS (exit 0)
```
