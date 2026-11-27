# Data-analy — real-data bind — web-rmms-ph-asset-bridge

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-asset-bridge` |
| title | Cầu — **GAP** (giữ placeholder) |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_1ac3a779` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | `web-bff/api/v1/asset/*` · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-bridge` |
| productRoute | hub `/cuc/tai-san` · list `/cuc/tai-san/cau` **deferred** |
| twinRoutes | hub `/hoat-dong/tai-san` · list twin **deferred** |
| domain | cite Asset `road-assets` · Integration `asset-types` · **cấm** invent PhAssetBridge* |
| contentHash | `sha256:cbc1eb01fc38699aa24e0c98add571309e41498b50ea10bf57a18fb8fc009dfa` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| analyzedAt | `2026-11-14T05:34:20.000Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT |
| sourceFormReady | `no` |

## § Scope

| In | Out |
|----|-----|
| Confirm hub `/cuc/tai-san` + twin `/hoat-dong/tai-san` tile `bridge`/`assetBridge` **giữ** placeholder + nhãn LOOKUP | Nav → list · mount `/cau` · gán mã `asset-types` · invent controller · ERP.* · Web BFF · native · POST/PUT/DELETE |
| Cite nearest APIs as **GAP evidence** (không bind Live) · auth `next=` · giữ public `/cuc`+hotline | Mock list · hardcode VN · đụng sibling placeholders · nhầm `road-routes` (ph-net) |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-ph-asset-bridge.md` | — | — |
| `research` | `specs/_data-analy/features/web-rmms-ph-research.md` § Tài sản · asset-bridge = GAP mã loại | — | — |
| `rag` | `docs/context/_rag/parts.json` `feature:web-rmms-ph-asset-bridge` · index-only | — | rawPath null |
| `sheet` | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | — | visual only |
| `mfe` | `AssetHubPage.tsx` (Activity) · `TileGrid` · LOOKUP `assetBridge`/`placeholder` · tile `bridge` · `data-placeholder="1"` | placeholder **giữ** | — |
| `api-near` | `GET api/v1/asset/road-assets` (+ optional `type`/`search`/`page`) · peer `web-rmms-asset-list` | — | **không** bind · thiếu mã loại tờ |
| `api-catalog-near` | `GET api/v1/integration/asset-types` | — | **chưa** mã khớp «Cầu» · **cấm** gán |
| `bff` | Mobile.Bff `:5202` · proxy `mobile-bff/api/v1/**` | — | **cấm** bind road-assets trên slug này P1 |
| `bff-web-cite` | `web-bff/api/v1/asset` | — | **cấm** dùng trên MFE này |
| `domain-map` | Asset · Integration · peers `web-rmms-asset-list` / `web-rmms-asset-kcht` | — | **GAP** slug row · **cấm ERP.*** |
| `peer` | `web-rmms-asset-list` Live shape · `web-rmms-ph-asset-road` sibling pattern · `web-rmms-ph-net` road-routes (**khác**) | — | không copy bind |
| `catalog` | LOOKUP_STATIC `web-rmms-activity` (`assetBridge` · `placeholder`) | — | hardcode VN |
| `demo` | — | N/A | **cấm** mock SSOT |
| `live-bind` | — | **none P1** | `sourceFormReady=no` |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| hub.assetBridge | assetBridge | Placeholder | LOOKUP_STATIC | — | **giữ** `data-placeholder="1"` · **không** route | yes | n/a |
| hub.placeholder | placeholder | Text RO | LOOKUP_STATIC | — | **giữ** dòng phụ | yes | n/a |
| list.* | — | — | — | **none P1** | — | — | — |
| auth.gate | login | Navigate | — | session | `/dang-nhap?next=` khi surface cần auth | yes | n/a |

**Live path (HARD):** **none** trên slug này P1.  
**Cấm:** bind `GET …/asset/road-assets?type=<invented>` · gán mã `asset-types` · invent PhAssetBridge domain · ERP.* · Web BFF · mock list · write APIs · dùng `integration/road-routes` như list tài sản tờ.

**Nearest (cite only — không bind):**  
- `GET mobile-bff/api/v1/integration/asset-types` (catalog loại — chưa mã khớp tờ)  
- `GET mobile-bff/api/v1/asset/road-assets` (list peer — cần `type=` đúng khi SA chốt mã)

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions('web-rmms-activity')` | CTX + tờ · keys `assetBridge`/`placeholder` | hardcode VN mới |
| asset-types (near) | `GET …/integration/asset-types` | Integration | giả mã «Cầu» |
| road-assets (near) | `GET …/asset/road-assets` | Asset RoadAsset · peer list | bind Live / invent type filter trên slug |
| road-routes (≠) | `GET …/integration/road-routes` | Integration · **ph-net only** | dùng trên slug asset-bridge |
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

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:cbc1eb01fc38699aa24e0c98add571309e41498b50ea10bf57a18fb8fc009dfa` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T05:34:20.000Z` · `changeScope=edit_page` · `sourceFormReady=no`
