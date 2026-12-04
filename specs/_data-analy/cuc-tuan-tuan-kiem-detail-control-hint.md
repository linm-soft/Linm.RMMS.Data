# Control hint — cuc-tuan-tuan-kiem-detail (mobile · Cục Tuần kiểm · Chi tiết phát hiện)

| | |
|---|---|
| feature | `cuc-tuan-tuan-kiem-detail` |
| title | Chi tiết phát hiện |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`sheet`** (STATUS · URL-MAP · BY-URL) |
| changeScope | `new_page` (native) · web page live · **cấm** typed CRUD |
| status | **done** |
| taskId | `task_654f9f30` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `PatrolInspectDetailPage.tsx` `data-testid=cuc-tuan-tuan-kiem-detail` zone `PH-10` |
| ctx | `docs/context/features/cuc-tuan-tuan-kiem-detail.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsPhPatrolInspect/PatrolInspectDetailPage.tsx` |
| webRoute | `/cuc/tuan/tuan-kiem/:id` · twin `/hoat-dong/tuan/tuan-kiem/:id` |
| webCommit | `142b799ba30aa781a97aacbedc82f6a7b3716cc5` (SCREEN-HISTORY) |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T02:41:47.000Z` |
| thisAction | **Sheet RO patrol-finding detail** · GET by id · hide-null fields + empty/retry · **cấm** write / list filter |

**Cấm:** invent API ngoài `GET /patrol/findings/{id}` · ERP.* · mfeStdUrl · ship fields từ mock · watermark · typed CRUD new_page · invent Kind B export/config · POST/PUT findings trên slug.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`cuc-tuan-tuan-kiem-detail-bff-endpoints.md`](cuc-tuan-tuan-kiem-detail-bff-endpoints.md) | 6 BFF · **không invent** |
| [`cuc-tuan-tuan-kiem-detail-action-tree.md`](cuc-tuan-tuan-kiem-detail-action-tree.md) | 7 tree + share |
| [`cuc-tuan-tuan-kiem-detail-real-data.md`](cuc-tuan-tuan-kiem-detail-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `PatrolInspectDetailPage.tsx` · `data-testid=cuc-tuan-tuan-kiem-detail` · `data-zone=PH-10` · `data-feature=web-rmms-ph-patrol-inspect` |
| DTO / client | `PatrolFindingDto` · `patrolFindingsEndpoint.getById` |
| Lookup | `lookupStatic.ts` · `PATROL_INSPECT_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')` |
| Paths | `paths.ts` · `patrolInspectDetailPath` · `patrolInspectListBase` · `PATROL_INSPECT_LOGIN` |
| Entry parent | `PatrolInspectListPage.tsx` row → `patrolInspectDetailPath(listBase, row.id)` |
| API | `GET /patrol/findings/{id}` |
| BE | `PatrolFindingsController` `[Route("api/v1/patrol/findings")]` GET `{id}` |
| URL-MAP | `/cuc/tuan/tuan-kiem/:id` · slug `cuc-tuan-tuan-kiem-detail` · kind **sheet** · `GET /patrol/findings/{id}` |
| BY-URL | `cuc-tuan-tuan-kiem-detail` · sheet · yes |

## § Delta Current vs New (`new_page` · BY-URL sheet)

| ID | Current | New (BY-URL + PatrolInspectDetailPage + Patrol) | Surface |
|----|---------|--------------------------------------------------|---------|
| GAP-MOB-CTTKD-NAV-01 | slug specs draft · CTX thiếu | Native route `/cuc/tuan/tuan-kiem/:id` · RO sheet | screen |
| GAP-MOB-CTTKD-DATA-01 | — | GET `patrol/findings/{id}` | BFF |
| GAP-MOB-CTTKD-TWIN-01 | twin hoat-dong | **reuse** same detail · **không** fork | share |
| GAP-MOB-CTTKD-CRUD-01 | — | **cấm** typed CRUD · sheet RO only · hide-null | pack |

**OUT:** POST/PUT/DELETE finding · invent path · ERP · export · filter bar · `—` filler khi empty.

## UI control — `#sc-cuc-tuan-tuan-kiem-detail` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Chi tiết phát hiện | Text | ≥16 | `LinmTopBar` title | LOOKUP `patrolInspect.detailTitle` |
| navBack | (chrome) | BackButton | 16 | shell / `LinmTopBar` | → list `patrolInspectListBase` |
| loading | Đang tải… | Progress / HintText | ≥16 | chrome | LOOKUP `patrolInspect.loading` |
| emptyMiss | Không tìm thấy phát hiện. | EmptyChrome | ≥16 | empty | LOOKUP `patrolInspect.detailMiss` · `data-field=emptyState` |
| btnRetry | Thử lại | Button | 16 | secondary | `data-field=errorRetry` · re-GET |
| errorToast | Không tải được dữ liệu tuần kiểm. | Toast | — | toast | LOOKUP `patrolInspect.loadError` |
| field.code | Mã | Text (RO) | label **13** / value **≥16** | `LinmDetailField` | DTO `code` · **hide-null** |
| field.kind | Loại | Text (RO) | 13 / ≥16 | `LinmDetailField` | `findingKind` · hide-null |
| field.status | Trạng thái | Text (RO) | 13 / ≥16 | `LinmDetailField` | `status` raw · hide-null |
| field.hangMuc | Hạng mục | Text (RO) | 13 / ≥16 | `LinmDetailField` | `hangMuc` · hide-null |
| field.km | KM | Text (RO) | 13 / ≥16 | `LinmDetailField` | `chainageKmOnly(chainageSpanText(kmFrom,kmTo), sessionRoute)` |
| field.side | Phía | Text (RO) | 13 / ≥16 | `LinmDetailField` | `side` · hide-null |
| field.scope | Phạm vi | Text (RO) | 13 / ≥16 | `LinmDetailField` | `scope` · hide-null |
| field.source | Nguồn | Text (RO) | 13 / ≥16 | `LinmDetailField` | `source` · hide-null |
| field.route | Tuyến | Text (RO) | 13 / ≥16 | `LinmDetailField` | `sessionRoute` · hide-null |
| field.dueAt | Hạn xử lý | DateText (RO) | 13 / ≥16 | `LinmDetailField` | `dueAt` ICT · hide-null |
| field.description | Mô tả | Text (RO) | 13 / ≥16 | `LinmDetailField` | `description` · hide-null |

## Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Chi tiết phát hiện | Text | * | LOOKUP | |
| findingId | (path id) | PathParam | * | URL `:id` decode | thiếu → failed + empty · **không** GET |
| code | Mã | Text | | GET | hide-null |
| findingKind | Loại | Text | | GET | |
| status | Trạng thái | Text | | GET | |
| hangMuc | Hạng mục | Text | | GET | |
| km | KM | Text | | GET derived | |
| side | Phía | Text | | GET | |
| scope | Phạm vi | Text | | GET | |
| source | Nguồn | Text | | GET | |
| sessionRoute | Tuyến | Text | | GET | |
| dueAt | Hạn xử lý | DateText | | GET | ICT |
| description | Mô tả | Text | | GET | |
| empty / retry | … | EmptyChrome / Button | | null / 4xx | |
| loading | Đang tải… | Progress | | in-flight | |

## § Tab index (GAP-TAB-01)

`tabs: none` — 1 surface sheet detail · không segment. Entry từ list `cuc-tuan-tuan-kiem` row.

## § Demo dual

Cùng copy VN từ `PATROL_INSPECT_LOOKUP_STATIC` · cùng `data-testid=cuc-tuan-tuan-kiem-detail` / `#sc-cuc-tuan-tuan-kiem-detail` · cùng zone `PH-10` · cùng auth gate · cùng RO hide-null fields. **Cấm** invent FAB / edit / export không có trên web.

## § Filter / toolbar (sheet pack)

| Area | Web SSOT | Native P1 |
|------|----------|-----------|
| Filter Zone C | **không** | **cấm** invent filter bar |
| Toolbar export | **không** Xuất Excel / Config | **cấm** invent export |
| Form write | **không** — page «RO · cấm write» | **cấm** POST/PUT/DELETE / recheck trên slug |
| Grid Kind B | **không** | sheet fields only |

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | no | km text only · **cấm** map embed P1 |
| camera | no | |
| offline | no | cần BFF GET · loading / empty / retry |
| map | no | |
| biometric | no | |
| push | no | |
| token | **required** | guest → login `PATROL_INSPECT_LOGIN` |

## Hành vi

| Case | UI |
|------|-----|
| Guest | Navigate login `PATROL_INSPECT_LOGIN` |
| Missing id | failed + `detailMiss` + retry · **không** GET |
| null / 404 | `detailMiss` + retry |
| Network / 4xx | toast `loadError` + retry · **cấm** mock detail |
| Success | render non-empty fields only (hide-null) |
| Back | pop `patrolInspectListBase` |

## UNCLEAR

**none** — path live `GET patrol/findings/{id}` · twin alias ownership · list = sibling · **không** bịa path.

## Handoff → PO

| Field | Value |
|-------|-------|
| DoD | `/cuc/tuan/tuan-kiem/:id` mở = detail phát hiện thật · hide-null · dual chrome · back list |
| AC | auth · miss/empty/error+retry · 11 fields RO · **không** write |
| twin | `hoat-dong-tuan-tuan-kiem-detail` share page · pending_confirm |
| pack | sheet · toolbar/export **none** |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T02:41:47.000Z` |
| versionGate | ok |
| contentHash | sha256:cttkd-detail-analy-20261119-024147 |
| webCommit | `142b799ba30aa781a97aacbedc82f6a7b3716cc5` |
| taskId | `task_654f9f30` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
