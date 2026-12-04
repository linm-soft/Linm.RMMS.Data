# Feature context — cuc-ke-hoach-thong-tin

> **Slug:** `cuc-ke-hoach-thong-tin` · **Wave:** Cục · Kế hoạch · Thông tin chung  
> **Status:** data_analy · **packKind:** `list` · **changeScope:** `new_page` (native)  
> **Demo:** **N/A** · web SSOT `PlanInfoListPage.tsx` · **cấm** re-scan DemoRoot  
> **Web peer:** `Linm.Web.RMMS.Mobile` · route `/cuc/ke-hoach/thong-tin` · `data-testid=cuc-ke-hoach-thong-tin` · zones `PH-01..05`  
> **Twin:** `/hoat-dong/ke-hoach/thong-tin` · cùng page · slug `hoat-dong-ke-hoach-thong-tin`  
> **Native:** iOS + Android · zone `#sc-cuc-ke-hoach-thong-tin` · **cấm** mfeStdUrl  
> **BE / BFF:** URL-MAP `GET /maintenance/work-orders` · Mobile.Bff `mobile-bff/api/v1` · Maintenance · **cấm ERP.***  
> **Lookup:** `PLAN_INFO_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')`  
> **Entry:** `cuc-ke-hoach` hub row `data-field=planInfo`  
> **thisAction:** List RO kế hoạch (work-orders) · search + pager · row → detail · **cấm** gộp detail / CRUD / workType filter

## 1. Mục tiêu

Màn **danh sách thông tin chung kế hoạch** (read-only): auth gate, search mã/tiêu đề/tuyến, `GET maintenance/work-orders` (`search`/`page`/`pageSize=20`), card hàng `code|title|workType|status|routeName|dueAt|progressPercent`, empty/error/retry, pager. Row tap → detail sibling. Không create/edit/submit trên slug này · **cấm** `workType=` query trên owner (web comment).

## 2. changeScope HARD

| | |
|--|--|
| Scope | `new_page` native · web `PlanInfoListPage` live |
| Cấm | invent path ≠ `maintenance/work-orders` · ERP.* · `demoItems` SSOT · mfeStdUrl · watermark · typed CRUD · invent Kind B export/config |
| Sibling | `cuc-ke-hoach-thong-tin-detail` (row) · twin `hoat-dong-ke-hoach-thong-tin` — enqueue `pending_confirm` · **cấm** auto start |

## 3. Màn / zone

| Id | Surface | Việc |
|----|---------|------|
| `#sc-cuc-ke-hoach-thong-tin` / `PH-01` | list full · dual | root section |
| title | Text | LOOKUP `planInfo.title` = Thông tin chung |
| search `PH-02` | SearchText + submit Tìm | placeholder `planInfo.searchPh` · **không** invent LinErpListFilterBar Kind B |
| list `PH-03` | List cards | GET work-orders |
| empty/error `PH-04` | EmptyChrome + retry | LOOKUP empty / loadError / retry |
| pager `PH-05` | Pagination | prev/next · `pageOf` |
| navBack | Back | → hub `cuc-ke-hoach` |

**tabs:** none · 1 surface list.

## 4. Real-data bind (cite analy)

| uiField | Source |
|---------|--------|
| search | local draft → GET `search` |
| items[].code/title/workType/status/routeName/dueAt/progressPercent | GET `maintenance/work-orders` |
| empty / error / retry | LOOKUP · 0 rows / fail |
| page / pageSize | pager · PAGE_SIZE **20** |

**offline:** error path · không hardcode list. **map:** none. **progress:** display `%` từ DTO · không PATCH trên slug.

## 5. Out of scope

- Detail GET by id — `cuc-ke-hoach-thong-tin-detail`
- POST/PUT/DELETE / progress / complete work-orders — `cong-viec*` / other owners
- Twin route body — share page · slug `hoat-dong-ke-hoach-thong-tin`
- invent `workType` filter · Xuất Excel · Config lưới

## Cite

- `specs/_data-analy/cuc-ke-hoach-thong-tin-{control-hint,real-data,bff-endpoints,action-tree}.md`
- Web: `PlanInfoListPage.tsx` · `lookupStatic.ts` · `paths.ts` · `PlanHubPage.tsx`
- BE: `WorkOrdersController` `[Route("api/v1/maintenance/work-orders")]`

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-18T19:32:37.255Z` |
