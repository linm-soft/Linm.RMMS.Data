# Tôi · Đổi mật khẩu — Feature Context (mobile · web `/toi/doi-mat-khau`)

> **Slug:** `toi-doi-mat-khau` · **Module:** WebRmmsMe → native dual · **Phase:** web-mobile-to-native  
> **Status:** CTX PO · **sourceKind:** MFE `ChangePasswordPage` · BY-URL `/toi/doi-mat-khau`  
> **Kind:** **sheet** — form đổi MK · 3 SecureField + policy + POST Auth · **cấm** typed CRUD / ERP.*  
> **Sources:** `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsMe/ChangePasswordPage.tsx` · `services/auth/account.ts` · `specs/_web-mobile-to-native/URL-MAP.md` · `BY-URL.md`  
> **Demo:** N/A (web page live = zone SSOT) · zone `ME-PASSWORD` · `#passwordSheet` · `data-phone-frame=430`  
> **API host:** `{BffPrefix}=mobile-bff/api/v1` · Auth `POST auth/change-password` · **cấm invent** · **cấm ERP.***  
> **Parent:** slug `toi` (`#mePassword` → đây) — **không** gộp artifact shell  
> **Peer:** `me-profile` section pwd — **cấm** overwrite `me-profile-*`

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Sheet đổi mật khẩu: nhập MK hiện tại + mới + xác nhận local · POST Auth · toast · back `toi` |
| Persona | Staff đã login (shell Tôi) |
| App hiện có | Web MFE `/toi/doi-mat-khau` live · native greenfield pack |
| DoD | Dual SwiftUI + Compose · kit SecureField/Rule/Primary/Toast/Confirm · POST `auth/change-password` · session **giữ** sau đổi |
| Align | Native only · **cấm** `mfeStdUrl` · Bearer Keychain/Encrypted |
| Parent nav | Back → `toi` · dirty → leave confirm |

## 2. Design / UI (`ME-PASSWORD`)

| Zone / id | Copy VN | Ghi |
|-----------|---------|-----|
| pageTitle | Đổi mật khẩu | TopBar / LargeTitle · `passwordTitle` |
| currentPassword | Mật khẩu hiện tại | SecureField · required · → POST `currentPassword` |
| newPassword | Mật khẩu mới | SecureField · ≥6 + ≥1 digit · → POST `newPassword` |
| againPassword | Nhập lại mật khẩu mới | SecureField · local match · **không** wire |
| ruleLength | Tối thiểu 6 ký tự | Rule idle/ok/bad |
| ruleDigit | Có ít nhất 1 chữ số | Rule idle/ok/bad |
| ruleMatch | Khớp mật khẩu mới | Rule idle/ok/bad |
| showPass | Hiện / Ẩn mật khẩu | trail eye · shared toggle |
| btnSave | Đổi mật khẩu | Primary · busy «Đang lưu…» · `passwordSave` |
| toastOk | Đã đổi mật khẩu | sau POST 200 · replace → `/toi` |
| formError | Không đổi được mật khẩu | validation / API fail · **cấm** fake 200 |
| leaveModal | (DES leave copy) | dirty back · kit confirm · **cấm** UIAlert |

**Không** trên slug (cấm invent): filter · export · map · forgot/reset · admin users change-password · wire `confirmPassword`.

## 3. API (cấm invent)

| Method | `{BffPrefix}` path | Body | Ghi |
|--------|--------------------|------|-----|
| POST | `auth/change-password` | `{ currentPassword, newPassword }` | Auth package · OpenAPI `MobileAuthChangePasswordRequest` |
| — | confirm / again | — | **local only** · **không** gửi lên wire |
| — | GET load | — | **none** — form empty |
| — | `integration/users/{id}/change-password` | — | **OUT** admin |
| — | invent `api/v1/doi-mat-khau` | — | **cấm** |

Policy mirror Identity: RequiredLength ≥6 · RequireDigit · **không** case/symbol bắt buộc.  
Sau 200: toast · navigate `/toi` **replace** · session token **giữ** (web SSOT).

## 4. Action tree

Xem `specs/_data-analy/toi-doi-mat-khau-action-tree.md`.

```
toi  ← parent · #mePassword · không implement turn này
└── toi-doi-mat-khau  ← sheet ME-PASSWORD · this turn
    ├── back → toi (dirty → leave confirm)
    ├── toggle show/hide (local)
    ├── validate rules (local)
    └── submit → POST auth/change-password → toast → /toi replace
```

## 5. Gaps

| ID | Default |
|----|---------|
| GAP-MOB-TDMK-NAV-01 | Push sheet từ `toi` `#mePassword` · back → `toi` |
| GAP-MOB-TDMK-SCR-01 | Dual Design pack + reviewUrl |
| GAP-MOB-TDMK-POST-01 | POST Auth live · toast · replace |
| GAP-MOB-TDMK-POLICY-01 | Local rules mirror Identity · không wire confirm |
| GAP-MOB-TDMK-LEAVE-01 | Dirty leave kit confirm · **cấm** raw alert · leave copy DES |
| GAP-MOB-TDMK-PEER-01 | Dedicated BY-URL · **cấm** gộp `me-profile` |

## 6. Cấm

- ERP.WebService / Domains/Master · invent doi-mat-khau API  
- WebView HTML MFE · `mfeStdUrl` · `yarn start:std`  
- Mock / fake toast ok khi POST fail  
- Wire Confirm lên POST · admin change-password · forgot/reset  
- Gộp shell `toi` / peer `me-profile` / siblings `toi-*`  
- `UIAlert` / `AlertDialog` raw (kit confirm/toast)

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T09:11:04.444Z` |
