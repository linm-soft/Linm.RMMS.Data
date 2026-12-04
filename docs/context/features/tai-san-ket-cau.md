# Mobile hub Kết cấu hạ tầng — Feature Context

> **Slug:** `tai-san-ket-cau` · **BY-URL:** `/tai-san/ket-cau` · **kind:** **hub**  
> **Web SSOT:** `WebRmmsAssetKcht/AssetKchtPage.tsx` · LOOKUP `ASSET_KCHT_LOOKUP_STATIC` · formOptions `web-rmms-asset-kcht`  
> **≠** desktop `asset-kcht-dashboard` `/so-ts/hang-muc` · **≠** overwrite peer `web-rmms-asset-kcht` owner  
> **BFF:** `mobile-bff/api/v1` · `GET integration/asset-types` · **cấm ERP.*** · **cấm** invent `api/v1/asset/kcht`

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Hub type-grid KCHT phone — Live catalog loại · search client · tap → list `?type=` |
| Persona | Tuần đường · Hạt QLĐB · Văn phòng Khu IV |
| Entry | hub `tai-san` tileKcht · alias native `/asset/kcht` |
| DoD | Auth · GET asset-types pageSize=200 · search AK-03 · grid AK-04 · empty/error AK-05 · tap AK-06 → `tai-san-danh-sach?type=` · **không** CRUD loại |

## 2. Zones (web)

| Zone / id | UI | Note |
|-----------|-----|------|
| Guest `akGuestGate` | Empty + CTA Đăng nhập → `/trang-chu` | auth |
| Search `AK-03` | SearchText client fold name/code | optional P1 · **không** API search |
| Loading `akLoading` | Đang tải… | first load |
| Grid `AK-04` | tiles icon + label | Live items |
| Empty/error `AK-05` | empty / emptyFilter / error + retry | toast loadError · **cấm** alert |
| Tap `AK-06` | tile → peer list | `paths.listByType(code)` |
| Header back | Quay lại | → hub `/tai-san` |

## 3. API (URL-MAP)

| Zone | Method | `{BffPrefix}` path |
|------|--------|--------------------|
| Type grid | GET | `integration/asset-types?page=1&pageSize=200` |

**Cấm** invent kcht controller · bind POST/PUT/DELETE asset-types trên slug · hardcode count 32/36 SSOT.

## 4. Gaps

| ID | Note | Default |
|----|------|---------|
| GAP-F-KCHT-01 | Tap loại → list vs passport | **RESOLVED:** peer `tai-san-danh-sach?type={code}` · passport out P1 |
| GAP-F-TSKC-01 | CTX file missing at enqueue | **this turn** seed từ AssetKchtPage + peer `web-rmms-asset-kcht.md` |
| GAP-F-TSKC-02 | packKind web peer `list` vs BY-URL/STATUS `hub` | Native **hub** (type-grid browse · no CRUD) |

## 5. Cấm

- Gộp sibling list/collect/ai/adjust vào pack  
- Gộp desktop hang-muc / Activity `/cuc/tai-san`  
- ERP.* · mfeStdUrl · typed CRUD new_page · `alert` · demo «32» count SSOT

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T15:35:06.854Z` |
