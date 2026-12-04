# Control hint — dang-nhap (mobile shell)

| | |
|---|---|
| feature | `dang-nhap` |
| aliasCtx | `login` · SSOT `docs/context/features/login.md` |
| kind | `shell` |
| packKind | `shell` (**cấm** Lin* list / Kind A–G web / erp-form-context) |
| changeScope | `new_page` |
| demo | N/A packet · ref dual `#sc-login` `specs/mobile-p1/ui/prototype/{ios,android}/index.html` |
| ctx | `docs/context/features/dang-nhap.md` → `login.md` |
| logo | `logo/mobile` AppIcon 1024 |
| bff | `Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| backend | `Linm.RMMS.WebService` + DOMAIN-MAP · **cấm** ERP.WebService |
| agent | `agent-data-analy-mobile` |
| taskId | `task_1f0c62d6` |
| at | `2026-11-18T17:56:00.000Z` |
| thisAction | **Đăng nhập** only · child forgot = sibling · logout = backlog |

## Skill packet — 4 file

| File | Step |
|------|------|
| **this** | controlHint + tech factors |
| [`dang-nhap-bff-endpoints.md`](dang-nhap-bff-endpoints.md) | BFF table |
| [`dang-nhap-real-data.md`](dang-nhap-real-data.md) | real-data bind |
| [`dang-nhap-action-tree.md`](dang-nhap-action-tree.md) | 1 nút = 1 slug |

## § Tab index

`tabs: none` — 1 surface shell login (không tab/segment).

## § Demo dual

Cùng copy VN · cùng `#i-*` / `#f-user` / `#f-pass` · **cấm** invent icon. Brand = AppIcon (không `rmms.png`).

## Fields (`#sc-login` / DES-MOB-LOGIN)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| brand | Logo app | Image (AppIcon) | * | DES-MOB-LOGIN-BRAND | SSOT `logo/mobile` · **cấm** wordmark |
| tagline | Quản lý bảo trì đường bộ | Static text | | demo `.login-brand p` | Dòng 2 chrome OS |
| userName | Tài khoản | Text | * | CTX login §2 · SPEC §7.1 | Username hoặc SĐT · **cấm** mã đơn vị |
| password | Mật khẩu | SecureText | * | CTX · `#f-pass` | Eye toggle = chrome · không slug |
| submit | Đăng nhập | Button primary | * | demo `loginOk()` | **1 action = `dang-nhap`** · POST `auth/login` |
| forgot | Quên mật khẩu? | Text link | | CTX §2 · `.login-meta a` | Child sibling · **cấm** gộp |
| signal | Tín hiệu | SignalQuality | | `.login-meta` | Tốt / TB / Yếu · chrome |
| buildMeta | bản Gói … | Static text | | `.login-meta` | chrome |
| companyCode | Mã đơn vị | **Ẩn Gói 1** | | CTX | JWT `company_id` |
| biometric | Khuôn mặt / vân tay | **Ẩn Gói 1** | | demo không nút | **cấm** invent |

## Tech factors

| Factor | Value | Note |
|--------|-------|------|
| GPS | no | — |
| camera | no | — |
| offline | **no submit** | **cấm** local PasswordHash |
| map | no | — |
| biometric | defer | — |
| push | no | — |
| token | Keychain / EncryptedSharedPreferences | chỉ `{BffPrefix}` |

## Hành vi

| Case | UI |
|------|----|
| Sai MK / Inactive / hết hạn HĐ | Toast in-app · **cấm** system alert |
| Success | Toast → Home |
| CONTRACT cửa sổ đóng | 403 `CONTRACT_WINDOW_CLOSED` · forceLogout sau GET session-window |
| Leave dirty | N/A |

## UNCLEAR

**none** trên field shell Gói 1.

## Cấm

- Lin* / erp-form-context · mfeStdUrl · WebView HTML
- Clone AuthController · mật khẩu local
- Gộp forgot / logout vào slug `dang-nhap` (**GAP-MOB-ACT-01**)
- Invent company / biometric Gói 1
- ERP.WebService / Domains/Master

## Handoff → PO

| Field | Value |
|-------|-------|
| feature / packKind | `dang-nhap` / **shell** |
| phase | data_analy **done** → po **pending** |
| Context | `dang-nhap.md` + SSOT `login.md` · demo N/A · ref `#sc-login` |
| BFF | `dang-nhap-bff-endpoints.md` |
| real-data | `dang-nhap-real-data.md` · §A/§B PASS |
| Action tree | enqueue **chỉ** `dang-nhap` |
| Next | `/agent-po-mobile` — **cấm** chain turn này (roleOnly) |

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
