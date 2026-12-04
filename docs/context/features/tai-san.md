# Mobile hub Tài sản — Feature Context

> **Slug:** `tai-san` · **BY-URL:** `/tai-san` · **kind:** **hub**  
> **Web SSOT:** `WebRmmsAssetHub/AssetHubPage.tsx` · commit `aeb925f656c806a46ec5321503a7d927befff50f`  
> **≠** `cuc-tai-san` / `hoat-dong-tai-san` (ActivityAsset) · **≠** overwrite peer `asset-hub` owner  
> **BFF:** `mobile-bff/api/v1` · proxy `integration/*` · `ai-vision/*` · **cấm ERP.*** · **cấm** invent `api/v1/asset-hub`

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Hub Tài sản phone — wallet Live + tiles nav sibling + row GIS + AI pending Draft |
| Persona | Tuần đường · Hạt QLĐB |
| Entry | `trang-chu` / shell · alias native `/asset` |
| DoD | Auth · wallet (route title + type count) · 5 tiles · row `/ban-do` · optional AH-07 Draft · reload · **không** CRUD trên hub |

## 2. Zones (web)

| Zone / id | UI | Sibling route |
|-----------|-----|---------------|
| Guest `ahGuestGate` | Empty + CTA Đăng nhập → `/trang-chu` | auth |
| Wallet `AH-02`…`AH-04` | eyebrow · title · subtitle | display |
| Grid Tra cứu `AH-05` | tileKcht · tileList | `/tai-san/ket-cau` · `/tai-san/danh-sach` |
| Grid Thu thập | tileCollect · tileAi | `/tai-san/thu-thap` · `/tai-san/ai` |
| Grid Quản lý | tileAdjust | `/tai-san/dieu-chinh` |
| Row `AH-06` `rowGis` | Xem bản đồ | `/ban-do` (**done**) |
| Pending `AH-07` | list Draft + CTA | hitl `/:id` · CTA → `/tai-san/ai` |
| Header reload | Làm mới | re-GET wallet + candidates |

## 3. API hub (URL-MAP)

| Zone | Method | `{BffPrefix}` path |
|------|--------|--------------------|
| Wallet title | GET | `integration/road-routes/search?page=1&pageSize=1` |
| Wallet count | GET | `integration/asset-types?page=1&pageSize=1` → `totalCount` |
| AI pending | GET | `ai-vision/asset-candidates?status=Draft&page=1&pageSize=20` |

**Cấm** invent hub summary controller · bind CRUD road-assets trên slug này.

## 4. Gaps

| ID | Note | Default |
|----|------|---------|
| GAP-F-TS-01 | Wallet title = first road-route row (web) · org contract | giữ parity web · **không** invent org API |
| GAP-F-TS-02 | Count demo «32» vs Live totalCount | bind Live count · LOOKUP fmt `{count} loại tài sản` |

## 5. Cấm

- Gộp sibling sheets/lists vào pack hub  
- Gộp Activity `/cuc/tai-san`  
- ERP.* · mfeStdUrl · typed CRUD new_page trên hub · `alert`

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T13:42:04.981Z` |
