# Dev — Implement — dang-nhap (Android)

> Status: **done** · 2026-11-18T18:20:00.000Z · task `task_8e705c1c` · `/agent-dev-android`  
> packKind: **shell** · changeScope: **new_page** · autoApprove: ON · e2eQa: queued QA

| | |
|--|--|
| Feature | `dang-nhap` |
| Title | [Mobile Android] Đăng nhập shell gate |
| Role | `dev` · T-AND-01 |
| Repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| mfeStdUrl | — (**cấm**) |
| skillVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |

## Notes

- Mirror T-IOS-01 · cùng zone ids · cùng BFF contract
- Shell gate: cold start unauth → Login · **cấm** overlay «Về Trang Chủ» AC ship
- Kit: `LinmTextField` · `LinmSecureTextField` · `LinmPrimaryButton` · `LinmNetSignalMark` · `LinmToast` · `LinmKeyboardAwareScroll` · `LinmBusyOverlay`
- testTag: `f-user` · `f-pass` · `btn-login` · `btn-forgot`
- Encrypted token store · toast fail/offline · **cấm** AlertDialog native
- Forgot = sibling stub only · **cấm** API-04 this turn

## Files

| Path | Role |
|------|------|
| `presentation/feature/login/LoginScreen.kt` | Compose zones |
| `presentation/feature/login/LoginViewModel.kt` | intents · toast · submit |
| `domain/usecase/LoginUseCase.kt` | login + session-window gate |
| `data/remote/ApiService.kt` | auth/login · refresh-token · session-window |
| `data/remote/SessionTokenRefresher.kt` | single-flight refresh |
| `data/local/SessionState.kt` | shell gate cold start / logout → `#sc-login` |
| `presentation/navigation/AppNavHost.kt` | restore → openLogin when guest |

## Build

| Layer | Command | Result |
|-------|---------|--------|
| Android | `./gradlew :app:assembleDebug` | **PASS** (assembleW0–W3Debug) |
| BFF (reuse · no Write) | `dotnet build Linm.RMMS.Mobile.Bff.slnx` | **PASS** 0 err |

## /dev-ui-review

| Frame | Verdict |
|-------|---------|
| 412×915 | Must=0 · brand 192 · tagline · fields · CTA · meta pin · no backHome |

## Debt

- none compile · sibling `login-forgot` submit out of scope · logout backlog
