# Dev — Implement iOS — toi-doi-mat-khau

> Status: **done** · task `task_da0a8654` · skillVersion `2026.11.18.1`  
> VERIFY GATE: `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** · **PASS**

| | |
|--|--|
| Feature | `toi-doi-mat-khau` |
| Title | [Mobile iOS] Đổi mật khẩu |
| Role | `dev` · `/agent-dev-ios` |
| changeScope | `new_page` · sheet ME-PASSWORD |
| Route | `/toi/doi-mat-khau` · parent `toi` `#mePassword` |
| API | `POST auth/change-password` `{ currentPassword, newPassword }` |
| Step 4b | **SKIP** (Auth live · T-BE n/a) |

## Delivered

| Gap | Resolution |
|-----|------------|
| GAP-MOB-TDMK-NAV-01 | `FeatureDeepLink` `doi-mat-khau` → `MeAction.changePassword` · `AppRouter` `showChangePasswordFromMe` · Me `#mePassword` |
| GAP-MOB-TDMK-SCR-01 | `ChangePasswordView` `#passwordSheet` · 3 `LinmSecureTextField` + rules + primary |
| GAP-MOB-TDMK-POST-01 | `ChangePasswordUseCase` → `AuthRepository.changePassword` · confirm **local only** |
| GAP-MOB-TDMK-POLICY-01 | ≥6 + digit + match · idle/ok/bad rule rows |
| GAP-MOB-TDMK-LEAVE-01 | Dirty → `#leave-modal` DES copy · **cấm** UIAlert |
| GAP-MOB-TDMK-PEER-01 | MeProfile **không** chứa pwd · owner = ChangePassword |
| GAP-MOB-TDMK-OFF-01 | Offline → `pwd.error.offline` · no queue |

## Files

- `Presentation/Features/ChangePassword/ChangePasswordView.swift`
- `Presentation/Features/ChangePassword/ChangePasswordViewModel.swift`
- `Presentation/Features/ChangePassword/ChangePasswordUiState.swift`
- `Domain/UseCases/ChangePasswordUseCase.swift`
- `Data/Repositories/AuthRepositoryImpl.swift` · `Data/Dto/AuthDto.swift`
- `App/AppRouter.swift` · `App/FeatureDeepLink.swift` · `App/AppContainer.swift`
- `Presentation/Shared/LinmCopy.swift` (`pwd.*` · leave DES)

## Behavior

1. Entry: Me row `mePassword` / deep link `/toi/doi-mat-khau`
2. Policy live; CTA gated by `canSubmit`; busy = `isSaving`
3. 200 → toast `pwd.toast.ok` · session Bearer **giữ** · pop → `/toi`
4. Invalid credentials → logout local + toast loggedOut
5. `showPass` = kit toggle trong `LinmSecureTextField` (không T-KIT mới)

## OUT

- confirm wire · GET load · forgot · invent `doi-mat-khau` API · mfeStdUrl · ERP.*

## Build

```
xcodegen generate
xcodebuild -project LinmRmms.xcodeproj -scheme LinmRmms \
  -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build
→ PASS (warnings unrelated · GisMap / PatrolCheckIn)
```
