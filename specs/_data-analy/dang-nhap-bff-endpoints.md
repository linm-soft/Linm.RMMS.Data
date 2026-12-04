# BFF endpoints — dang-nhap (mobile shell)

| | |
|---|---|
| feature | `dang-nhap` |
| alias | `login` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| authPackage | `Linm.Platform.Authentication.Bff` · rewrite `AuthPrefixRewriteMiddleware` |
| packageRoute | `web-bff/api/v1/auth` (sau rewrite) |
| downstreamAuth | `ServiceEndpoints:AuthenticationService` |
| domainApi | `ApiBase` → RMMS.Service.Api — resource **không** auth |
| source | CTX `login.md` §3 · `dang-nhap.md` · `AuthPrefixRewriteMiddleware.cs` · `AuthPasswordRecoveryController.cs` · `AuthSessionsController.cs` · `AuthMimicController.cs` |
| **cấm** | invent path · app gọi `:500x` / `:5101` · ERP.WebService |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path dưới **không** lặp prefix.

## Flow

```
iOS / Android ApiClient
      │  POST auth/login
      ▼
Linm.RMMS.Mobile.Bff
      │  AuthPrefixRewriteMiddleware
      │  /mobile-bff/api/v1/auth → /web-bff/api/v1/auth
      │  (local: forgot-password · reset-password · sessions* · mimic*)
      ▼
Auth NuGet / AuthenticationService
```

Login **không** qua `MobileApiProxyController` (proxy bỏ qua `auth/*`).

## Table

| Action / screen | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|-----------------|--------|--------------------|-----|------------|--------|-----|
| Đăng nhập (`dang-nhap`) | POST | `auth/login` | Auth NuGet + rewrite | Auth `auth/login` | CTX login §3 · middleware | — |
| Làm mới phiên | POST | `auth/refresh-token` | same | Auth `auth/refresh-token` | package refresh-token | CTX chữ `refresh` ≠ path — dùng **refresh-token** |
| Đăng xuất | POST | `auth/logout` | same | Auth `auth/logout` | CTX §3 | child backlog |
| Quên MK (sibling) | POST | `auth/forgot-password` | `AuthPasswordRecoveryController` **local** (IsLocalAuthRoute) | Auth `api/v1/Auth/forgot-password` | controller cite | sibling · không enqueue turn này |
| Reset MK | POST | `auth/reset-password` | same local | Auth `api/v1/Auth/reset-password` | controller | sibling flow |
| Cửa sổ HĐ (sau login) | GET | `contract-accounts/session-window?authUserId=` | `MobileApiProxyController` | BE `ContractSessionWindow` · WebService | CTX §3 L5 | 403 `CONTRACT_WINDOW_CLOSED` |
| Sessions (post-login) | GET/POST | `auth/sessions*` | `AuthSessionsController` local | Auth `users/me/sessions*` | controller | **không** surface shell |
| Mimic | POST/GET | `auth/mimic*` | `AuthMimicController` local | Auth `Auth/mimic*` | controller | admin only · **không** shell |

## Có trên Auth — **không** thuộc slug shell

| Path | Note |
|------|------|
| `auth/switch-company` | Web · demo login không có |
| `users/me/change-password` | pack users · cấm toolbar trên chrome login |

## Verify (cite)

| Check | Result |
|-------|--------|
| MobileAuth → PackageAuth | `AuthPrefixRewriteMiddleware` |
| Local keep path | forgot-password · reset-password · sessions* · mimic* |
| Proxy skip auth | `MobileApiProxyController` |

## Cấm

- App biết URL Auth/WebService
- DbContext trên Mobile.Bff
- Invent `auth/refresh` (đúng = `refresh-token`)
- ERP.* / Domains/Master

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T17:56:00.000Z |
| versionGate | ok |
| contentHash | sha256:574ca993e1ce7ef35f53cdb214766946d102519c60049d9ff5266450c0ef2899 |
| bffContentHash | sha256:bb08689f33ad492e0147005028cc53b88fc55f5226ab4ea62e2eb126b714f594 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=1 rulesVersion=2026.11.15.2 versionGate=ok -->
