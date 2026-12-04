# BFF endpoints — toi-doi-mat-khau (sheet · `/toi/doi-mat-khau`)

| | |
|---|---|
| feature | `toi-doi-mat-khau` |
| bff | `Linm.RMMS.Mobile.Bff` · Auth NuGet + `AuthPrefixRewriteMiddleware` |
| prefix | `mobile-bff/api/v1` |
| package | `Linm.Platform.Authentication.Bff` (peer `me` / `me-profile`) |
| packageRoute | `web-bff/api/v{version}/auth` · rewrite mobile prefix |
| downstreamAuth | `ServiceEndpoints:AuthenticationService` → `users/me/change-password` |
| source | URL-MAP `ChangePasswordPage` · `account.ts` `changeMyPassword` · OpenAPI `MobileAuthChangePasswordRequest` · peer `me-profile-bff-endpoints.md` |
| **cấm** | invent path · app `:500x` · clone AuthController · ERP.* · DbContext trên BFF · `integration/users/{id}/change-password` |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Auth package | Auth BFF `ChangePassword` `[Authorize]` + rewrite | Không — rewrite |
| Auth service | `users/me/change-password` | **Không** |
| RMMS admin change-password | `integration/users/{id}/change-password` | **Không** dùng current-user |

Nguồn: URL-MAP + OpenAPI overlay → **cấm** bịa `api/v1/doi-mat-khau` RMMS.

## Table — `ME-PASSWORD` · `#passwordSheet` · `DES-MOB-PASSWORD`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Đổi mật khẩu | POST | `auth/change-password` | Auth NuGet `ChangePassword` `[Authorize]` + rewrite | Auth `users/me/change-password` | URL-MAP · `changeMyPassword` · OpenAPI POST | confirm local only |
| Toast ok / err | — | — | — | local UI | controlHint | **không** API |
| Leave confirm | — | — | — | local UI | dirty back | **không** API |
| Rule validation | — | — | — | local UI | Identity policy mirror | **không** API |

## DTO bind (live overlay)

### POST body (`MobileAuthChangePasswordRequest`)

| Field | Wire | Required | Notes |
|-------|------|----------|-------|
| `CurrentPassword` / `currentPassword` | yes | yes | |
| `NewPassword` / `newPassword` | yes | yes | Policy: ≥6 + ≥1 digit (client + Identity) |
| Confirm / again | **không** | — | local UI only · **cấm** gửi Confirm |

Web body: `{ currentPassword, newPassword }` (`account.ts`).

## Có trên Auth / RMMS — **không** thuộc slug này

| Method | Path | Ghi |
|--------|------|-----|
| GET/PUT | `auth/profile` | `toi` / `toi-cap-nhat` / `me-profile` |
| POST | `auth/logout` | `login-logout` |
| POST | `auth/forgot-password` · `auth/reset-password` | `login-forgot` |
| GET/POST | `auth/sessions*` | `toi-thiet-bi` |
| POST | `integration/users/{id}/change-password` | admin web — **OUT** |
| * | SettingsBff / ERP change-password | **cấm ERP.*** |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| URL-MAP `/toi/doi-mat-khau` | POST `auth/change-password` |
| Mobile.Bff OpenAPI POST `auth/change-password` | **Live** overlay typed |
| Web `changeMyPassword` | `mobileApiBase()/auth/change-password` |
| Dedicated `ChangePasswordController` RMMS trên Mobile.Bff | **không** — Auth package |
| RMMS `api/v1/doi-mat-khau` | **không** — **cấm invent** |
| DOMAIN-MAP slug invent | **không** — Auth only |

## Step 4b

**Skip** — Auth Identity change-password **DONE**. **Cấm** data_analy chạy migration / Step 4b (roleOnly).

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T08:42:00.000Z |
| versionGate | ok |
| contentHash | sha256:tdmk-bff-20261119a |
| bffContentHash | sha256:tdmk-bff-auth-change-password-20261119 |
| status | done |
| taskId | `task_301d897c` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
