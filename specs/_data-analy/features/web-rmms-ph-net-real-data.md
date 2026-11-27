# Data-analy — real-data bind — web-rmms-ph-net

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-net` |
| title | Hệ thống đường bộ thuộc Cục Đường bộ Việt Nam quản lý — Live road-routes |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_b303317a` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | `web-bff/api/v1/*` · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-net` |
| productRoute | `/cuc/mang-luoi` |
| domain | Integration `road-route` · cite Auth · **cấm** invent PhNet* |
| contentHash | `sha256:c4ac2d74283001c3de59efa43dbfa65b942eee85ef7ef888ca18b7398a42cd6e` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| analyzedAt | `2026-11-14T04:08:04.524Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT |

## § Scope

| In | Out |
|----|-----|
| Wire hub `/cuc/thong-tin` hàng `net` → list `/cuc/mang-luoi` · Live GET search/list/detail RO | Nút placeholder khác · `/hoat-dong` invent row · ERP.* · Web BFF · native · POST/PUT/DELETE P1 |
| LOOKUP_STATIC `net`/`netSub` · bỏ `wait` trên hàng đã wire · auth `next=` | Mock list · hardcode VN · invent PhNetController |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-ph-net.md` | — | — |
| `sheet` | `docs/img/layout/home-support.jpg` | — | visual only |
| `mfe` | `InfoHubPage` · CucPublic paths/lookup | placeholder → wire | — |
| `api` | `GET integration/road-routes/search` · optional list + `{id}` | empty state | toast retry · **cấm** alert |
| `bff` | Mobile.Bff `:5202` · `RoadRoutesMobileController` | 503 | retry |
| `domain-map` | Integration `road-route` | — | **GAP** slug row · **cấm ERP.*** |
| `peer` | asset-collect / patrol lookups `listRoadRoutes` | peer empty | peer toast |
| `catalog` | LOOKUP_STATIC `web-rmms-cuc-public` | — | hardcode VN |
| `demo` | — | N/A | **cấm** mock SSOT |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| hub.net | net / netSub | Button/Nav | LOOKUP_STATIC | — | route `/cuc/mang-luoi` | yes | n/a |
| hub.wait | wait | — | LOOKUP_STATIC | — | **remove** on wired row | yes | n/a |
| list.search | search | Text/Search | copy | `…/road-routes/search?search` | — | yes | n/a |
| list.code | Code | Text RO | — | search/list item | — | yes | n/a |
| list.name | Name | Text RO | — | search/list item | — | yes | n/a |
| list.routeKind | RouteKind | Text RO | — | search item | — | yes | n/a |
| list.roadClass | RoadClass | Text RO | — | search item · phạm vi/loại | — | yes | n/a |
| list.pager | page/pageSize | Pager | — | query | — | yes | n/a |
| detail.* | DTO RO | Text RO | — | `GET …/road-routes/{id}` | — | yes | n/a |
| auth.gate | login | Navigate | — | session | `/dang-nhap?next=/cuc/mang-luoi` | yes | n/a |

**Cấm** invent PhNet domain · **cấm** ERP.* · **cấm** fake GPS · **cấm** hardcode VN · **cấm** mock list khi BFF GET đã có · **cấm** write APIs P1.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions('web-rmms-cuc-public')` | CTX + tờ | hardcode VN mới |
| road-routes | `GET mobile-bff/api/v1/integration/road-routes/search` | Integration RoadRoute | Dropdown cứng demo |
| road-routes detail | `GET …/integration/road-routes/{id}` | Integration | invent detail path |
| profile | `GET auth/profile` opt | Auth | invent user API |

## §D — Map / vẽ

| Mục | Ghi |
|-----|-----|
| Engine | **không** trên slug này · peer `/ban-do` cite only |
| HARD | **cấm** browser MapService · **cấm** Web BFF tile |

## §E — Progress / chrome

| Item | Status |
|------|--------|
| Phone 430 · edit_page · 1 nút | PASS (doc) |
| Live road-routes search/list | PASS cite BFF |
| Auth gate + public `/cuc`+hotline | PASS cite |
| Mock / demo SSOT | **FAIL if present** — cấm |
| filterBar Kind B | N/A |
| Write CRUD | **Out** P1 |

## Handoff

| Role | Dùng |
|------|------|
| PO | Live list RO · no demo · 1 nút |
| Design | zones PH-* · reviewUrl |
| SA | DOMAIN-MAP Integration row |
| Dev | wire + Live GET · no invent controller |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:c4ac2d74283001c3de59efa43dbfa65b942eee85ef7ef888ca18b7398a42cd6e` · `rulesVersion=2026.09.25.2` · `analyzedAt=2026-11-14T04:08:04.524Z` · `changeScope=edit_page`
