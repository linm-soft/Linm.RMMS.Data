# Dev — Implement iOS — toi-cap-nhat

> Status: **done** · task `task_b2919bd8` · skillVersion `2026.11.18.1`  
> VERIFY GATE: `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** · **PASS**

| | |
|--|--|
| Feature | `toi-cap-nhat` |
| Title | [Mobile iOS] Cập nhật thông tin |
| Role | `dev` · `/agent-dev-ios` |
| changeScope | `new_page` · sheet ME-INFO |
| Route | `/toi/cap-nhat` · parent `toi` `#meInfo` · `#infoSheet` |
| API | GET/PUT `auth/profile` · PUT `integration/users/me/profile` (404 OK) |
| Step 4b | **SKIP** (BFF live · T-BE n/a · T-BFF reuse) |

## Delivered

| Task | Resolution |
|------|------------|
| T-TCN-IOS-01 | `MeProfileView` `#infoSheet` · TopBar · 3 `LinmTextField` · entry `#meInfo` · GET hydrate · VAL-01/02 · KIT-01 |
| T-TCN-IOS-02 | dual PUT Auth hard + RMMS 404 OK · busy «Đang lưu…» · toastOk → `/toi` · OFF-01 · formError |
| T-TCN-IOS-03 | dirty leave `#leave-modal` DES copy · **cấm** UIAlert · Ở lại / Rời đi |

## Files

- `Presentation/Features/MeProfile/MeProfileView.swift`
- `Presentation/Features/MeProfile/MeProfileViewModel.swift`
- `Presentation/Features/MeProfile/MeProfileUiState.swift`
- `Domain/UseCases/FetchProfileUseCase.swift` · `UpdateProfileUseCase.swift`
- `Data/Repositories/AuthRepositoryImpl.swift` · `Data/Dto/AuthDto.swift`
- `App/AppRouter.swift` · `App/FeatureDeepLink.swift` (`cap-nhat` → `.updateInfo`)
- `Presentation/Features/Me/MeView.swift` (`#meInfo`)
- `Presentation/Shared/LinmCopy.swift` (`me.profile.*` · leave DES align)

## Behavior

1. Entry: Me row `meInfo` / deep link `/toi/cap-nhat` → push ME-INFO
2. Appear = GET `auth/profile` hydrate · baseline dirty tracking
3. Save = PUT auth (hard) then RMMS me/profile (404 OK) · offline block
4. Success toast «Đã cập nhật thông tin» · pop → `/toi` · refresh Me
5. Dirty back → leave modal DES · peer surface = MeProfile only (**không** invent CapNhatThongTin)

## OUT

- invent `cap-nhat` API · `users/{id}` · password · avatar · sessions · mfeStdUrl · ERP.*

## Build

```
xcodegen generate
xcodebuild -scheme LinmRmms \
  -destination 'platform=iOS Simulator,id=BEAC907F-A888-48ED-A8DD-CC4BEDADAD0D' build
→ ** BUILD SUCCEEDED **
```
