# Feature context — cuc-phien

> **Slug:** `cuc-phien` · **Wave:** Cục · Vận hành · Tuần kiểm list  
> **Status:** po · **packKind:** `list` · **changeScope:** `new_page` (native)  
> **Demo:** **N/A** · web SSOT `CucInspectListPage.tsx` · **cấm** re-scan DemoRoot  
> **Web peer:** `Linm.Web.RMMS.Mobile` · route `/cuc/phien` · `data-testid=cuc-inspect`  
> **Native:** iOS + Android · zone `#sc-cuc-phien` · **cấm** mfeStdUrl  
> **BE / BFF:** URL-MAP `GET /patrol/sessions` · Mobile.Bff proxy `mobile-bff/api/v1` · Patrol · **cấm ERP.***  
> **Lookup:** `CUC_LOOKUP_STATIC` · keys `dash.inspect` `loadError` `retry` `route.empty`  
> **Entry:** `cuc-van-hanh` tile inspect · query `zone` / `from` / `to`  
> **thisAction:** List phiên tuần kiểm theo khu + kỳ only · **cấm** gộp mở đợt / sổ / findings

## 1. Mục tiêu

Màn **danh sách phiên tuần kiểm** (read-only): nhận query khu + kỳ từ hub vận hành Cục, gọi `GET patrol/sessions` (`patrolType=Tuần kiểm`), hiển thị hàng `code|route|plannedDate`, empty/error/retry. Không form submit · không row-nav detail trên slug này.

## 2. changeScope HARD

| | |
|--|--|
| Scope | `new_page` native · web `CucInspectListPage` live |
| Cấm | invent path ≠ `patrol/sessions` · ERP.* · `demoItems` SSOT · mfeStdUrl · watermark process · FAB / export / Kind B CRUD |
| Sibling | `tuan-kiem-mo-dot` · `tuan-kiem-so` · findings — **không** AC / enqueue từ owner |

## 3. Màn / zone

| Id | Surface | Việc |
|----|---------|------|
| `#sc-cuc-phien` | list full · dual | title + query-driven list |
| title | Text | LOOKUP `dash.inspect` = Tuần kiểm |
| filterZone | QueryParams | `zone`/`from`/`to` từ parent · **không** `LinErpListFilterBar` |
| list / row | List | title `code\|\|route` · meta `route · plannedDate` |
| empty | EmptyChrome | LOOKUP `route.empty` |
| error / retry | Text + Button | LOOKUP `loadError` / `retry` |
| navBack | Back | pop → `cuc-van-hanh` |

**tabs:** none · 1 surface list.

## 4. Real-data bind (cite analy)

| uiField | Source |
|---------|--------|
| zoneOrgCode / fromDate / toDate | URL query → GET filter |
| items[].code / route / plannedDate | GET `patrol/sessions` |
| empty / error / retry | LOOKUP · 0 rows / fail |
| status / coveragePercent | DTO có · **web không render** · **cấm** chip P1 |

**offline:** error path · không hardcode list. **map/progress:** none.

## 5. Out of scope

- POST mở đợt — `tuan-kiem-mo-dot`
- Sổ / reviewed-journal — `tuan-kiem-so`
- Findings / `cuc-tuan-tuan-kiem`
- Row tap detail · export Excel · invent filter Kind B full

## Cite

- `specs/_data-analy/cuc-phien-{control-hint,real-data,bff-endpoints,action-tree}.md`
- Web: `CucInspectListPage.tsx` · `inspectSessions.ts` · `lookupStatic.ts` · `CucOpsPage.tsx`
- BE: `PatrolSessionsController` `[Route("api/v1/patrol/sessions")]`
- URL-MAP `/cuc/phien` · kind list · `GET /patrol/sessions`

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-18T16:23:03.115Z` |
