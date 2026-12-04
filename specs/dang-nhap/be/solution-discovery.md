# SA — Solution — dang-nhap

> Status: **confirmed** · autoApprove=ON · task `task_0df6b748` · slash `/agent-sa-mobile`  
> **Cấm** invent API · fork DTO · parent JSON · ERP.* · mobile-only auth nếu Web BFF đã live

| | |
|--|--|
| Feature | `dang-nhap` |
| Alias | `login` |
| Title | [Mobile] Shell đăng nhập |
| Role | `sa` |
| Lane | `mobile` · packKind=`shell` |
| changeScope | `new_page` |
| formPattern | Full (shell auth gate · tabs none) |
| Design | confirmed · `handoff/design-compact.md` · real_view_parity=v1 |
| BFF | `Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| BE | `Linm.RMMS.WebService` (session-window only) · Auth via AuthenticationService |
| Native | iOS `Linm.RMMS.Mobile.iOS` · Android `Linm.RMMS.Mobile.Android` |
| mfe | — · **cấm** mfeStdUrl / Lin* / erp-form-context |
| solution_confirm | **approve** (autoApprove ON) |
| migration | **none** |
| TZ / XCO / SHARE | **N/A** (reuse Auth + existing proxy · không bảng mới) |

## 0. be_repo_confirm

| Check | Result |
|-------|--------|
| Product | RMMS QLBD mobile |
| BFF repo | `Linm.RMMS.Mobile.Bff` |
| BE same API | `Linm.RMMS.WebService` |
| **cấm** ERP.* | PASS |
| App base | `{BffBase}/mobile-bff/api/v1` — path dưới **không** lặp prefix |
| localhost / LAN IP in ship | **cấm** (GAP-SA-STORE-01) |

## 1. Screen → data inventory

| Screen / FormMode | Fields (UI) | Source type | Persist | Notes |
|-------------------|-------------|-------------|---------|-------|
| DES-MOB-LOGIN · `#sc-login` · FormMode=`Login` | brand Image · tagline Static · userName Text · password SecureText · submit Button · forgot TextLink · signal chrome | body (credentials) | Auth session tokens (secure store) · **không** DB app | cold start · Leave=N/A dirty |
| Post-login gate | — | query | — | GET `contract-accounts/session-window` · 403 `CONTRACT_WINDOW_CLOSED` |
| Sibling forgot | — | — | — | `login-forgot` = **pending_confirm** · **không** enqueue Dev turn này (GAP-MOB-ACT-02) |
| Logout | — | — | — | backlog · **không** shell surface |

### 1a. controlHint → API shape

| id | controlHint | SA shape |
|----|-------------|----------|
| brand | Image | local AppIcon asset · không API |
| tagline | Static | copy fixed · không API |
| userName | Text | scalar body `userName` / `username` (Auth package) |
| password | SecureText | scalar body `password` · eye=chrome |
| submit | Button | POST `auth/login` |
| forgot | Text link | navigate stub sibling · POST `auth/forgot-password` **sau** confirm |
| signal | SignalQuality | chrome NetSignal · không API login |

**Cấm** Dropdown/SearchInput invent · real-data §A/§B PASS · map/catalog=none.

### 1b. Persist — no parent JSON

| ✅ | ❌ |
|----|-----|
| Secure token store (access/refresh) · scalar login body | Parent `*Json` blob · fork Auth DTO · local session SQLite schema mới |

## 2. FormMode ↔ existing BFF (1 slug)

Cite: `specs/_data-analy/dang-nhap-bff-endpoints.md`

| FormMode / action | Method | Path (app-relative) | BFF surface | Downstream | Gap |
|-------------------|--------|---------------------|-------------|------------|-----|
| Login (thisAction) | POST | `auth/login` | Auth NuGet + `AuthPrefixRewriteMiddleware` | Auth `auth/login` | — |
| Refresh session | POST | `auth/refresh-token` | same | Auth `auth/refresh-token` | **cấm** invent `auth/refresh` |
| Session window (post-login) | GET | `contract-accounts/session-window?authUserId=` | `MobileApiProxyController` | WebService ContractSessionWindow | 403 window closed |
| Forgot (sibling) | POST | `auth/forgot-password` | local `AuthPasswordRecoveryController` | Auth forgot-password | pending_confirm · out of thisAction |
| Logout (backlog) | POST | `auth/logout` | Auth rewrite | Auth logout | backlog |

Login **không** qua `MobileApiProxyController` (proxy skip `auth/*`).

## 3. API catalog

### API-01: POST auth/login

| | |
|--|--|
| Purpose | Xác thực tài khoản · cấp access/refresh token |
| Permission | anonymous |
| Tenant | sau login (claim / header theo Auth package) |
| Request | `{ userName: string, password: string }` (khớp Auth package — **không** fork) |
| Response | token pair + user identity (Auth DTO existing) |
| Errors | 401 invalid · 422 validation · network → toast offline (PO) · **cấm** native alert |
| Form surfaces | DES-MOB-LOGIN-FORM · `#btn-login` |
| Field map | `userName` → body.userName · `password` → body.password |
| Context | `docs/context/features/dang-nhap.md` → `login.md` §3 |
| Demo / zone | `#sc-login` · dual proto ios/android · **cấm** re-scan demo |
| data-import | N/A (shell auth) |
| Migration | **none** |

### API-02: POST auth/refresh-token

| | |
|--|--|
| Purpose | Gia hạn phiên khi access hết hạn |
| Permission | refresh token |
| Request / Response | Auth package refresh-token DTO existing |
| Form surfaces | ApiClient interceptor (không UI shell) |
| Migration | none |

### API-03: GET contract-accounts/session-window

| | |
|--|--|
| Purpose | Kiểm tra cửa sổ hợp đồng sau login thành công |
| Permission | authenticated |
| Request | query `authUserId=` |
| Response | session-window DTO (BE existing) |
| Errors | 403 `CONTRACT_WINDOW_CLOSED` → block vào app / message theo UX |
| Form surfaces | post-login gate · DES-MOB-HOME-STUB entry |
| Context | login.md §3 L5 · bff-endpoints |
| Migration | none |

### API-04 (sibling · không Dev turn này): POST auth/forgot-password

| | |
|--|--|
| Purpose | Khôi phục MK — slug con `login-forgot` |
| Status | **pending_confirm** · GAP-MOB-ACT-02 · **cấm** nhét vào solution Login Dev tasks |
| Path | `auth/forgot-password` (local BFF controller) |

## 4. Mobile gaps

| Gap | Verdict |
|-----|---------|
| Offline | Submit login **online-required** · toast fail/offline · **không** queue auth body |
| GPS | N/A |
| Camera upload | N/A |
| Push `targetUrl` | N/A |
| GAP-MOB-BFF-01 | none (paths cited existing) |
| Family / iPad listing | family=`1` N/A claim · **cấm** iPad listing claim |
| Store delete-account | GAP-PO-STORE-01 N/A (no signup) |
| PrivacyInfo / Play Data safety | Auth credentials · network · **không** claim unused sensors |

## 5. Client mapping (Dev handoff — **không** Write native ở role này)

| Platform | Kit / notes |
|----------|-------------|
| iOS | LinmTextField · LinmSecureTextField · LinmPrimaryButton · LinmNetSignalMark · LinmToast · LinmKeyboardAwareScroll · ApiClient base BFF |
| Android | cùng kit parity · api-client rule |
| Networking | JWT after login · refresh via API-02 · **cấm** app gọi Auth/WebService trực tiếp |
| Zones | DES-MOB-LOGIN · DES-MOB-LOGIN-BRAND · DES-MOB-LOGIN-FORM · `#sc-login` |

## 6. Decisions (locked)

1. Reuse **existing** Mobile.Bff auth rewrite + session-window proxy — **không** BE mới / migration.
2. thisAction = **Đăng nhập only** · sibling forgot = pending_confirm · logout = backlog.
3. Scalar credentials only · **cấm** parent JSON · **cấm** invent path.
4. autoApprove ON → `solution_confirm=approve` · next Team Lead.
5. e2eQa ON → queued `/agent-qa*` only · **cấm** e2e ở SA.

## 7. Open questions

- none

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T01:12:00.000Z |
| versionGate | ok |
| contentHashPrior | sha256:574ca993e1ce7ef35f53cdb214766946d102519c60049d9ff5266450c0ef2899 |
| bffContentHash | sha256:bb08689f33ad492e0147005028cc53b88fc55f5226ab4ea62e2eb126b714f594 |
| solution_confirm | approve |
| status | confirmed |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 rulesVersion=2026.11.15.2 versionGate=ok solution_confirm=approve -->
