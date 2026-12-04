# Tôi · Cập nhật thông tin — Feature Context (mobile · web `/toi/cap-nhat`)

> **Slug:** `toi-cap-nhat` · **Module:** WebRmmsMe → native dual · **Phase:** web-mobile-to-native  
> **Status:** CTX analy · **sourceKind:** MFE `UpdateInfoPage` · BY-URL `/toi/cap-nhat`  
> **Kind:** **sheet** — form họ tên / ĐT / email · GET+PUT Auth + PUT RMMS me · **cấm** typed CRUD / ERP.*  
> **Sources:** `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsMe/UpdateInfoPage.tsx` · `services/auth/account.ts` · `specs/_web-mobile-to-native/URL-MAP.md` · `BY-URL.md`  
> **Demo:** N/A (web page live = zone SSOT) · zone `ME-INFO` · `data-phone-frame=430`  
> **API host:** `{BffPrefix}=mobile-bff/api/v1` · `GET/PUT auth/profile` · `PUT integration/users/me/profile` · **cấm invent** · **cấm ERP.***  
> **Parent:** slug `toi` (`#meInfo` → đây) — **không** gộp artifact shell  
> **Peer:** `me-profile` form — **cấm** overwrite `me-profile-*`

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Sheet cập nhật thông tin: hydrate GET Auth · sửa họ tên / ĐT / email · dual PUT Auth+RMMS · toast · back `toi` |
| Persona | Staff đã login (shell Tôi) |
| App hiện có | Web MFE `/toi/cap-nhat` live · native greenfield pack |
| DoD | Dual SwiftUI + Compose · kit TextField/Primary/Toast/Confirm · GET `auth/profile` · PUT `auth/profile` · PUT `integration/users/me/profile` (404 OK) |
| Align | Native only · **cấm** `mfeStdUrl` · Bearer Keychain/Encrypted |
| Parent nav | Back → `toi` · dirty → leave confirm |

## 2. Design / UI (`ME-INFO`)

| Zone / id | Copy VN | Ghi |
|-----------|---------|-----|
| pageTitle | Cập nhật thông tin | TopBar / LargeTitle · `infoTitle` |
| fullName | Họ tên | TextField · required trim · → PUT `fullName` |
| phone | Điện thoại | TextField · optional · Auth `phoneNumber` · RMMS `phone` |
| email | Email | TextField · optional · nếu có phải chứa `@` |
| btnSave | Lưu thông tin | Primary · busy «Đang lưu…» · `infoSave` |
| toastOk | Đã cập nhật thông tin | sau dual PUT ok · replace → `/toi` |
| formError | Không cập nhật được thông tin | validation / API fail · **cấm** fake 200 |
| nameNeed | Họ tên bắt buộc. | local validation |
| emailBad | Email không đúng định dạng. | local · mail non-empty && !contains `@` |
| leaveModal | (DES leave copy) | dirty back · kit confirm · **cấm** UIAlert |

**Không** trên slug (cấm invent): filter · export · map · jobTitle edit · avatar · đổi MK · sessions · admin users by-id.

## 3. API (cấm invent)

| Method | `{BffPrefix}` path | Body / bind | Ghi |
|--------|--------------------|-------------|-----|
| GET | `auth/profile` | `fullName` · `phoneNumber`/`phone` · `email` | hydrate form · fail → empty fields (web) |
| PUT | `auth/profile` | `{ fullName, phoneNumber, email }` | Auth `MobileAuthProfileUpdateRequest` · **required** success |
| PUT | `integration/users/me/profile` | `{ fullName, phone, email }` | RMMS sync · **404 tolerated** · other fail → error |
| — | invent `api/v1/cap-nhat` | — | **cấm** |

Sau dual ok: reset role-gate cache (web) · toast · navigate `/toi` **replace**.

## 4. Action tree

Xem `specs/_data-analy/toi-cap-nhat-action-tree.md`.

```
toi  ← parent · #meInfo · không implement turn này
└── toi-cap-nhat  ← sheet ME-INFO · this turn
    ├── back → toi (dirty → leave confirm)
    ├── hydrate → GET auth/profile
    ├── validate local (name / email)
    └── submit → PUT auth/profile + PUT integration/users/me/profile → toast → /toi replace
```

## 5. Gaps

| ID | Default |
|----|---------|
| GAP-MOB-TCN-NAV-01 | Push sheet từ `toi` `#meInfo` · back → `toi` |
| GAP-MOB-TCN-SCR-01 | Dual Design pack + reviewUrl |
| GAP-MOB-TCN-GET-01 | GET Auth hydrate · empty on fail (web parity) |
| GAP-MOB-TCN-PUT-01 | Dual PUT Auth + RMMS · 404 RMMS OK · Auth fail = hard |
| GAP-MOB-TCN-LEAVE-01 | Dirty leave kit confirm · **cấm** raw alert |
| GAP-MOB-TCN-PEER-01 | Dedicated BY-URL · **cấm** gộp `me-profile` |

## 6. Cấm

- ERP.WebService / Domains/Master · invent cap-nhat API  
- WebView HTML MFE · `mfeStdUrl` · `yarn start:std`  
- Mock / fake toast ok khi PUT fail  
- Gộp shell `toi` / peer `me-profile` / siblings `toi-*` / đổi MK  
- `UIAlert` / `AlertDialog` raw (kit confirm/toast)

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T11:11:28.025Z` |
