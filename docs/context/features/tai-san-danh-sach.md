# Mobile — Danh sách tài sản (`tai-san-danh-sach`)

> **Slug:** `tai-san-danh-sach` · **BY-URL:** `/tai-san/danh-sach` · **kind:** **list**  
> **Web SSOT:** `WebRmmsAssetList/AssetListPage.tsx` · commit `aeb925f656c806a46ec5321503a7d927befff50f`  
> **Peer cite:** `web-rmms-asset-list.md` (web lane done) · hub `tai-san` tileList · **≠** overwrite `asset` Kind B desktop  
> **BFF:** `mobile-bff/api/v1` · `RoadAssetsMobileController` · BE `Linm.RMMS.WebService` Asset · **cấm ERP.***  
> **demo:** N/A · **mfeStdUrl:** — (native · **cấm**)

## 1. Mục tiêu

Màn **Danh sách + chi tiết RO** cùng slug `?id=` — search debounce · pager pageSize **50** · row → detail · pin `/ban-do?focus=` · **không PUT**.

## 2. Zones (web AL-*)

| Zone | UI |
|------|-----|
| AL-01/02 | Back → hub `/tai-san` · title LOOKUP |
| AL-03 | Search debounce 320ms → GET `search` |
| AL-04 / AL-06 | List cards · row tap `?id=` |
| AL-05 | Empty / error + retry |
| pager | prev/next · pageSize 50 |
| AL-10…13 | Detail RO fields + pin map · guest/error |
| Query | optional `type` / `zone` passthrough (deep-link) · **không** invent filter chips UI |

## 3. API (URL-MAP)

| Surface | Method | `{BffPrefix}` path |
|---------|--------|--------------------|
| List | GET | `asset/road-assets?search&page&pageSize&type&zoneOrgCode` |
| Detail | GET | `asset/road-assets/{id}` |
| Pin map | — | client nav `/ban-do?focus={id}` |

**Cấm** invent path · POST/PUT/DELETE trên slug · ERP.* · demoItems SSOT.

## 4. Gaps

| ID | Default |
|----|---------|
| GAP-F-TSDS-01 | Native dual parity web AL-* · LOOKUP `ASSET_LIST_LOOKUP_STATIC` |
| GAP-F-TSDS-02 | Detail same-slug · **không** enqueue sheet riêng |
| GAP-F-TSDS-03 | type/zone = query passthrough only · **cấm** Kind B filter bar P1 |

<!-- context: tai-san-danh-sach mobile · data_analy 2026-11-19 -->

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T14:18:53.999Z` |
