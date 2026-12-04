# Feature context — cuc-ke-hoach-thong-tin-detail

> **Slug:** `cuc-ke-hoach-thong-tin-detail` · **Wave:** Cục · Kế hoạch · Chi tiết thông tin chung  
> **Status:** data_analy · **packKind:** `sheet` · **changeScope:** `new_page` (native)  
> **Demo:** **N/A** · web SSOT `PlanInfoDetailPage.tsx` · **cấm** re-scan DemoRoot  
> **Web peer:** `Linm.Web.RMMS.Mobile` · route `/cuc/ke-hoach/thong-tin/:id` · `data-testid=cuc-ke-hoach-thong-tin-detail` · zone `PH-10`  
> **Twin:** `/hoat-dong/ke-hoach/thong-tin/:id` · cùng page · slug `hoat-dong-ke-hoach-thong-tin-detail`  
> **Native:** iOS + Android · zone `#sc-cuc-ke-hoach-thong-tin-detail` · **cấm** mfeStdUrl  
> **BE / BFF:** URL-MAP `GET /maintenance/work-orders/{id}` · Mobile.Bff `mobile-bff/api/v1` · Maintenance · **cấm ERP.***  
> **Lookup:** `PLAN_INFO_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')`  
> **Entry:** list `cuc-ke-hoach-thong-tin` row → `planInfoDetailPath`  
> **thisAction:** Sheet RO chi tiết kế hoạch · GET by id · fields + empty/retry · **cấm** write / progress / CRUD

## 1. Mục tiêu

Màn **chi tiết thông tin chung kế hoạch** (read-only): auth gate, `GET maintenance/work-orders/{id}`, field RO `code|title|routeName|workType|status|dueAt|progressPercent|teamName|assigneeName|note|description`, empty miss / error + retry. Back → list base. Không create/edit/progress/complete trên slug này.

## 2. changeScope HARD

| | |
|--|--|
| Scope | `new_page` native · web `PlanInfoDetailPage` live |
| Cấm | invent path ≠ `maintenance/work-orders/{id}` · ERP.* · `demoItems` SSOT · mfeStdUrl · watermark · typed CRUD · invent export/config · gộp list search |
| Sibling | parent list `cuc-ke-hoach-thong-tin` · twin detail `hoat-dong-ke-hoach-thong-tin-detail` — enqueue `pending_confirm` · **cấm** auto start |

## 3. Màn / zone

| Id | Surface | Việc |
|----|---------|------|
| `#sc-cuc-ke-hoach-thong-tin-detail` / `PH-10` | sheet full · dual | root section |
| title | Text | LOOKUP `planInfo.detailTitle` = Chi tiết kế hoạch |
| fields | DetailField RO | GET DTO fields (xem real-data) |
| empty/error | EmptyChrome + retry | LOOKUP `detailMiss` / `loadError` / `retry` |
| loading | Hint | LOOKUP `loading` |
| navBack | Back | → list `planInfoListBase` |

**tabs:** none · 1 surface sheet.

## 4. Real-data bind (cite analy)

| uiField | Source |
|---------|--------|
| path `:id` | URL decode → GET `{id}` |
| code/title/routeName/workType/status/dueAt/progressPercent/teamName/assigneeName/note | GET `maintenance/work-orders/{id}` |
| empty / error / retry | LOOKUP · null / 4xx |
| progressPercent | display `%` · **cấm** PATCH trên slug |

**offline:** error path · không hardcode detail. **map:** none.

## 5. Out of scope

- List GET / search / pager — `cuc-ke-hoach-thong-tin`
- POST/PUT/DELETE / progress / complete / messages — `cong-viec*` / other owners
- Twin route body — share page · slug `hoat-dong-ke-hoach-thong-tin-detail`
- invent edit CTA · Xuất Excel · Config

## Cite

- `specs/_data-analy/cuc-ke-hoach-thong-tin-detail-{control-hint,real-data,bff-endpoints,action-tree}.md`
- Web: `PlanInfoDetailPage.tsx` · `lookupStatic.ts` · `paths.ts`
- BE: `WorkOrdersController` GET `{id}` · `[Route("api/v1/maintenance/work-orders")]`

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-18T20:50:25.927Z` |
