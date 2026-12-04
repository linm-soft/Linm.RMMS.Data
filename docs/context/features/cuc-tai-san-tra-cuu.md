# Feature context — cuc-tai-san-tra-cuu

> **Slug:** `cuc-tai-san-tra-cuu` · **Wave:** Cục · Tài sản · Tra cứu  
> **Status:** data_analy · **packKind:** `list` · **changeScope:** `new_page` (native)  
> **Demo:** **N/A** · web SSOT `AssetSearchListPage.tsx` · **cấm** re-scan DemoRoot  
> **Web peer:** `Linm.Web.RMMS.Mobile` · route `/cuc/tai-san/tra-cuu` · `data-testid=cuc-tai-san-tra-cuu` · zones `PH-01..05`  
> **Twin:** `/hoat-dong/tai-san/tra-cuu` · cùng page · slug `hoat-dong-tai-san-tra-cuu`  
> **Native:** iOS + Android · zone `#sc-cuc-tai-san-tra-cuu` · **cấm** mfeStdUrl  
> **BE / BFF:** URL-MAP `GET /asset/road-assets` · Mobile.Bff `mobile-bff/api/v1` · Asset · **cấm ERP.***  
> **Lookup:** `ASSET_SEARCH_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')`  
> **Entry:** `cuc-tai-san` hub row `data-field=assetSearch`  
> **thisAction:** List RO road-assets · search + pager · row → detail · **cấm** gộp detail / typed CRUD / invent filter Kind B

## 1. Mục tiêu

Màn **tra cứu, thống kê tài sản** (read-only): auth gate, search mã/loại/tuyến, `GET asset/road-assets` (`search`/`page`/`pageSize=20`), card hàng `code|name|type|routeName`, empty/error/retry, pager. Row tap → detail sibling. Không create/edit/delete trên slug này · **cấm** invent `type=` / Kind B filter không có trên web list P1.

## 2. changeScope HARD

| | |
|--|--|
| Scope | `new_page` native · web `AssetSearchListPage` live |
| Cấm | invent path ≠ `asset/road-assets` · ERP.* · `demoItems` SSOT · mfeStdUrl · watermark · typed CRUD · invent export/config |
| Sibling | `cuc-tai-san-tra-cuu-detail` (row) · twin `hoat-dong-tai-san-tra-cuu` — enqueue `pending_confirm` · **cấm** auto start |

## 3. Màn / zone

| Id | Surface | Việc |
|----|---------|------|
| `#sc-cuc-tai-san-tra-cuu` / `PH-01` | list full · dual | root section |
| title | Text | LOOKUP `assetSearch.title` = Tra cứu, thống kê tài sản |
| search `PH-02` | SearchText + submit Tìm | placeholder `assetSearch.searchPh` · **không** invent LinErpListFilterBar Kind B |
| list `PH-03` | List cards | GET road-assets · row `code`/`name`/`type` chip/`route` |
| empty/error `PH-04` | EmptyChrome + retry | LOOKUP empty / loadError / retry |
| pager `PH-05` | Pagination | prev/next · `pageOf` |
| navBack | Back | → hub `cuc-tai-san` |

**tabs:** none · 1 surface list.

## 4. Real-data bind (cite analy)

| uiField | Source |
|---------|--------|
| search | local draft → GET `search` |
| items[].code / name / type / route · routeName | GET `asset/road-assets` |
| empty / error / retry | LOOKUP · 0 rows / fail |
| page / pageSize | pager · PAGE_SIZE **20** |

**offline:** error path · không hardcode list. **map:** none trên list (pin map = detail sibling). **progress:** none.

## 5. Out of scope

- Detail GET by id — `cuc-tai-san-tra-cuu-detail`
- POST/PUT/DELETE road-assets · collect/AI/adjust — owners khác
- Twin route body — share page · slug `hoat-dong-tai-san-tra-cuu`
- invent type/zone filter · Xuất Excel · Config lưới · summary-by-type trên list P1

## Cite

- `specs/_data-analy/cuc-tai-san-tra-cuu-{control-hint,real-data,bff-endpoints,action-tree}.md`
- Web: `AssetSearchListPage.tsx` · `lookupStatic.ts` · `paths.ts` · `AssetHubPage.tsx`
- BE: `RoadAssetsController` `[Route("api/v1/asset/road-assets")]` · BFF `RoadAssetsMobileController`

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-18T22:03:54.357Z` |
