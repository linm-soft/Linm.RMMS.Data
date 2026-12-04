# Control hint — cuc-tai-san-tra-cuu-detail (mobile · Cục · Chi tiết tra cứu tài sản)

| | |
|---|---|
| feature | `cuc-tai-san-tra-cuu-detail` |
| title | Chi tiết tài sản |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`sheet`** (STATUS · URL-MAP · BY-URL) |
| changeScope | `new_page` (native) · web page live · **cấm** typed CRUD |
| status | **done** |
| taskId | `task_9bc547e6` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `AssetSearchDetailPage.tsx` `data-testid=cuc-tai-san-tra-cuu-detail` zone `PH-10` |
| ctx | `docs/context/features/cuc-tai-san-tra-cuu-detail.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsPhAssetSearch/AssetSearchDetailPage.tsx` |
| webRoute | `/cuc/tai-san/tra-cuu/:id` · twin `/hoat-dong/tai-san/tra-cuu/:id` |
| webCommit | SSOT live `AssetSearchDetailPage` (SCREEN-HISTORY peer list `42ad9f632b3884143505b2b32e1c5cfa824715ab`) |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T05:35:00.000Z` |
| thisAction | **Sheet RO road-assets/{id}** · hide-null fields · pin map CTA · **cấm** gộp list / typed CRUD / invent export |

**Cấm:** invent API ngoài `GET /asset/road-assets/{id}` · ERP.* · mfeStdUrl · ship fields từ `demoItems` · watermark · typed CRUD new_page · invent Edit/Save · embed map engine trên slug.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`cuc-tai-san-tra-cuu-detail-bff-endpoints.md`](cuc-tai-san-tra-cuu-detail-bff-endpoints.md) | 6 BFF · **không invent** |
| [`cuc-tai-san-tra-cuu-detail-action-tree.md`](cuc-tai-san-tra-cuu-detail-action-tree.md) | 7 tree + share |
| [`cuc-tai-san-tra-cuu-detail-real-data.md`](cuc-tai-san-tra-cuu-detail-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `AssetSearchDetailPage.tsx` · `data-testid=cuc-tai-san-tra-cuu-detail` · `PH-10` · `data-feature=web-rmms-ph-asset-search` |
| Lookup | `lookupStatic.ts` · `ASSET_SEARCH_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')` |
| Paths | `paths.ts` · `assetSearchDetailPath` · `assetSearchListBase` · `assetSearchGisFocus` · `ASSET_SEARCH_LOGIN` |
| DTO / client | `services/assetList/types.ts` `RoadAssetDto` · `assetListEndpoint.fetchById` |
| Entry parent | `AssetSearchListPage.tsx` row → detail · slug `cuc-tai-san-tra-cuu` |
| API | GET `asset/road-assets/{id}` |
| BE | `RoadAssetsController` `[Route("api/v1/asset/road-assets")]` GET `{id:guid}` |
| BFF | `RoadAssetsMobileController` `[Route("mobile-bff/api/v{v}/asset/road-assets")]` GET `{id:guid}` |
| URL-MAP / BY-URL | `/cuc/tai-san/tra-cuu/:id` · slug `cuc-tai-san-tra-cuu-detail` · kind **sheet** · yes |

## § Delta Current vs New (`new_page` · BY-URL sheet)

| ID | Current | New (BY-URL + AssetSearchDetailPage) | Surface |
|----|---------|---------------------------------------|---------|
| GAP-MOB-CTS-DET-01 | slug specs draft | Native route `/cuc/tai-san/tra-cuu/:id` · same sheet RO | screen |
| GAP-MOB-CTS-DET-DATA-01 | — | GET `asset/road-assets/{id}` · hide-null fields | BFF |
| GAP-MOB-CTS-DET-MAP-01 | — | CTA pin → `/gis?focus={id}` khi có coords · **không** embed | CTA |
| GAP-MOB-CTS-DET-CRUD-01 | — | **cấm** typed CRUD new_page (sheet RO only) | pack |
| GAP-MOB-CTS-DET-TB-01 | — | **không** toolbar export / edit trên web | toolbar |

**OUT:** invent path · ERP.* · mfeStdUrl · `demoItems` · list search · POST/PUT/DELETE.

## UI control — `#sc-cuc-tai-san-tra-cuu-detail` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Chi tiết tài sản | Text | ≥16 | `LinmTopBar` title | LOOKUP `assetSearch.detailTitle` |
| navBack | (chrome) | BackButton | 16 | shell / `LinmTopBar` | → list `cuc-tai-san-tra-cuu` |
| loading | Đang tải… | Progress | — | chrome | LOOKUP `loading` |
| emptyMiss | Không tìm thấy tài sản. | EmptyChrome | ≥16 | empty | LOOKUP `detailMiss` · `data-field=emptyState` |
| btnRetry | Thử lại | Button | 16 | secondary | `data-field=errorRetry` · re-GET |
| errorToast | (API message / loadError) | Toast | — | toast | catch · **cấm** fake 200 |
| field.code | Mã | DetailField RO | label **13** / value **≥16** | `LinmDetailField` | hide nếu empty |
| field.name | Tên | DetailField RO | 13 / ≥16 | `LinmDetailField` | hide nếu = code hoặc empty |
| field.type | Loại | DetailField RO | 13 / ≥16 | `LinmDetailField` | `assetTypeLabel(type)` |
| field.route | Tuyến | DetailField RO | 13 / ≥16 | `LinmDetailField` | `shownRouteName(routeName, route)` |
| field.km | KM | DetailField RO | 13 / ≥16 | `LinmDetailField` | `chainageKmOnly(span, routeName)` |
| field.status | Trạng thái | DetailField RO | 13 / ≥16 | `LinmDetailField` | active→Đang dùng · inactive→Ngừng · else unknown |
| field.gps | Định vị | DetailField RO | 13 / ≥16 | `LinmDetailField` | `formatPinnedLatLong` · chỉ khi lat+lng |
| field.updated | Cập nhật | DetailField RO | 13 / ≥16 | `LinmDetailField` | `formatIctDisplay(updatedAt)` |
| btnPinMap | Xem trên bản đồ | PrimaryButton | 16 | primary | `data-field=detail.pinMap` · disabled !coords · → gis focus |

## Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Chi tiết tài sản | Text | * | LOOKUP | |
| assetId | (path id) | PathParam | * | URL `:id` decode | thiếu → failed |
| code | Mã | DetailField | | GET | hide-null |
| name | Tên | DetailField | | GET | hide nếu = code |
| type | Loại | DetailField | | GET | assetTypeLabel |
| route | Tuyến | DetailField | | GET | shownRouteName |
| km | KM | DetailField | | GET | derived chainage |
| status | Trạng thái | DetailField | | GET | statusLabel |
| gps | Định vị | DetailField | | GET | lat/lng |
| updatedAt | Cập nhật | DetailField | | GET | ICT display |
| pinMap | Xem trên bản đồ | PrimaryButton | | nav | coords gate |
| empty / retry | … | EmptyChrome / Button | | null / fail | |

## § Tab index (GAP-TAB-01)

`tabs: none` — 1 surface sheet · không segment. Entry từ list `cuc-tai-san-tra-cuu` row.

## § Demo dual

Cùng copy VN từ `ASSET_SEARCH_LOOKUP_STATIC` · cùng `data-testid=cuc-tai-san-tra-cuu-detail` / `#sc-cuc-tai-san-tra-cuu-detail` · zone `PH-10` · cùng auth gate · cùng hide-null · cùng pinMap. **Cấm** invent FAB / Edit / export không có trên web.

## § Filter / toolbar (sheet pack)

| Area | Web SSOT | Native P1 |
|------|----------|-----------|
| Filter Zone C | **không** trên detail | **cấm** invent |
| Toolbar export | **không** Xuất Excel / Config | **cấm** invent export |
| Edit / Save | **không** — RO sheet | **cấm** typed CRUD |

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | display | Readonly lat/lng khi có · **không** request location |
| camera | no | |
| offline | no | cần BFF GET · error + retry · **cấm** fake 200 |
| map | nav | CTA → gis focus · **không** embed P1 |
| biometric | no | |
| push | no | |
| token | **required** | guest → login `next=/cuc/tai-san/tra-cuu` |

## Hành vi

| Case | UI |
|------|-----|
| Appear + id | GET by id · loading |
| Missing / invalid id | failed + detailMiss + retry |
| 404 / null | detailMiss + retry |
| Network / catch | toast + empty + retry |
| Guest | Navigate login |
| Has coords | pinMap enabled → `/gis?focus={id}` |
| No coords | pinMap disabled |
| Back | pop list base (cuc vs hoat-dong twin) |

## UNCLEAR

**none** trên path GET live `asset/road-assets/{id}`.

## Handoff → PO

| Field | Value |
|-------|-------|
| DoD | List row → push detail · GET by id thật · hide-null · pin map nav · empty/retry/auth |
| Gaps | DET-01..TB-01 (native greenfield) |
| OUT | PUT/DELETE · invent path · ERP.* · mfeStdUrl · export |
| Next | PO `po/requirement.md` · **cấm** start Design/Dev trong task data_analy |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T05:35:00.000Z |
| contentHash | sha256:9bbb10c0+529c0371+road-assets-id-detail |
| ctxContentHash | sha256:cuc-tai-san-tra-cuu-detail-ctx-20261119 |
| demoContentHash | N/A |
| versionGate | ok |
| taskId | `task_9bc547e6` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
