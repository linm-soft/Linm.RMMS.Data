# Control hint — cuc-mang-luoi-detail (mobile · Chi tiết tuyến)

| | |
|---|---|
| feature | `cuc-mang-luoi-detail` |
| title | Chi tiết tuyến |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`sheet`** (STATUS · URL-MAP · BY-URL) |
| changeScope | `new_page` (native) · web page live |
| status | **done** |
| taskId | `task_6ef51e8b` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `NetDetailPage.tsx` `data-testid=cuc-mang-luoi-detail` `data-zone=PH-10` |
| ctx | **MISSING** `docs/context/features/cuc-mang-luoi-detail.md` — cite web + URL-MAP · PO tạo CTX |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsCucPublic/NetDetailPage.tsx` |
| webRoute | `/cuc/mang-luoi/:id` · `CucNetDetailPage` |
| webCommit | `478f7ea513e728813ac53c66683daca270592707` (SCREEN-HISTORY) |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-18T17:18:35.000Z` |
| thisAction | **Chi tiết tuyến RO** only · entry từ row `cuc-mang-luoi` · **cấm** write / invent CRUD trên slug này |

**Cấm:** invent API ngoài `GET /integration/road-routes/{id}` · POST/PUT/DELETE road-routes trên màn này · ERP.* · mfeStdUrl · ship fields từ `demoItems` · watermark process · typed CRUD new_page · gộp list search vào slug detail.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`cuc-mang-luoi-detail-bff-endpoints.md`](cuc-mang-luoi-detail-bff-endpoints.md) | 6 BFF · **không invent** |
| [`cuc-mang-luoi-detail-action-tree.md`](cuc-mang-luoi-detail-action-tree.md) | 7 tree + share |
| [`cuc-mang-luoi-detail-real-data.md`](cuc-mang-luoi-detail-real-data.md) | 6b real-data |

## § Source (CTX missing → web SSOT)

| Source | Cite |
|--------|------|
| Web page | `NetDetailPage.tsx` · `data-testid=cuc-mang-luoi-detail` · zone `PH-10` · RO fields |
| DTO / client | `services/phNet/types.ts` `RoadRouteDto` · `phNetEndpoint.fetchById` |
| Lookup | `lookupStatic.ts` · `PUBLIC_LOOKUP_STATIC` keys `netDetailTitle` `netLoading` `netLoadError` `netRetry` `netDetailMiss` `netField*` |
| Paths | `paths.ts` · `publicCucPaths.netDetail(id)` · back → `publicCucPaths.net` · no-token → `netLogin` |
| URL-MAP | `/cuc/mang-luoi/:id` · slug `cuc-mang-luoi-detail` · kind **sheet** · `GET /integration/road-routes/{id}` |
| BY-URL | `cuc-mang-luoi-detail` · `/cuc/mang-luoi/:id` · sheet · yes |
| BFF | `RoadRoutesMobileController` `[Route("mobile-bff/api/v{version}/integration/road-routes")]` GET `{id:guid}` |
| BE | `RoadRoutesController` `[Route("api/v1/integration/road-routes")]` GET `{id:guid}` · entity `RoadRouteEntity` |
| Entry parent | `NetListPage.tsx` row → `publicCucPaths.netDetail(row.id)` · slug `cuc-mang-luoi` |

## UI control — `#sc-cuc-mang-luoi-detail` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| title | Chi tiết tuyến | Text | 16 | `LinmTopBar` title | LOOKUP `netDetailTitle` |
| navBack | (chrome) | BackButton | 16 | shell / `LinmTopBar` | pop → `cuc-mang-luoi` |
| loading | Đang tải… | Progress / HintText | ≥16 | chrome | LOOKUP `netLoading` |
| emptyMiss | Không tìm thấy tuyến. | EmptyChrome | ≥16 | empty state | LOOKUP `netDetailMiss` · `data-field=emptyState` |
| btnRetry | Thử lại | Button | 16 | `LinmSecondaryButton` | `data-field=errorRetry` · re-GET |
| errorToast | Không tải được mạng lưới. | Toast | — | toast | LOOKUP `netLoadError` (catch) |
| fieldCode | Mã | Text (RO) | label **13** / value **≥16** | `LinmDetailField` | DTO `code` · empty → `—` |
| fieldName | Tên | Text (RO) | label **13** / value **≥16** | `LinmDetailField` | DTO `name` |
| fieldKind | Loại tuyến | Text (RO) | label **13** / value **≥16** | `LinmDetailField` | DTO `routeKind` |
| fieldClass | Cấp đường | Text (RO) | label **13** / value **≥16** | `LinmDetailField` | DTO `roadClass` · trim · empty → `—` |
| fieldParent | Tuyến cha | Text (RO) | label **13** / value **≥16** | `LinmDetailField` | show **chỉ khi** `parentName` \|\| `parentCode` · format `{code} — {name}` |
| fieldNotes | Ghi chú | Text (RO) | label **13** / value **≥16** | `LinmDetailField` | show **chỉ khi** `notes.trim()` |

## Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Chi tiết tuyến | Text | * | LOOKUP | |
| routeId | (path id) | PathParam | * | URL `:id` decode | thiếu → failed + empty |
| code | Mã | Text | * | GET | |
| name | Tên | Text | * | GET | |
| routeKind | Loại tuyến | Text | * | GET | |
| roadClass | Cấp đường | Text | | GET | optional |
| parent | Tuyến cha | Text | | GET | conditional |
| notes | Ghi chú | Text | | GET | conditional |
| empty / retry | … | EmptyChrome / Button | | null / 4xx / catch | |
| loading | Đang tải… | Progress | | in-flight | |

## § Tab index (GAP-TAB-01)

`tabs: none` — 1 surface sheet detail · không segment. Entry list `cuc-mang-luoi` row.

## § Demo dual

Cùng copy VN từ `PUBLIC_LOOKUP_STATIC` · cùng `data-testid=cuc-mang-luoi-detail` / `#sc-cuc-mang-luoi-detail` · cùng zone `PH-10` · cùng fields `code|name|routeKind|roadClass|parent|notes` · cùng empty/retry. **Cấm** invent icon / FAB / edit CTA / export không có trên web.

## § Filter / toolbar (sheet pack)

| Area | Web SSOT | Native P1 |
|------|----------|-----------|
| Filter Zone C | **không** | **cấm** invent filter bar |
| Toolbar export | **không** Xuất Excel / Config | **cấm** invent export |
| Form write | **không** — comment page «cấm write» | **cấm** POST/PUT/DELETE trên slug |
| Grid Kind B | **không** | sheet fields only |

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | no | |
| camera | no | |
| offline | no | cần BFF GET · loading / empty / retry |
| map | no | |
| biometric | no | |
| push | no | |
| token | **yes** | web `hasAccessToken()` → else Navigate `netLogin` (`/dang-nhap?next=/cuc/mang-luoi`) |

## Hành vi

| Case | UI |
|------|-----|
| No token | redirect login `dang-nhap?next=/cuc/mang-luoi` (web) · native = auth gate cùng next |
| Missing / empty `:id` | failed · empty «Không tìm thấy tuyến.» + Thử lại · **không** GET (web) |
| Appear (id đủ + token) | GET `integration/road-routes/{id}` · show fields |
| GET null / 404 | empty `netDetailMiss` + retry |
| 4xx/5xx / catch | toast `netLoadError` (hoặc message API) · empty + retry |
| parent empty | **ẩn** field Tuyến cha |
| notes empty | **ẩn** field Ghi chú |
| Back | pop `cuc-mang-luoi` |
| CTX missing | PO tạo `docs/context/features/cuc-mang-luoi-detail.md` từ packet |

## UNCLEAR

**none** — web page + URL-MAP `GET /integration/road-routes/{id}` chốt sheet RO.

## Handoff → PO

| Field | Value |
|-------|-------|
| feature / packKind | `cuc-mang-luoi-detail` / **sheet** |
| phase_from / phase_to | `data_analy` **done** → `po` |
| BFF | `cuc-mang-luoi-detail-bff-endpoints.md` · GET by id |
| Action tree | `cuc-mang-luoi-detail-action-tree.md` |
| Real-data | `cuc-mang-luoi-detail-real-data.md` |
| DoD | màn mở = GET thật theo `:id` · RO fields · empty/retry · auth gate |
| CTX | tạo file context missing |
| sibling | parent list `cuc-mang-luoi` reuse · **không** enqueue write |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T17:18:35.000Z |
| contentHash | sha256:545cac1ebc9dfd51263b86d6627aec52cce30ea2dee28856c53dd5520b8114c9 |
| webCommit | 478f7ea513e728813ac53c66683daca270592707 |
