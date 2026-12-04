# Data-analy — real-data bind — web-rmms-ph-asset-search

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-asset-search` |
| title | Tra cứu, thống kê tài sản — Live road-assets search |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_53eb903a` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | `web-bff/api/v1/*` · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-search` |
| productRoute | `/cuc/tai-san/tra-cuu` |
| domain | Asset `road-assets` · cite Auth · **cấm** invent AssetSearch* |
| contentHash | `sha256:946c753bc8102c884e08d590c066b7d4f4ad4755bfd8ab518a8d6077c823a6e2` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| analyzedAt | `2026-11-14T07:45:00.000Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT |

## § Scope

| In | Out |
|----|-----|
| Wire hub `/cuc/tai-san` hàng `assetSearch` → list `/cuc/tai-san/tra-cuu` · twin `/hoat-dong/tai-san` nếu có · Live GET search/list/detail RO | Nút placeholder anh em · ERP.* · Web BFF · native · POST/PUT/DELETE P1 · route cũ `/tai-san/danh-sach`… |
| LOOKUP_STATIC `assetSearch` · bỏ `placeholder` trên hàng đã wire · auth `next=` | Mock list · hardcode VN · invent AssetSearchController · chart/stat API |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-ph-asset-search.md` | — | — |
| `sheet` | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | — | visual only |
| `research` | `specs/_data-analy/features/web-rmms-ph-research.md` | — | asset-search bind list+search |
| `mfe` | `AssetHubPage` Activity · paths/lookup | placeholder → wire | — |
| `api` | `GET asset/road-assets?search&page&pageSize` · optional `{id}` | empty state | toast retry · **cấm** alert |
| `bff` | Mobile.Bff `:5202` · road-assets controllers | 503 | retry |
| `domain-map` | Asset `road-assets` | — | **GAP** slug row · **cấm ERP.*** |
| `peer` | `web-rmms-asset-list` · hub/kcht | peer empty | peer toast |
| `catalog` | LOOKUP_STATIC `web-rmms-activity` | — | hardcode VN |
| `rag` | `parts.json` `feature:web-rmms-ph-asset-search` | index-only | — |
| `demo` | — | N/A | **cấm** mock SSOT |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| hub.assetSearch | assetSearch | Button/Nav | LOOKUP_STATIC | — | route `/cuc/tai-san/tra-cuu` | yes | n/a |
| hub.placeholder | placeholder | — | LOOKUP_STATIC | — | **remove** on wired row | yes | n/a |
| hub.twin | assetSearch | Button/Nav | LOOKUP_STATIC | — | `/hoat-dong/tai-san/tra-cuu` nếu có | yes | n/a |
| list.search | search | Text/Search | copy | `GET …/asset/road-assets?search` | — | yes | n/a |
| list.code | Code | Text RO | — | list item | — | yes | n/a |
| list.type | Type | Text RO | — | list item | — | yes | n/a |
| list.route | Route | Text RO | — | list item | — | yes | n/a |
| list.pager | page/pageSize | Pager | — | query | — | yes | n/a |
| detail.* | DTO RO | Text RO | — | `GET …/asset/road-assets/{id}` | — | yes | n/a |
| auth.gate | login | Navigate | — | session | `/dang-nhap?next=/cuc/tai-san/tra-cuu` | yes | n/a |

**Cấm** invent AssetSearch domain · **cấm** ERP.* · **cấm** fake GPS · **cấm** hardcode VN · **cấm** mock list khi BFF GET đã có · **cấm** write APIs P1 · **cấm** gán type-filter mã loại 6 nút anh em trong task này.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions('web-rmms-activity')` | CTX + tờ | hardcode VN mới |
| road-assets | `GET mobile-bff/api/v1/asset/road-assets?search&page&pageSize` | Asset RoadAsset | Dropdown cứng demo |
| road-assets detail | `GET …/asset/road-assets/{id}` | Asset | invent detail path |
| asset-types | `GET integration/asset-types` cite optional | Integration | gán mã loại nút anh em |
| profile | `GET auth/profile` opt | Auth | invent user API |

## §D — Map / vẽ

| Mục | Ghi |
|-----|-----|
| Engine | **không** trên slug này · peer GIS `/gis?focus=` cite only |
| HARD | **cấm** browser MapService · **cấm** Web BFF tile |

## §E — Progress / chrome

| Item | Status |
|------|--------|
| Phone 430 · edit_page · 1 nút | PASS (doc) |
| Live road-assets search/list | PASS cite BFF + research |
| Auth gate + public `/cuc`+hotline | PASS cite |
| Twin `/hoat-dong` nếu có hàng | PASS cite CTX |
| Mock / demo SSOT | **FAIL if present** — cấm |
| filterBar Kind B | N/A |
| Write CRUD | **Out** P1 |
| Chart/stat API | **Out** P1 — nhãn tờ; data = list search |

## Handoff

| Role | Dùng |
|------|------|
| PO | Live list RO · no demo · 1 nút |
| Design | zones PH-* · reviewUrl |
| SA | DOMAIN-MAP Asset row |
| Dev | wire + Live GET · no invent controller |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:946c753bc8102c884e08d590c066b7d4f4ad4755bfd8ab518a8d6077c823a6e2` · `rulesVersion=2026.09.25.2` · `analyzedAt=2026-11-14T07:45:00.000Z` · `changeScope=edit_page`
