# Tôi — Feature Context (mobile shell · web `/toi`)

> **Slug:** `toi` · **Module:** WebRmmsShell Me tab → native dual · **Phase:** web-mobile-to-native  
> **Status:** CTX analy · **sourceKind:** MFE `MeTabPage` · BY-URL `/toi`  
> **Kind:** **shell** — tab **Tôi** · **cấm** web Kind A–G / Lin* list / ERP.*  
> **Sources:** `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsShell/MeTabPage.tsx` · `specs/_web-mobile-to-native/URL-MAP.md` · `BY-URL.md`  
> **Demo:** N/A (web page live = zone SSOT) · zone `DES-MOB-ME` · `#meRoot`  
> **API host:** `{BffPrefix}=mobile-bff/api/v1` · Auth rewrite · **cấm ERP.*** · **cấm** invent path  
> **Peer P1:** slug `me` (mobile-p1 hub) — **không** gộp artifact; queue slug = `toi`

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Shell **Tôi**: hero tên phiên · org/signal · chọn view · hàng điều hướng sibling · Đăng xuất |
| Persona | Tuần đường · Tuần kiểm · Quản lý · Cục · hiện trường |
| App hiện có | Web MFE `/toi` live · native P1 có `me` riêng · **chưa** pack `specs/toi` native |
| DoD | Dual SwiftUI + Compose · kit LargeTitle/ListRow/Toast · GET `auth/profile` (enriched) · logout reuse |
| Align | Native only · **cấm** `mfeStdUrl` · brand shell login = `logo/mobile` AppIcon (peer login) |
| API | GET `auth/profile` · logout POST = slug `login-logout` **không** gộp |

## 2. Design / UI (`#meRoot` · `data-zone=DES-MOB-ME`)

| Zone / id | Copy VN | Ghi |
|-----------|---------|-----|
| `#meProfile` hero | Tên · view đang xem · orgId · tín hiệu | `data-field=profile.fullName` · `activeView` · `orgSignal` |
| `#meLoginCta` | Đăng nhập | Guest only → login sheet / slug `login` |
| `data-field=views` | Views · tile Tuần đường / Tuần kiểm / Quản lý / Cục | Local `viewRole` · **không** API |
| `#meChucVu` | Cấu hình chức vụ | `isLinmSoftSession` only → `/cau-hinh-chuc-vu` |
| `#meMimic` | Mimic user | Host only → `/web-rmms-role-gate` |
| `#meOffline` | Hàng đợi mất sóng | → `/luu-tru` (`luu-tru`) · meta = pending count |
| `#meSignal` | Tín hiệu | Chrome OS · **cấm** ship copy «Có mạng» → Tốt/TB/Yếu/Mất mạng |
| `#meNotify` | Thông báo | → `/thong-bao` (`thong-bao`) · badge unread |
| `#meFeedback` | Góp ý hệ thống | → `/toi/gop-y` (`toi-gop-y`) |
| `#meChainage` | Xem lý trình của tôi | → `/toi/ly-trinh` (`toi-ly-trinh`) |
| `#meDevices` | Thiết bị đăng nhập | → `/toi/thiet-bi` (`toi-thiet-bi`) |
| `#mePassword` | Đổi mật khẩu | → `/toi/doi-mat-khau` (`toi-doi-mat-khau`) |
| `#meInfo` | Cập nhật thông tin | → `/toi/cap-nhat` (`toi-cap-nhat`) |
| `#meLogout` | Đăng xuất | Confirm → `reuse=login-logout` |

Tab chrome shell = `shell-tabs` — **không** enqueue.

## 3. API (cấm invent)

| Method | `{BffPrefix}` path | Host | Thuộc slug |
|--------|--------------------|------|------------|
| GET | `auth/profile` | Auth NuGet `GetProfile` + `AuthProfileEnrichMiddleware` | **`toi`** (display tên · roleCaps · jobTitle*) |
| POST | `auth/logout` | Auth NuGet | **`login-logout`** — **cấm** gọi turn `toi` |
| — | sibling routes | theo URL-MAP | `toi-*` · `thong-bao` · `luu-tru` · `cau-hinh-chuc-vu` · `web-rmms-role-gate` |

DTO profile (Auth + enrich): `fullName` · `phoneNumber` · `jobTitleCode` · `jobTitleName` · `roleCaps` · company từ token (`companyId` pill).  
View tiles = **local session** (`writeViewRole`) — **không** invent BFF.

## 4. Action tree

Xem `specs/_data-analy/toi-action-tree.md`. Hub/shell `toi` **không** implement màn sibling.

## 5. Gaps

| ID | Default |
|----|---------|
| GAP-F-TOI-01 Signal copy | Web `Có mạng` → native **Tốt / Trung bình / Yếu / Mất mạng** (parity login/me) |
| GAP-F-TOI-02 Views local | Không API · Design/Dev wire session only |
| GAP-F-TOI-03 Logout POST | Slug `login-logout` · confirm UI trên shell |
| GAP-F-TOI-04 Peer `me` | P1 `#sc-me` khác pack — **cấm** overwrite `me-*` artifacts |

## 6. Cấm

- ERP.WebService / Domains/Master · fork AuthController  
- WebView HTML MFE · `mfeStdUrl` · `yarn start:std`  
- Gộp sibling `toi-*` / `thong-bao` / `luu-tru` vào slug `toi`  
- Watermark «bản Gói N» · «Có mạng» làm hạng tín hiệu ship  
- `UIAlert` / `AlertDialog` raw (kit confirm/toast)

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-18T11:41:50.182Z` |
