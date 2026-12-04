# BFF endpoints — cuc-mang-luoi-detail (mobile · Chi tiết tuyến)

| | |
|---|---|
| feature | `cuc-mang-luoi-detail` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | `RoadRoutesMobileController` · forward Integration |
| downstream | `ApiBase` → `RMMS.Service.Api` · Integration · `RoadRoutesController` |
| verify | URL-MAP `/cuc/mang-luoi/:id` · `NetDetailPage.tsx` · `api/v1/integration/road-routes/{id}` |
| **cấm** | invent path · app gọi `:5101` · DbContext trên BFF · ERP.* · Domains/Master · bind POST/PUT/DELETE trên slug detail |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Domain API | `RMMS.Service.Api` · Integration | **Không** — BFF forward |
| Dedicated Mobile controller | `RoadRoutesMobileController` | GET `{id}` → `api/v1/integration/road-routes/{id}` |
| Web peer | cùng resource `/integration/road-routes/{id}` (`phNetEndpoint.fetchById`) | web + mobile cùng path resource |

## Table — sheet `#sc-cuc-mang-luoi-detail`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Detail load | GET | `integration/road-routes/{id}` | `RoadRoutesMobileController.GetById` | `RoadRoutesController` GET `{id:guid}` | path `:id` = Guid | fields RO |
| Retry | GET | `integration/road-routes/{id}` | same | same | same id | empty/error UI |
| Nav back | — | — | — | local nav | `cuc-mang-luoi` | **không** API |
| Auth miss | — | — | — | nav login | `dang-nhap?next=/cuc/mang-luoi` | **không** API detail |

## Path params

| Param | Value (owner) |
|-------|----------------|
| `id` | Guid route id từ list row / deep link · URL encode |

## Có trên domain — **không** thuộc slug `cuc-mang-luoi-detail` P1

| Method | Path | Ghi |
|--------|------|-----|
| GET | `integration/road-routes` | list + pager — owner `cuc-mang-luoi` |
| GET | `integration/road-routes/search` | search catalog — list / other forms |
| GET | `integration/road-routes/init-data` | init — **không** trên detail web |
| POST / PUT / DELETE | `integration/road-routes[/{id}]` | write catalog — **cấm** trên màn detail P1 (web RO) |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| URL-MAP `/cuc/mang-luoi/:id` | **GET /integration/road-routes/{id}** |
| Web `phNetEndpoint.fetchById` | GET `/integration/road-routes/{id}` |
| Mobile.Bff `GetById` | forward `api/v1/integration/road-routes/{id}` |
| BE `RoadRoutesController.GetById` | `[HttpGet("{id:guid}")]` · 404 Fail message |
| Step 4b | **N/A** — endpoint đã có · role data_analy **cấm** migration |

## Cấm

- Invent detail path khác resource
- App gọi service URL trực tiếp
- Gộp list/search/write vào BFF table owner detail
- ERP.WebService / Domains/Master

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T17:18:35.000Z |
| contentHash | sha256:545cac1ebc9dfd51263b86d6627aec52cce30ea2dee28856c53dd5520b8114c9 |
