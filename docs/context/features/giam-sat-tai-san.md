# Context — giam-sat-tai-san (mobile · Thông tin tài sản · VN route `/giam-sat/tai-san`)

| Field | Value |
|-------|-------|
| feature | `giam-sat-tai-san` |
| title | [Mobile] Thông tin tài sản (Giám sát) |
| webPage | `SuperviseAssetDashPage` · MFE `Linm.Web.RMMS.Mobile` · route `/giam-sat/tai-san` |
| peer | `web-rmms-supervise.md` · `supervise.md` / `giam-sat` (list) · **≠** hub `tai-san` (AssetHub) · **≠** `cuc-tai-san` |
| BY-URL | `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` row `/giam-sat/tai-san` |
| packKind | **`hub`** |
| changeScope | `new_page` (greenfield specs slug · **cấm** typed CRUD) |
| demo | **N/A** — live SuperviseAssetDashPage · **cấm** demo HTML SSOT |
| domain | Gis — DOMAIN-MAP **Gis** |
| BE | `Linm.RMMS.WebService` · `GisMapController` `[Route("api/v1/gis")]` · `GET summary-by-type` — **cấm ERP.*** |
| BFF | `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1` proxy |
| native | iOS/Android supervise asset dash · **cùng** BFF `gis/summary-by-type` |

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Màn **Thông tin tài sản** theo route VN `/giam-sat/tai-san` = web `SuperviseAssetDashPage`: tổng số + danh sách loại TS (count) · tap loại → `/tai-san/danh-sach?type=` · segment Bản đồ → `/ban-do` · guest gate |
| Persona | Hạt trưởng giám sát / quản lý |
| Entry | Segment / tile từ `giam-sat` · shell `/giam-sat/tai-san` |
| DoD P1 | Live GET `gis/summary-by-type` · total + rich cards sort by count · empty/error/retry · guest login · dual chrome · **cấm** invent `api/v1/giam-sat-tai-san` · **cấm** mfeStdUrl · **cấm** typed CRUD trên hub |

## 2. Zones (ids)

| Id | Zone | Notes |
|----|------|-------|
| GSTS-00 | screen | `#sc-supervise-asset-dash` · packKind hub |
| GSTS-01 | top / shell | Title **Thông tin tài sản** · Back → `giam-sat` |
| GSTS-02 | guest | Empty + CTA Đăng nhập → `/dang-nhap` |
| GSTS-03 | segment | **Danh sách** (this on) ↔ **Bản đồ** → `/ban-do` |
| GSTS-04 | total | label Tổng số + count (`totalCount` hoặc sum items) |
| GSTS-05 | type rows | rich card · icon · type label · count · tap → list `?type=` |
| GSTS-06 | empty | Chưa có số liệu + hint |
| GSTS-07 | loading / error | loading text · error + Retry → re-GET |

**OUT:** typed CRUD · invent supervise-asset API · ERP.* · mfeStdUrl · WebView · gộp AssetHub `tai-san` · bind `asset/road-assets` list trên slug này · FilterBar/export

## 3. API live (cite)

| Method | Path | Downstream |
|--------|------|------------|
| GET | `gis/summary-by-type` | `GisMapController.GetSummaryByType` · optional `zoneOrgCode` / `route` |
| — | local | segment map → `/ban-do` · row → `/tai-san/danh-sach?type=` · guest → `/dang-nhap` |

URL-MAP: `GET /gis/summary-by-type`. DTO: `items[]` (`type`, `layerCode?`, `assetCode?`, `count`, `mode?`) · `totalCount?`. **Cấm** invent dash resource · **cấm** primary `asset/road-assets/summary-by-type` trên slug này (web SSOT = gis).

## 4. Gaps

| ID | Default |
|----|---------|
| GAP-CTX-GSTS-01 | CTX tạo từ BY-URL + SuperviseAssetDashPage (file trước đó thiếu) |
| GAP-MOB-GSTS-PEER-01 | ≠ hub `tai-san` AssetHub — chỉ dash count giám sát · **không** wallet/tiles hub |
| GAP-MOB-GSTS-NAV-01 | Row → `tai-san-danh-sach?type=` sibling · segment map → `ban-do` cite |
| GAP-MOB-GSTS-LABEL-01 | `assetTypeLabel(type)` + icon `assetCode` / fallback — client map · **không** invent label API |
| GAP-MOB-GSTS-EMPTY-01 | empty + hint · hub vẫn mở · error → Retry · **cấm** fake counts |

<!-- context: giam-sat-tai-san · data_analy task_fece9d2c · 2026-11-19 -->

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T19:23:51.998Z` |
