# Feature context — web-rmms-ph-net

> **Slug:** `web-rmms-ph-net` · **Wave:** PH-net (Hệ thống đường bộ thuộc Cục Đường bộ Việt Nam quản lý)  
> **Status:** draft → data_analy · **packKind:** `list` · **changeScope:** `edit_page`  
> **Demo:** N/A (master · **cấm** demo HTML / mock SSOT / dán JPEG tờ làm nền)  
> **MFE:** `Linm.Web.RMMS.Mobile` · khung phone `max-width` 430px · **cấm** iOS/Android native · **cấm** `/agent-qldb-workflow-mobile`  
> **BE:** `Linm.RMMS.WebService` + Mobile.Bff `:5202` · DOMAIN-MAP **Integration** (`road-route`) · **cấm ERP.*** / Domains/Master  
> **mfeStdRoute:** `/web-rmms-ph-net` · **mfeStdUrl:** `http://localhost:9301/web-rmms-ph-net`  
> **Queue:** `/agent-qldb-workflow` · alias `web-rmms-ph-net` · Dev `/agent-dev`  
> **Delta HARD:** 1 nút placeholder = 1 task · **chỉ** nút «Hệ thống đường bộ thuộc Cục Đường bộ Việt Nam quản lý» trên `/cuc/thong-tin` · cùng nút trên `/hoat-dong` **nếu** màn đó có (hiện **không** có)

## 1. Mục tiêu

Thay thẻ placeholder `data-placeholder="1"` (dòng phụ «Chưa có màn hình.») trên `/cuc/thong-tin` bằng **nav → màn list tra cứu mạng lưới / danh mục tuyến đường / phạm vi quản lý** (Live Integration `road-routes`). **Giữ** nhãn `net` + dòng phụ `netSub` trên tờ hub. **Cấm** làm nút placeholder khác trong task này. **Cấm** thay `/trang-chu` · **cấm** native.

## 2. Route map

| Id | Route | View / note |
|----|-------|-------------|
| PH-HUB | `/cuc/thong-tin` | `InfoHubPage` · hàng `infoNet` giữ copy `net`/`netSub` · bỏ wait/`Chưa có màn hình.` · wire → list |
| PH-LIST | `/cuc/mang-luoi` | product list · alias review `/web-rmms-ph-net` |
| PH-DETAIL | `/cuc/mang-luoi/:id` | optional RO detail · back → list |
| AUTH | `/dang-nhap?next=<path>` | khách chưa token · **replace** · next = `/cuc/thong-tin` hoặc `/cuc/mang-luoi` |
| PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** (không gate PH-net) |
| OUT-HOAT | `/hoat-dong` | **không** có nút PH-net · **không** thêm |

**Out:** nút works/map/hotline/plan/… · ERP Kind B filter · invent `PhNetController` · Web BFF client · POST/PUT/DELETE route trên slug này (P1 = RO tra cứu).

## 3. Nguồn SSOT (cite)

| Source | Path |
|--------|------|
| Tờ home-support | `docs/img/layout/home-support.jpg` · M2 hàng 1 |
| Parent layout | `docs/context/features/web-rmms-layout.md` · `infoNet` placeholder |
| MFE | `Linm.Web.RMMS.Mobile/src/pages/WebRmmsCucPublic/InfoHubPage.tsx` · `lookupStatic.ts` · `paths.ts` |
| DOMAIN-MAP | Integration `road-route` · peers cite `road-routes` (mobile-d/e, asset-collect) · **GAP** slug `web-rmms-ph-net` |
| BFF | Mobile.Bff `mobile-bff/api/v1/integration/road-routes/**` `:5202` · **cấm** Web BFF base |
| Catalog | LOOKUP_STATIC `web-rmms-cuc-public` keys `net` / `netSub` / `wait` / `infoTitle` |

## 4. API Live

| Surface | Prefix / path |
|---------|----------------|
| Mobile BFF | `http://localhost:5202` · `mobile-bff/api/v1` |
| Search/list | `GET integration/road-routes/search?search&page&pageSize` · fields Code/Name/RouteKind/RoadClass |
| List paged | `GET integration/road-routes` (optional pager) |
| Detail RO | `GET integration/road-routes/{id}` |
| Auth gate | session · `Navigate` → `/dang-nhap?next=…` · optional `GET auth/profile` |
| Write | **cấm** POST/PUT/DELETE trên feature này P1 |

GPS: **không** bắt trên list/hub. Map peer `/ban-do` = cite only · **cấm** deep từ task này ngoài wire hub→list.

## 5. UI HARD

- Phone frame `max-width: 430px`
- Nhãn: `useFormOptions('web-rmms-cuc-public')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX
- Hub row: giữ `net` + `netSub` · **bỏ** `wait` trên hàng đã wire
- List: search + rows Code/Name · meta RouteKind/RoadClass (= phạm vi/loại) · empty/error toast retry · **cấm** `window.alert`
- filterBar Kind B / DES-GRID: **N/A**

## 6. Delta vs code (edit_page)

| Area | Current | Target |
|------|---------|--------|
| `InfoHubPage` hàng 1 | `<article data-placeholder="1">` + `wait` | `InAppLink` → `/cuc/mang-luoi` · giữ ttl/sub · bỏ wait |
| Product list | missing | new page under CucPublic · Live road-routes |
| Auth | info gate `infoLogin` | list/detail gate `next=/cuc/mang-luoi` · public `/cuc` + hotline unchanged |
| `/hoat-dong` | no PH-net row | **no-op** |

## 7. DoD (data_analy)

- control-hint + real-data **done** · handoff compact  
- changeScope=`edit_page` · packKind=`list` · phone 430 · 1 nút only  
- PO/Design/Dev/QA **pending** (roleOnly)

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | `done` | `done` | `2026-11-13T21:58:35.287Z` |
| mobile | — | — | — |
