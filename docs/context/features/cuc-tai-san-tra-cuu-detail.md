# Feature context — cuc-tai-san-tra-cuu-detail

> **Slug:** `cuc-tai-san-tra-cuu-detail` · **Wave:** Cục · Tài sản · Tra cứu · Detail  
> **Status:** data_analy · **packKind:** `sheet` · **changeScope:** `new_page` (native)  
> **Demo:** **N/A** · web SSOT `AssetSearchDetailPage.tsx` · **cấm** re-scan DemoRoot  
> **Web peer:** `Linm.Web.RMMS.Mobile` · route `/cuc/tai-san/tra-cuu/:id` · `data-testid=cuc-tai-san-tra-cuu-detail` · zone `PH-10`  
> **Twin:** `/hoat-dong/tai-san/tra-cuu/:id` · cùng page · slug `hoat-dong-tai-san-tra-cuu-detail`  
> **Native:** iOS + Android · zone `#sc-cuc-tai-san-tra-cuu-detail` · **cấm** mfeStdUrl  
> **BE / BFF:** URL-MAP `GET /asset/road-assets/{id}` · Mobile.Bff `mobile-bff/api/v1` · Asset · **cấm ERP.***  
> **Lookup:** `ASSET_SEARCH_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')`  
> **Entry:** list `cuc-tai-san-tra-cuu` row → `assetSearchDetailPath`  
> **thisAction:** Sheet RO road-assets by id · hide-null fields · pin map CTA · **cấm** typed CRUD / invent export

## 1. Mục tiêu

Màn **chi tiết tài sản** (read-only): auth gate, `GET asset/road-assets/{id}`, field RO (code/name/type/route/km/status/gps/updated) hide-null, empty miss + retry, CTA «Xem trên bản đồ» → `/gis?focus={id}` khi có lat/lng. Không create/edit/delete trên slug này.

## 2. changeScope HARD

| | |
|--|--|
| Scope | `new_page` native · web `AssetSearchDetailPage` live |
| Cấm | invent path ≠ `asset/road-assets/{id}` · ERP.* · `demoItems` SSOT · mfeStdUrl · watermark · typed CRUD · invent export/edit |
| Sibling | parent `cuc-tai-san-tra-cuu` · twin `hoat-dong-tai-san-tra-cuu-detail` — enqueue `pending_confirm` · **cấm** auto start |

## 3. Màn / zone

| Id | Surface | Việc |
|----|---------|------|
| `#sc-cuc-tai-san-tra-cuu-detail` / `PH-10` | sheet full · dual | root section |
| title | Text | LOOKUP `assetSearch.detailTitle` = Chi tiết tài sản |
| fields | DetailField RO | code · name · type · route · km · status · gps · updated · hide null |
| empty/error | EmptyChrome + retry | LOOKUP `detailMiss` / `loadError` / `retry` |
| pinMap | PrimaryButton | LOOKUP `pinMap` · disabled nếu không coords · → gis focus |
| navBack | Back | → list `cuc-tai-san-tra-cuu` |

**tabs:** none · 1 surface sheet.

## 4. Real-data bind (cite analy)

| uiField | Source |
|---------|--------|
| id | path param → GET `{id}` |
| code / name / type / route / km / status / gps / updatedAt | GET `asset/road-assets/{id}` |
| empty / error / retry | LOOKUP · null/404 / fail |
| pinMap | nav `/gis?focus={id}` khi lat+lng |

**offline:** error path · không hardcode DTO. **map:** CTA nav only · **không** embed map P1. **progress:** none.

## 5. Out of scope

- List search/pager — `cuc-tai-san-tra-cuu`
- POST/PUT/DELETE road-assets · collect/AI/adjust — owners khác
- Twin route body — share page · slug `hoat-dong-tai-san-tra-cuu-detail`
- invent edit form · Xuất Excel · embed map engine

## Cite

- `specs/_data-analy/cuc-tai-san-tra-cuu-detail-{control-hint,real-data,bff-endpoints,action-tree}.md`
- Web: `AssetSearchDetailPage.tsx` · `lookupStatic.ts` · `paths.ts`
- BE: `RoadAssetsController` `[Route("api/v1/asset/road-assets")]` GET `{id}` · BFF `RoadAssetsMobileController`

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-18T22:59:21.438Z` |
