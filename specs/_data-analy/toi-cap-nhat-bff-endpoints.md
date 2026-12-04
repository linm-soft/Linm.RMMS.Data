# BFF endpoints — toi-cap-nhat (sheet · `/toi/cap-nhat`)

| | |
|---|---|
| feature | `toi-cap-nhat` |
| bff | `Linm.RMMS.Mobile.Bff` · Auth NuGet + `AuthPrefixRewriteMiddleware` + `IntegrationCatalogMobileController` |
| prefix | `mobile-bff/api/v1` |
| package | `Linm.Platform.Authentication.Bff` (peer `me` / `me-profile`) + RMMS forward |
| packageRoute | Auth rewrite · RMMS `api/v1/integration/users/me/profile` |
| downstreamAuth | `ServiceEndpoints:AuthenticationService` · RMMS WebService users me |
| source | URL-MAP `UpdateInfoPage` · `account.ts` `loadAuthContact`/`updateMyInfo` · OpenAPI `MobileAuthProfileUpdateRequest` · `IntegrationCatalogMobileController.UpdateMe` |
| **cấm** | invent path · app `:500x` · clone AuthController · ERP.* · DbContext trên BFF · admin `integration/users/{id}` |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Auth package | Auth BFF `GetProfile` / `UpdateProfile` `[Authorize]` + rewrite | Không — rewrite |
| Auth service | `users/me` + profile update | **Không** |
| RMMS me profile | `IntegrationCatalogMobileController` PUT `me/profile` | Có — path BFF |
| RMMS admin by-id | `integration/users/{id}` | **Không** dùng |

Nguồn: URL-MAP + OpenAPI + web `updateMyInfo` → **cấm** bịa `api/v1/cap-nhat` RMMS.

## Table — `ME-INFO` · `DES-MOB-INFO`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Hydrate form | GET | `auth/profile` | Auth NuGet `GetProfile` + enrich middleware | Auth `users/me` | `loadAuthContact` · OpenAPI GET | fail → empty (web) |
| Lưu Auth | PUT | `auth/profile` | Auth NuGet `UpdateProfile` | Auth update profile | OpenAPI PUT · `MobileAuthProfileUpdateRequest` | hard fail |
| Sync RMMS | PUT | `integration/users/me/profile` | `IntegrationCatalogMobileController.UpdateMe` | RMMS `api/v1/integration/users/me/profile` | `updateMyInfo` · controller | **404 OK** |
| Toast ok / err | — | — | — | local UI | controlHint | **không** API |
| Leave confirm | — | — | — | local UI | dirty back | **không** API |

## DTO bind (live overlay)

### GET bind (`loadAuthContact`)

| UI | Wire keys | Notes |
|----|-----------|-------|
| `fullName` | `fullName` / `FullName` | |
| `phone` | `phoneNumber` \|\| `phone` | Auth ưu tiên `phoneNumber` |
| `email` | `email` / `Email` | có thể thiếu trên overlay |

### PUT Auth (`MobileAuthProfileUpdateRequest`)

| Field | Wire | Required | Notes |
|-------|------|----------|-------|
| `FullName` / `fullName` | yes | yes (trim) | |
| `PhoneNumber` / `phoneNumber` | yes | optional | web gửi từ UI `phone` |
| `Email` / `email` | yes | optional | |

### PUT RMMS me

| Field | Wire | Required | Notes |
|-------|------|----------|-------|
| `fullName` | yes | yes | |
| `phone` | yes | optional | **không** `phoneNumber` |
| `email` | yes | optional | |
| 404 | — | — | web **tolerates** · không throw |

## Có trên Auth / RMMS — **không** thuộc slug này

| Method | Path | Ghi |
|--------|------|-----|
| POST | `auth/change-password` | `toi-doi-mat-khau` / `me-profile` |
| POST | `auth/logout` | `login-logout` |
| GET/POST | `auth/sessions*` | `toi-thiet-bi` |
| GET/PUT | `integration/users/{id}` | admin — **OUT** |
| * | SettingsBff / ERP profile | **cấm ERP.*** |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| URL-MAP `/toi/cap-nhat` | GET/PUT `auth/profile` · PUT `integration/users/me/profile` |
| Mobile.Bff OpenAPI GET/PUT `auth/profile` | **Live** overlay typed |
| Mobile.Bff PUT `integration/users/me/profile` | **Live** `UpdateMe` forward |
| Dedicated `CapNhatController` RMMS trên Mobile.Bff | **không** — **cấm invent** |
| DOMAIN-MAP invent slug API | **không** — Auth + existing integration me |

## Step 4b

**Skip** — Auth profile + RMMS me/profile **DONE**. **Cấm** data_analy chạy migration / Step 4b (roleOnly).

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T10:41:28.000Z |
| versionGate | ok |
| contentHash | sha256:tcn-bff-20261119a |
| bffContentHash | sha256:tcn-bff-auth-rmms-profile-20261119 |
| status | done |
| taskId | `task_550397d8` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
