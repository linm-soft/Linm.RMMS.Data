# Mobile — Thêm tài sản thủ công (`tai-san-thu-thap`)

> **Slug:** `tai-san-thu-thap` · **BY-URL:** `/tai-san/thu-thap` · **kind:** **sheet**  
> **Web SSOT:** `WebRmmsAssetCollect/AssetCollectPage.tsx` · commit `aeb925f656c806a46ec5321503a7d927befff50f`  
> **Peer cite:** mobile P1 `asset-collect.md` · web delta `web-rmms-asset-collect.md` · hub `tai-san` · **≠** overwrite  
> **BFF:** `mobile-bff/api/v1` · `RoadAssetsMobileController` + Integration catalog · BE `Linm.RMMS.WebService` Asset · **cấm ERP.***  
> **demo:** N/A · **mfeStdUrl:** — (native · **cấm**)

## 1. Mục tiêu

Form **Thêm tài sản thủ công**: tên · loại · tuyến SearchInput · Km · tình trạng · GPS ghim · ảnh local · CTA POST create · Pattern B validate · **cấm** invent CollectController / media path · **cấm** gộp AI / adjust / list.

## 2. Zones (web AC-*)

| Zone | UI |
|------|-----|
| AC-01 | Top bar Back → hub `/tai-san` |
| AC-02 | Name * Text |
| AC-03 | Type * Select · `GET integration/asset-types` |
| AC-04 | Route * SearchInput · `GET integration/road-routes/search` · optional prefill ca |
| AC-05 | KmFrom * · KmTo optional |
| AC-06 | Status * Select · `GET asset/road-assets/init-data` · default `tot` |
| AC-07 | GPS RO · geolocation · deny báo lúc submit |
| AC-08 | Photos local · upload media **GAP** |
| AC-09 | CTA Lưu · luôn bật (trừ `saving`) · `POST asset/road-assets` · `Source=manual` |
| AC-10 | Hủy → hub |
| errBanner | Pattern B `string[]` sau attempt |
| guest | gate + Đăng nhập → `/trang-chu` |
| leave | DES-LEAVE dirty confirm |

## 3. API (URL-MAP + page live)

| Surface | Method | `{BffPrefix}` path |
|---------|--------|--------------------|
| Init status | GET | `asset/road-assets/init-data` |
| Types | GET | `integration/asset-types` |
| Routes search | GET | `integration/road-routes/search` |
| Prefill ca (opt) | GET | `patrol/sessions` |
| Create | POST | `asset/road-assets` |
| List GET | GET | `asset/road-assets` — URL-MAP cite · **OUT** UI form collect |

Required body: `Name` · `Type` · `Route` · `KmFrom` · `Status` (+ Lat/Lng UI · Source→`manual`).

## 4. Gaps

| ID | Default |
|----|---------|
| GAP-F-TSTT-01 | Native dual parity AC-* · LOOKUP `ASSET_COLLECT_LOOKUP_STATIC` |
| GAP-F-TSTT-02 | Pattern B · CTA luôn bật · GPS deny báo lúc submit |
| GAP-F-TSTT-03 | Photo local P1 · media POST **MISSING** · GAP-MOB-ASSET-COLLECT-MEDIA-01 |
| GAP-F-TSTT-04 | Route SearchInput · no seed · missing → `--` |
| GAP-F-TSTT-05 | **cấm** invent path / Excel export / typed CRUD sibling |

## 5. Cấm

- Invent `api/v1/asset-collect` / CollectController  
- ERP.* · Finance `api/v1/assets` · `mfeStdUrl`  
- Fake toast 200 · gõ tay lat/lng · ship `demoItems`  
- Gộp AI / adjust / list · toolbar Excel  

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T20:30:57.698Z` |
