# Real-data bind — dang-nhap

| | |
|---|---|
| feature | `dang-nhap` |
| alias | `login` |
| prefix | `mobile-bff/api/v1` |
| packKind | `shell` |
| taskId | `task_1f0c62d6` |
| sameMobile | yes · Auth BFF + session-window |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | CTX `login.md` §3 · `dang-nhap.md` · Auth NuGet login + `AuthPrefixRewriteMiddleware.cs` | form trống · chờ nhập | toast sai MK / 4xx · **cấm** fake 200 |
| `api` | `GET contract-accounts/session-window` · BE WebService ContractSessionWindow | skip nếu INTERNAL | 403 `CONTRACT_WINDOW_CLOSED` · forceLogout |
| `api` | `AuthPasswordRecoveryController` `forgot-password` (sibling) | N/A shell submit | toast platform |
| `seedCite` | Auth `SeedDefaults` · store REVIEW-ACCOUNTS | empty form OK | Dev/QA seed Auth DB — **cấm** in-app mock users |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| brand | Logo app | Image | — | local AppIcon asset | — | n/a | yes |
| userName | Tài khoản | Text | — | POST `auth/login` body | `userName` / username | yes (web auth) | yes |
| password | Mật khẩu | SecureText | — | POST `auth/login` body | `password` | yes | yes |
| submit | Đăng nhập | Button | — | POST `auth/login` | — | yes | yes |
| forgot | Quên mật khẩu? | Text link | — | POST `auth/forgot-password` (sibling) | email/user | gap/n/a shell | sibling |
| sessionWindow | Cửa sổ HĐ | — (post) | — | GET `contract-accounts/session-window?authUserId=` | — | yes | yes |
| refresh | Phiên | — (chrome) | — | POST `auth/refresh-token` | refreshToken | yes | yes |
| tokenStore | JWT | — | — | response login → Keychain | access/refresh | n/a | yes |

§B path **khớp** `dang-nhap-bff-endpoints.md` — **không** invent resource.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| — | — | Auth SeedDefaults / REVIEW-ACCOUNTS | Dropdown user từ demo |

`catalog: none` trên shell login.

## §D — Map / vẽ

`map: none`

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| authSession | Auth JWT | user login/logout | POST login / logout / refresh-token | navigate Home / shell |
| userStatus | Auth ApplicationUser.Status | Job HĐ / admin | Auth activate/deactivate | block login → toast |
| contractWindow | ContractAccount + HĐ dates | Job lifecycle | GET session-window | 403 forceLogout |

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «submit = Auth thật» · offline no-submit · cấm alert |
| Design | control-map §B · brand AppIcon · dual `#sc-login` |
| SA | giữ `auth/*` + session-window · **cấm** invent / ERP.* |
| Dev iOS+Android | cùng §B · prefix mobile-bff · Keychain token |

## § Cấm

- In-app `demoItems` / hardcode user list → **GAP-MOB-REAL-02**
- Local `rmms_users.PasswordHash`
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**
- Lin* / erp-form-context / mfeStdUrl

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T17:56:00.000Z |
| versionGate | ok |
| contentHash | sha256:574ca993e1ce7ef35f53cdb214766946d102519c60049d9ff5266450c0ef2899 |
| bffContentHash | sha256:bb08689f33ad492e0147005028cc53b88fc55f5226ab4ea62e2eb126b714f594 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 rulesVersion=2026.11.15.2 versionGate=ok -->
