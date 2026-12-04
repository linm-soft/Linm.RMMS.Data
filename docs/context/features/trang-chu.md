# Trang Chủ — Feature Context (native · web `/trang-chu`)

> **Slug:** `trang-chu` · **Module:** Web-mobile Home hub → native dual  
> **Status:** data_analy · **sourceKind:** web `HomePage` SSOT · demo **N/A**  
> **Kind:** **hub** — tab **Trang Chủ** · BY-URL `/trang-chu` · **cấm** Lin* list / Kind A–G / ERP.* · **≠** web KPI `dashboard`  
> **Sources:** `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsHome/HomePage.tsx` · `GuestHome` · `StaffHero` · `SuperviseHomeCard` · `paths.ts` · URL-MAP · BY-URL  
> **API host:** `{BffPrefix}=mobile-bff/api/v1` · BE `Linm.RMMS.WebService` · **cấm ERP.*** · **cấm invent**  
> **Peer P1:** `home` (`#sc-home`) — **không** gộp / overwrite

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Hub **Trang Chủ** theo roleCaps/menuMode: guest (FAQ · privacy · đăng nhập) · staff (hero · quick · giám sát cards · lưới nghiệp vụ · wallet) → sibling BY-URL |
| Persona | Guest · Tuần đường · Tuần kiểm · Quản lý / Hạt |
| DoD | Dual SwiftUI + Compose · kit map dual · live GET profile / notify overview / wallet routes+types · **không** gộp màn sibling |
| Align | Native only · **cấm** `mfeStdUrl` |
| API (slug này) | `GET auth/profile` · `GET notification/overview` · `GET integration/road-routes/search` · `GET integration/asset-types` |

## 2. Design / UI (zones web)

| Zone | Copy / control | Ghi |
|------|----------------|-----|
| HM-00 | phone frame · `data-feature=web-rmms-home` | ≤430 web; native full |
| Guest | FAQ sheet · privacy sheet · CTA Đăng nhập | static `HOME_LOOKUP_STATIC` · → `dang-nhap` |
| HM-06 hero | orgSignal · profile.fullName · activeView chip · signal | token + GET enrich · chip → `web-rmms-role-gate` |
| Quick | Điểm tuần · Ghi sự cố | staff + showPatrol · → `tuan-duong` · `van-de-moi` |
| LAY-SUP | Giám sát cards | quan-ly / tuan-kiem modes · → `giam-sat-*` |
| Grid | Ô theo roleCaps | camera · asset dash · tuần đường · tuần kiểm · phiếu/sổ · công việc · vấn đề · tài sản · lưu trữ · nghiệm thu · giao việc |
| Wallet HM-05 | Hồ sơ tài sản · title route · subtitle count | → `tai-san` · live search + asset-types |
| Foot | Phiên bản… | watermark · **cấm** ship |
| Tab | Trang Chủ | `shell-tabs` chrome · **không** enqueue |

## 3. API (cấm invent)

| Method | `{BffPrefix}` path | Thuộc slug |
|--------|--------------------|------------|
| GET | `auth/profile` | **`trang-chu`** (displayName · roleCaps · viewRole) |
| GET | `notification/overview` | **`trang-chu`** prefetch / loadError · badge owner shell/`thong-bao` |
| GET | `integration/road-routes/search?page=1&pageSize=1` | wallet title |
| GET | `integration/asset-types?page=1&pageSize=1` | wallet `totalCount` |
| — | patrol / incident / maintenance / asset deep | sibling packs — **không** gọi turn hub |

## 4. Action tree

Xem `specs/_data-analy/trang-chu-action-tree.md`. Hub **không** implement màn sibling.

## 5. Gaps

| ID | Default |
|----|---------|
| GAP-F-TC-01 Peer `home` | Giữ pack P1 riêng · Design map zone web→native · **cấm** overwrite `home` |
| GAP-F-TC-02 Foot watermark | **Cấm** ship «Phiên bản…» |
| GAP-F-TC-03 Query `tuan-kiem?group=` | Cùng slug `tuan-kiem` · filter local sibling |

## 6. Cấm

- ERP.WebService / Domains/Master · invent `api/v1/home`  
- `mfeStdUrl` · WebView demo HTML  
- Gộp sibling screens vào slug `trang-chu`  
- Watermark · «Có mạng» · enqueue submit/API (**GAP-MOB-ACT-07**)

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `qa` | `await_confirm` | `2026-11-18T12:43:53.329Z` |
