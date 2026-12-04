# Tôi · Thiết bị đăng nhập — Feature Context (mobile · web `/toi/thiet-bi`)

> **Slug:** `toi-thiet-bi` · **Module:** WebRmmsMe → native dual · **Phase:** web-mobile-to-native  
> **Status:** CTX analy · **sourceKind:** MFE `MyDevicesPage` · BY-URL `/toi/thiet-bi`  
> **Kind:** **list** — danh sách phiên thiết bị · revoke 1 dòng · **cấm** typed CRUD / ERP.*  
> **Sources:** `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsMe/MyDevicesPage.tsx` · `services/auth/sessions.ts` · `specs/_web-mobile-to-native/URL-MAP.md` · `BY-URL.md`  
> **Demo:** N/A (web page live = zone SSOT) · zone `ME-DEVICES` · `data-phone-frame=430`  
> **API host:** `{BffPrefix}=mobile-bff/api/v1` · `AuthSessionsController` → Auth `users/me/sessions*` · **cấm invent** · **cấm ERP.***  
> **Parent:** slug `toi` (`#meDevices` → đây) — **không** gộp artifact shell

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | List phiên đăng nhập của tài khoản · xem label / thời điểm · Đăng xuất thiết bị (confirm) |
| Persona | Staff đã login (shell Tôi) |
| App hiện có | Web MFE `/toi/thiet-bi` live · native **chưa** pack |
| DoD | Dual SwiftUI + Compose · kit LargeTitle/ListRow/Confirm/Toast · GET `auth/sessions` · POST `auth/sessions/{deviceId}/revoke` |
| Align | Native only · **cấm** `mfeStdUrl` · device id = native Keychain/Encrypted (`X-Device-Id`) |
| Parent nav | Back → `toi` |

## 2. Design / UI (`ME-DEVICES`)

| Zone / id | Copy VN | Ghi |
|-----------|---------|-----|
| root | Thiết bị đăng nhập | shell title · `data-zone=ME-DEVICES` |
| `#devicesHint` | Mỗi thiết bị / cài đặt là một phiên… | Web: «trình duyệt» → native adapt · **cấm** giữ copy browser-only làm SSOT ship |
| `#devicesLoading` | Đang tải… | loading meta |
| `#devicesError` | Không tải được danh sách thiết bị. | error meta |
| `#devicesEmpty` | Chưa có thiết bị… | empty |
| `data-field=device` | card 1 phiên | `deviceId` key |
| `.title` / label | `label` hoặc «Thiết bị» | fallback web «Trình duyệt» → native «Thiết bị» |
| `deviceCurrent` | Thiết bị này | khi `isCurrent` |
| `deviceSignedIn` | Đăng nhập: `dd/MM/yyyy HH:mm` | `signedInAt` |
| `deviceLastSeen` | Dùng gần nhất: … | `lastSeenAt` |
| `deviceLogout` | Đăng xuất thiết bị | danger button + Confirm |
| Confirm | Đăng xuất thiết bị này? + label | `PhoneFrameConfirm` → kit confirm |

**Không** trên web UI (cấm invent ship): filter bar · search · export · `ipAddress` row · `revoke-all` button (BFF có route nhưng web **không** wire).

## 3. API (cấm invent)

| Method | `{BffPrefix}` path | Downstream | Ghi |
|--------|--------------------|------------|-----|
| GET | `auth/sessions` | Auth `api/v1/users/me/sessions` | list · header `X-Device-Id` |
| POST | `auth/sessions/{deviceId}/revoke` | Auth `…/sessions/{deviceId}/revoke` | body `{}` · BFF forward |
| POST | `auth/sessions/revoke-all` | Auth revoke-all | **OUT UI** — BFF gap-fill only · **cấm** wire turn này |

DTO row: `deviceId` · `label` · `signedInAt` · `lastSeenAt` · `ipAddress?` · `isCurrent`.  
Sau revoke `isCurrent=true` → clear local auth (**reuse** `login-logout` / clear tokens) · nav home — **không** POST `auth/logout` riêng trên slug này trừ reuse.

## 4. Action tree

Xem `specs/_data-analy/toi-thiet-bi-action-tree.md`.

## 5. Gaps

| ID | Default |
|----|---------|
| GAP-F-TTB-01 Copy device | Web «trình duyệt» → native «thiết bị / cài đặt» |
| GAP-F-TTB-02 revoke-all | BFF có · web không → **không** enqueue UI |
| GAP-F-TTB-03 Current revoke | Sau revoke current → reuse logout local · không orphan token |
| GAP-F-TTB-04 ipAddress | DTO có · web **không** render → **cấm** invent row |

## 6. Cấm

- ERP.WebService / Domains/Master · fork AuthController trên app  
- WebView HTML MFE · `mfeStdUrl` · `yarn start:std`  
- Invent `GET devices` RMMS · mock list SSOT  
- Gộp shell `toi` / sibling `toi-*` vào pack này  
- `UIAlert` / `AlertDialog` raw (kit confirm/toast)

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T07:41:34.437Z` |
