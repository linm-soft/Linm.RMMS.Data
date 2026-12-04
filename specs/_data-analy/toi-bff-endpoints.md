# BFF endpoints — toi (mobile shell · `/toi`)

| | |
|---|---|
| feature | `toi` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | `Linm.Platform.Authentication.Bff` (rewrite) |
| packageRoute | `web-bff/api/v{version}/auth` · `AuthPrefixRewriteMiddleware` |
| enrich | `AuthProfileEnrichMiddleware` — jobTitle* · roleCaps · fullName |
| downstreamAuth | `ServiceEndpoints:AuthenticationService` |
| domainApi | `ApiBase` → `RMMS.Service.Api` (enrich only · **không** list trên shell) |
| source | CTX `toi.md` · URL-MAP `MeTabPage` · `docs/bff-route-map.md` · OpenAPI Auth filter |
| **cấm** | invent path · app gọi `:500x` / `:5101` · clone AuthController · ERP.* |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Auth package | Auth BFF `GetProfile` | Không — rewrite |
| Enrich | `AuthProfileEnrichMiddleware` | Không |
| Auth service | `users/me` | **Không** |

Nguồn: CTX `toi.md` → URL-MAP → `{BffRoot}` rewrite + enrich → **cấm** bịa `api/v1/profile` RMMS.

## Table

| Action / screen | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|-----------------|--------|--------------------|-----|------------|--------|-----|
| Shell Tôi — tên / roleCaps | GET | `auth/profile` | Auth NuGet `GetProfile` `[Authorize]` + rewrite + **AuthProfileEnrichMiddleware** | Auth `users/me` · enrich RMMS gate | URL-MAP · CTX · `AuthOpenApiOperationFilter` GET `auth/profile` | — |
| Đăng xuất (`login-logout`) | POST | `auth/logout` | Auth NuGet `Logout` | Auth `auth/logout` | MeTabPage confirm · CTX | **reuse** — **cấm** gọi turn `toi` |
| Views tiles | — | — | — | **local** `writeViewRole` | MeTabPage | **không** BFF |
| Org pill | — | — | — | JWT / token profile `companyId` | `readAccessTokenProfile` | **không** invent org API |
| Offline count | — | — | — | local offline queue | `offlineQueueStore` | sibling `luu-tru` |
| Thông báo badge | — | — | shell chrome unread | sibling `thong-bao` | MeTabPage `notifyUnread` | **không** thuộc slug `toi` |
| Góp ý / lý trình / TB / Đổi MK / Cập nhật | — | theo sibling | proxy / Auth | URL-MAP rows | sibling `toi-*` | **cấm** wire turn `toi` |

## Có trên Auth / BFF — **không** thuộc slug `toi`

| Method | Path | Ghi |
|--------|------|-----|
| PUT | `auth/profile` | slug `toi-cap-nhat` |
| POST | `auth/change-password` | slug `toi-doi-mat-khau` |
| GET/POST | `auth/sessions*` | slug `toi-thiet-bi` · `AuthSessionsController` |
| GET | `integration/feedbacks` | slug `toi-gop-y` |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| URL-MAP `/toi` | `GET /auth/profile` |
| `AuthProfileEnrichMiddleware` | path ends `/auth/profile` · inject jobTitle* · roleCaps |
| Mobile.Bff `MeController` / `ToiController` | **không** |
| RMMS `api/v1/users/me` app-direct | **không** — chỉ Auth rewrite |

## Cấm

- App biết Auth `:5001` / RMMS `:5101`  
- DbContext trên Mobile.Bff  
- Invent `GET toi` / `GET me` RMMS  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-15T03:23:31.000Z |
| versionGate | ok |
| contentHash | sha256:3b5c7f6df88c3fb7054c1eb3a309f66fa7b56fb06cecaa878e710e4b0b389d6b |
| bffContentHash | sha256:auth-profile-enrich+rewrite |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.15.2 schemaVersion=2 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=ok -->
