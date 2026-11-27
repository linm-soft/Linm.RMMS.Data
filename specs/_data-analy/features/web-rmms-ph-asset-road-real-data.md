# Data-analy — real-data bind — web-rmms-ph-asset-road

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-asset-road` |
| title | Tuyến đường — **GAP** (giữ placeholder) |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_1a833e87` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | `web-bff/api/v1/asset/*` · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-road` |
| productRoute | hub `/cuc/tai-san` · list `/cuc/tai-san/tuyen` **deferred** |
| twinRoutes | hub `/hoat-dong/tai-san` · list twin **deferred** |
| domain | cite Asset `road-assets` · Integration `asset-types` · **cấm** invent PhAssetRoad* |
| contentHash | `sha256:ac3dd792d18d58db01f96750c8ebf6820a4867f36d3affadd0d9557f518d2093` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| analyzedAt | `2026-11-14T05:05:00.000Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT |
| sourceFormReady | `no` |

## § Scope

| In | Out |
|----|-----|
| Confirm hub `/cuc/tai-san` + twin `/hoat-dong/tai-san` tile `road`/`assetRoad` **giữ** placeholder + nhãn LOOKUP | Nav → list · mount `/tuyen` · gán mã `asset-types` · invent controller · ERP.* · Web BFF · native · POST/PUT/DELETE |
| Cite nearest APIs as **GAP evidence** (không bind Live) · auth `next=` · giữ public `/cuc`+hotline | Mock list · hardcode VN · đụng sibling placeholders · nhầm `road-routes` (ph-net) |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-ph-asset-road.md` | — | — |
| `research` | `specs/_data-analy/features/web-rmms-ph-research.md` § Tài sản · asset-road = GAP mã loại | — | — |
| `rag` | `docs/context/_rag/parts.json` `feature:web-rmms-ph-asset-road` · index-only | — | rawPath null |
| `sheet` | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | — | visual only |
| `mfe` | `AssetHubPage.tsx` (Activity) · `TileGrid` · LOOKUP `assetRoad`/`placeholder` · tile `road` · `data-placeholder="1"` | placeholder **giữ** | — |
| `api-near` | `GET api/v1/asset/road-assets` (+ optional `type`/`search`/`page`) · peer `web-rmms-asset-list` | — | **không** bind · thiếu mã loại tờ |
| `api-catalog-near` | `GET api/v1/integration/asset-types` | — | **chưa** mã khớp «Tuyến đường» · **cấm** gán |
| `bff` | Mobile.Bff `:5202` · proxy `mobile-bff/api/v1/**` | — | **cấm** bind road-assets trên slug này P1 |
| `bff-web-cite` | `web-bff/api/v1/asset` | — | **cấm** dùng trên MFE này |
| `domain-map` | Asset · Integration · peers `web-rmms-asset-list` / `web-rmms-asset-kcht` | — | **GAP** slug row · **cấm ERP.*** |
| `peer` | `web-rmms-asset-list` Live shape · `web-rmms-ph-net` road-routes (**khác**) | — | không copy bind |
| `catalog` | LOOKUP_STATIC `web-rmms-activity` (`assetRoad` · `placeholder`) | — | hardcode VN |
| `demo` | — | N/A | **cấm** mock SSOT |
| `live-bind` | — | **none P1** | `sourceFormReady=no` |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| hub.assetRoad | assetRoad | Placeholder | LOOKUP_STATIC | — | **giữ** `data-placeholder="1"` · **không** route | yes | n/a |
| hub.placeholder | placeholder | Text RO | LOOKUP_STATIC | — | **giữ** dòng phụ | yes | n/a |
| list.* | — | — | — | **none P1** | — | — | — |
| auth.gate | login | Navigate | — | session | `/dang-nhap?next=` khi surface cần auth | yes | n/a |

**Live path (HARD):** **none** trên slug này P1.  
**Cấm:** bind `GET …/asset/road-assets?type=<invented>` · gán mã `asset-types` · invent PhAssetRoad domain · ERP.* · Web BFF · mock list · write APIs · dùng `integration/road-routes` như list tài sản tờ.

**Nearest (cite only — không bind):**  
- `GET mobile-bff/api/v1/integration/asset-types` (catalog loại — chưa mã khớp tờ)  
- `GET mobile-bff/api/v1/asset/road-assets` (list peer — cần `type=` đúng khi SA chốt mã)

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions('web-rmms-activity')` | CTX + tờ · keys `assetRoad`/`placeholder` | hardcode VN mới |
| asset-types (near) | `GET …/integration/asset-types` | Integration | giả mã «Tuyến đường» |
| road-assets (near) | `GET …/asset/road-assets` | Asset RoadAsset · peer list | bind Live / invent type filter trên slug |
| road-routes (≠) | `GET …/integration/road-routes` | Integration · **ph-net only** | dùng trên slug asset-road |
| profile | `GET auth/profile` opt | Auth | invent user API |

## §D — Map / vẽ

| Mục | Ghi |
|-----|-----|
| map | **none** — không surface map trên slug |
| HARD | **cấm** browser MapService · **cấm** Web BFF tile |

## §E — Progress / chrome

| Item | Status |
|------|--------|
| Phone 430 · edit_page · 1 nút | PASS (doc) |
| Giữ placeholder + nhãn tờ | PASS cite MFE + CTX |
| Live list bind | **FAIL / N/A** — GAP · `sourceFormReady=no` |
| Auth gate + public `/cuc`+hotline | PASS cite |
| Twin hub `/hoat-dong/tai-san` | PASS same Activity `AssetHubPage` |
| Mock / demo SSOT | **FAIL if present** — cấm |
| filterBar Kind B | N/A |
| Write APIs | **Out** P1 |
| progress: | **none** |

## Handoff

| Role | Dùng |
|------|------|
| PO | Placeholder DoD · no Live list · no demo · 1 nút · GAP type code |
| Design | zones PH-* · reviewUrl hub card · **cấm** fake list data |
| SA | không invent controller · DOMAIN-MAP khi API/mã sẵn |
| Dev | **không** wire Nav/list · không sibling placeholders |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:ac3dd792d18d58db01f96750c8ebf6820a4867f36d3affadd0d9557f518d2093` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T05:05:00.000Z` · `changeScope=edit_page` · `sourceFormReady=no`
