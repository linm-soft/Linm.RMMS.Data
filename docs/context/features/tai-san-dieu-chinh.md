# Mobile — Bớt hoặc sửa tài sản (`tai-san-dieu-chinh`)

> **Slug:** `tai-san-dieu-chinh` · **BY-URL:** `/tai-san/dieu-chinh` · **kind:** **list**  
> **Web SSOT:** `WebRmmsAssetAdjust/AssetAdjustPage.tsx` · commit `aeb925f656c806a46ec5321503a7d927befff50f`  
> **Peer cite:** mobile P1 `asset-adjust.md` (hub Cập nhật/bớt) · list peer `tai-san-danh-sach` · hub `tai-san` · **≠** overwrite  
> **BFF:** `mobile-bff/api/v1` · `RoadAssetsMobileController` · BE `Linm.RMMS.WebService` Asset · **cấm ERP.***  
> **demo:** N/A · **mfeStdUrl:** — (native · **cấm**)

## 1. Mục tiêu

Màn **Bớt hoặc sửa tài sản**: search debounce · list GET · pager pageSize **50** · **Sửa** → peer `tai-san-danh-sach?id=` · **Bớt** → modal soft DELETE · **cấm** PUT form / typed CRUD trên slug · **cấm** invent path `asset-adjust`.

## 2. Zones (web AA-*)

| Zone | UI |
|------|-----|
| AA-03 | Search debounce 320ms → GET `search` |
| AA-04 | List rows · code · type · route |
| AA-05 | Empty / error + retry |
| AA-06 | Bớt → open confirm |
| AA-07 | Sửa → `/tai-san/danh-sach?id=` |
| AA-08 | Confirm soft-delete · Hủy / Bớt |
| pager | prev/next · pageSize 50 |
| guest | gate + Đăng nhập → `/trang-chu` |

## 3. API (URL-MAP)

| Surface | Method | `{BffPrefix}` path |
|---------|--------|--------------------|
| List / search / pager | GET | `asset/road-assets?search&page&pageSize` |
| Bớt (soft) | DELETE | `asset/road-assets/{id}` |
| Sửa | — | nav peer `tai-san-danh-sach?id=` · **không** API trên slug |

**Cấm** invent path · PUT trên slug · ERP.* · demoItems SSOT · hard delete · system `confirm()`.

## 4. Gaps

| ID | Default |
|----|---------|
| GAP-F-TSDC-01 | Native dual parity web AA-* · LOOKUP `ASSET_ADJUST_LOOKUP_STATIC` |
| GAP-F-TSDC-02 | Sửa = reuse `tai-san-danh-sach` · **không** enqueue sheet |
| GAP-F-TSDC-03 | Soft DELETE + toast · **cấm** fake 200 |
| GAP-F-TSDC-04 | **cấm** typed CRUD / PUT form new_page trên slug |

## 5. Cấm

- Invent `api/v1/asset-adjust` / dedicated AdjustController  
- ERP.* · Finance `api/v1/assets` · `mfeStdUrl`  
- Hard delete · system alert  
- Ship list từ `demoItems` khi BFF live  
- Gộp thu thập / AI / list RO owner vào slug  
- Start sibling trước Approve (`GAP-MOB-ACT-06`) · enqueue DELETE submit feature (`GAP-MOB-ACT-07`)

<!-- context: tai-san-dieu-chinh mobile · data_analy 2026-11-19 -->

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T16:15:31.611Z` |
