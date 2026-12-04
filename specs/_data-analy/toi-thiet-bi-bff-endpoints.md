# BFF endpoints — toi-thiet-bi (list · `/toi/thiet-bi`)

| | |
|---|---|
| feature | `toi-thiet-bi` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| controller | `AuthSessionsController` · `[Authorize]` · route `mobile-bff/api/v{version}/auth` |
| downstreamAuth | `ServiceEndpoints:AuthenticationService` → `api/v1/users/me/sessions*` |
| source | CTX `toi-thiet-bi.md` · URL-MAP `MyDevicesPage` · `sessions.ts` · BFF controller |
| **cấm** | invent path · app gọi Auth `:500x` · ERP.* · DbContext trên BFF |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Sessions controller | `AuthSessionsController` | Không — forward JWT |
| Auth service | `users/me/sessions*` | **Không** |

Nguồn: URL-MAP → BFF forward → Auth. **Cấm** bịa `api/v1/devices` RMMS.

## Table

| Action / screen | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|-----------------|--------|--------------------|-----|------------|--------|-----|
| List thiết bị | GET | `auth/sessions` | `AuthSessionsController.List` | Auth `api/v1/users/me/sessions` + QueryString | URL-MAP · `listMyDeviceSessions` | — |
| Đăng xuất 1 thiết bị | POST | `auth/sessions/{deviceId}/revoke` | `AuthSessionsController.Revoke` | Auth `…/sessions/{deviceId}/revoke` · body `{}` | URL-MAP · `revokeMyDeviceSession` | — |
| Headers | — | — | forward `Authorization` · `X-Device-Id` · `X-Client-User-Agent` | Auth | BFF ForwardAsync | app **phải** gửi `X-Device-Id` |
| Revoke all | POST | `auth/sessions/revoke-all` | `RevokeAll` exists | Auth revoke-all | BFF only | **OUT UI** — web không wire |

## Response bind (list item)

| Field | Type | UI |
|-------|------|-----|
| `deviceId` | string | key + path revoke |
| `label` | string | title · fallback «Thiết bị» |
| `signedInAt` | string (ISO) | format local |
| `lastSeenAt` | string (ISO) | format local |
| `isCurrent` | bool | badge «Thiết bị này» |
| `ipAddress` | string? | **không** bind UI |

Array root hoặc `{ data: [] }` — mirror `sessions.ts` `asRows`.

## Có trên Auth / BFF — **không** thuộc slug này

| Method | Path | Ghi |
|--------|------|-----|
| GET | `auth/profile` | `toi` / siblings |
| POST | `auth/logout` | `login-logout` reuse khi revoke current |
| PUT | `auth/profile` | `toi-cap-nhat` |
| POST | `auth/change-password` | `toi-doi-mat-khau` |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| URL-MAP `/toi/thiet-bi` | GET sessions · POST revoke |
| `AuthSessionsController` | GET/POST paths khớp |
| Mobile.Bff `DevicesController` RMMS | **không** |
| Web `sessions.ts` | `mobileApiBase()/auth/sessions` |

## Cấm

- App biết Auth host trực tiếp  
- Invent RMMS devices domain  
- Wire revoke-all UI turn này  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T07:13:35.000Z |
| versionGate | ok |
| contentHash | sha256:be97e9dd115552c9d337cdd9d2b0265a21417469eb69143f95f7b705a3cd345a |
| bffContentHash | sha256:auth-sessions-forward |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
