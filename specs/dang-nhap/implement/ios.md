# Dev — Implement — dang-nhap (iOS)

> Status: **done** · 2026-11-18T18:20:00.000Z · task `task_8e705c1c` · `/agent-dev-ios`  
> packKind: **shell** · changeScope: **new_page** · autoApprove: ON · e2eQa: queued QA

| | |
|--|--|
| Feature | `dang-nhap` |
| Title | [Mobile iOS] Đăng nhập shell gate |
| Role | `dev` · T-IOS-01 |
| Repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| mfeStdUrl | — (**cấm**) |
| skillVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |

## Notes

- changeScope=`new_page` · `#sc-login` · zones DES-MOB-LOGIN / BRAND / FORM
- Shell gate: cold start unauth → Login · **cấm** overlay «Về Trang Chủ» AC ship
- Kit: `LinmTextField` · `LinmSecureTextField` · `LinmPrimaryButton` · `LinmNetSignalMark` · `LinmToast` · `LinmKeyboardAwareScroll` · `LinmBusyOverlay`
- API via BFF only: API-01 login · API-02 refresh-token · API-03 session-window
- Forgot = sibling stub only · **cấm** API-04 this turn
- JWT Keychain · toast fail/offline · **cấm** UIAlert

## Files

| Path | Role |
|------|------|
| `Presentation/Features/Login/LoginView.swift` | UI zones + a11y ids `f-user` / `f-pass` / `btn-login` |
| `Presentation/Features/Login/LoginViewModel.swift` | intents · toast · submit |
| `Domain/UseCases/LoginUseCase.swift` | login + session-window gate |
| `Data/Repositories/AuthRepositoryImpl.swift` | POST auth/login · GET session-window |
| `Data/Auth/TokenRefreshCoordinator.swift` | POST auth/refresh-token |
| `App/SessionController.swift` | shell gate cold start / logout → `#sc-login` |

## Build

| Dest | Command | Result |
|------|---------|--------|
| iPhone 17 Pro Max | `xcodegen generate` + `xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max' build CODE_SIGNING_ALLOWED=NO` | **PASS** |
| iPad Pro 13-inch (M5) | same scheme · dest iPad Pro 13-inch (M5) | **PASS** |
| BFF (reuse · no Write) | `dotnet build Linm.RMMS.Mobile.Bff.slnx` | **PASS** 0 err |

## /dev-ui-review

| Frame | Verdict |
|-------|---------|
| 390×844 | Must=0 · brand 192 · tagline · fields · CTA · meta pin · no backHome |
| iPad M5 | Must=0 · maxWidth 560 · same zones |

## Debt

- none compile · sibling `login-forgot` submit out of scope · logout backlog
