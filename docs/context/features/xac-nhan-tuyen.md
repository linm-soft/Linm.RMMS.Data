# Xác nhận tuyến — Feature Context (mobile · web `/xac-nhan-tuyen`)

> **Slug:** `xac-nhan-tuyen` · **Module:** WebRmmsRouteConfirm → native dual · **Phase:** web-mobile-to-native  
> **Status:** CTX analy · **sourceKind:** MFE `RouteConfirmPage` · BY-URL `/xac-nhan-tuyen`  
> **Kind:** **sheet** — form xác nhận / cập nhật tuyến + lý trình · POST route-confirm · **cấm** typed CRUD / ERP.*  
> **Sources:** `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsRouteConfirm/RouteConfirmPage.tsx` · `lookupStatic.ts` · `services/auth/roleGate.ts` · `shared/chainage/RouteChainageField.tsx` · `specs/_web-mobile-to-native/URL-MAP.md` · `BY-URL.md` · HDSD `docs/hdsd/web-m/day-du`  
> **Demo:** N/A (web page live = zone SSOT) · zone `ROUTE-CONFIRM` · `data-feature=web-rmms-route-confirm` · `data-phone-frame=430`  
> **API host:** `{BffPrefix}=mobile-bff/api/v1` · GET `auth/profile` (hydrate) · POST `integration/users/me/route-confirm` · GET `integration/road-routes/search` (lookup) · **cấm invent** · **cấm ERP.***  
> **Entry:** shell gate `needsRouteConfirm` · sibling `toi-ly-trinh?cap-nhat=1` · **không** gộp shell / `toi-ly-trinh`

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Chốt tuyến + lý trình (hoặc khai báo quản lý) trước hub / khi cập nhật từ «Lý trình của tôi» |
| Persona | Staff đã login · `routeRequired` theo title · manager optional segments |
| App hiện có | Web MFE `/xac-nhan-tuyen` live · native **chưa** pack |
| DoD | Dual SwiftUI + Compose · kit LargeTitle / checkbox / multi-row RouteChainage / PrimaryButton · hydrate GET profile · POST confirm · hide tab bar |
| Align | Native only · **cấm** `mfeStdUrl` · mirror web validation + copy VN |
| Query | `?cap-nhat=1` → title **Cập nhật** · success/back → `/toi/ly-trinh` · else title **Xác nhận** · → `/trang-chu` |
| Sibling RO | `toi-ly-trinh` — chỉ đọc; write **ở đây** |

## 2. Design / UI (`ROUTE-CONFIRM`)

| Zone / id | Copy VN | Ghi |
|-----------|---------|-----|
| root | Xác nhận tuyến | page · `data-testid=rmms-route-confirm-page` |
| headerConfirm / headerUpdate | Xác nhận / Cập nhật | shell title theo query |
| lead | Xác nhận tuyến và lý trình trước khi vào màn hình. | caption |
| manager | Tôi là quản lý | Checkbox · bind `isManager` |
| needOne / managerHint | Phải có ít nhất 1 tuyến… / Tuyến… không bắt buộc | hint theo `profile.routeRequired` |
| routeItem N | Tuyến N | row header |
| removeRoute | Xóa tuyến | secondary |
| RouteChainageField span | Tuyến đường · Từ km · Đến km · Lấy vị trí | shared · search road-routes |
| addRoute | Thêm tuyến | secondary |
| save | Xác nhận | PrimaryButton · saving «Đang lưu…» |
| formError | needOne / needRoute / kmOrder / saveError | inline error · **không** raw alert |

**Không** trên web UI (cấm invent ship): filter bar · export toolbar · typed CRUD master · map full-screen · GIS draw.

## 3. API (cấm invent)

| Method | `{BffPrefix}` path | Downstream | Ghi |
|--------|--------------------|------------|-----|
| GET | `auth/profile` | Auth + `AuthProfileEnrichMiddleware` ← RMMS `integration/users/me` | hydrate `segments` · `isDeclaredManager` · `routeRequired` · `routeConfirmedAt` · `needsRouteConfirm` |
| POST | `integration/users/me/route-confirm` | RMMS `AppUsersController.ConfirmRoute` · DOMAIN Integration | body `{ isManager, segments[{ routeCode, kmFrom, kmTo }] }` |
| GET | `integration/road-routes/search` | RMMS road-routes | lookup trong `RouteChainageField` |

DTO write:

| Field | Type | UI |
|-------|------|-----|
| `isManager` | bool | checkbox «Tôi là quản lý» |
| `segments[].routeCode` | string | search chọn tuyến |
| `segments[].kmFrom` / `kmTo` | number | Từ km / Đến km |

## 4. Action tree

Xem `specs/_data-analy/xac-nhan-tuyen-action-tree.md`.

## 5. Gaps

| ID | Default |
|----|---------|
| GAP-F-XNT-01 Validation | Mirror web: needOne / needRoute / kmOrder · **cấm** invent copy khác |
| GAP-F-XNT-02 Manager | `isManager` → segments optional · empty rows OK khi manager |
| GAP-F-XNT-03 Nav modes | gate → `/trang-chu` · `cap-nhat=1` → `/toi/ly-trinh` · hide tab bar |
| GAP-F-XNT-04 Chainage kit | Reuse shared RouteChainage (search + span + locate) · **cấm** invent form riêng |
| GAP-F-XNT-05 Hydrate | Prefill từ `profile.segments` / `isDeclaredManager` khi có |

## 6. Cấm

- ERP.WebService / Domains/Master · invent `xac-nhan-tuyen` RMMS controller  
- WebView HTML MFE · `mfeStdUrl` · `yarn start:std`  
- Gộp shell gate / `toi-ly-trinh` / `cau-hinh-chuc-vu` vào pack  
- Typed CRUD Kind A–G · export toolbar · filter bar  
- `UIAlert` / `AlertDialog` raw  

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T16:57:55.586Z` |
