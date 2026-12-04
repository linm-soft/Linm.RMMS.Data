# Real-data bind — cuc-tuan-tuan-kiem-detail (mobile)

| | |
|---|---|
| feature | `cuc-tuan-tuan-kiem-detail` |
| agent | `agent-data-analy-mobile` |
| packKind | `sheet` |
| mode | `feature_context` |
| taskId | `task_654f9f30` |
| at | `2026-11-19T02:41:47.000Z` |
| bffAlign | khớp `cuc-tuan-tuan-kiem-detail-bff-endpoints.md` · GET `patrol/findings/{id}` |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | `PatrolFindingsController` GET `{id}` · URL-MAP `/cuc/tuan/tuan-kiem/:id` · `PatrolInspectDetailPage.tsx` | LOOKUP `patrolInspect.detailMiss` | LOOKUP `patrolInspect.loadError` + retry |
| `catalog` (labels) | `lookupStatic.ts` `PATROL_INSPECT_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')` | — | — |
| `derived` (auth) | `hasAccessToken()` · `PATROL_INSPECT_LOGIN` | — | Navigate login |
| `derived` (path) | `useParams().id` decodeURIComponent trim | empty id → failed | — |
| `derived` (display) | `chainageKmOnly` · `chainageSpanText` · ICT `dueAt` | hide-null | — |

**CTX:** `docs/context/features/cuc-tuan-tuan-kiem-detail.md` (written this turn từ web SSOT). **Cấm** invent detail mock / `demoItems`.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-----|-------------|---------|------------|
| title | Chi tiết phát hiện | Text | LOOKUP `detailTitle` | **—** | — | yes | gap |
| findingId | (path) | PathParam | — | path → GET `{id}` | — | yes | gap |
| code | Mã | Text | LOOKUP `field.code` | `patrol/findings/{id}` → `code` | — | yes | gap |
| findingKind | Loại | Text | LOOKUP `field.kind` | → `findingKind` | — | yes | gap |
| status | Trạng thái | Text | LOOKUP `field.status` | → `status` | — | yes | gap |
| hangMuc | Hạng mục | Text | LOOKUP `field.hangMuc` | → `hangMuc` | — | yes | gap |
| km | KM | Text | LOOKUP `field.km` | → `kmFrom`/`kmTo` + `sessionRoute` derived | — | yes | gap |
| side | Phía | Text | LOOKUP `field.side` | → `side` | — | yes | gap |
| scope | Phạm vi | Text | LOOKUP `field.scope` | → `scope` | — | yes | gap |
| source | Nguồn | Text | LOOKUP `field.source` | → `source` | — | yes | gap |
| sessionRoute | Tuyến | Text | LOOKUP `field.route` | → `sessionRoute` | — | yes | gap |
| dueAt | Hạn xử lý | DateText | LOOKUP `field.dueAt` | → `dueAt` ICT | — | yes | gap |
| description | Mô tả | Text | LOOKUP `field.description` | → `description` | — | yes | gap |
| emptyMiss | Không tìm thấy phát hiện. | EmptyChrome | LOOKUP `detailMiss` | **—** (null/404) | — | yes | gap |
| errorMsg | Không tải được dữ liệu tuần kiểm. | Text / Toast | LOOKUP `loadError` | **—** | — | yes | gap |
| btnRetry | Thử lại | Button | LOOKUP `retry` | re-GET | — | yes | gap |

**write field=—** toàn bộ (read-only sheet). **cấm** POST/PUT finding trên owner. **hide-null:** empty string → không render field (web `Field`).

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `PATROL_INSPECT_LOOKUP_STATIC` | **không** search API · file + `useFormOptions('web-rmms-activity')` | file cite | Dropdown cứng copy khác page |
| patrol findings | GET `patrol/findings/{id}` | DB Patrol domain | in-app mock SSOT |

## §D — Map / vẽ

`map: none` — km text only · **cấm** embed map / GPS pin P1 trên slug.

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| `status` | GET DTO | **không** trên slug detail | — | Text raw |
| `dueAt` | GET DTO | **không** PATCH trên slug | — | DateText ICT |

Mutation finding / recheck / assign → other owners — **cấm** bind write trên detail owner.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = data thật từ GET patrol/findings/{id}» · AC fields hide-null / empty / error · auth |
| Design | control-map khớp §B · dual iOS/Android · **không** invent FAB/edit/export |
| SA | **không** migration · giữ path `patrol/findings/{id}` |
| Dev | **cấm** mock object SSOT · load BFF · RO hide-null như web |

## § Empty / fail

| Case | UI |
|------|-----|
| empty / missing id | empty `detailMiss` + retry · không GET |
| null / 404 | empty `detailMiss` + retry |
| Network / 4xx | toast/error `loadError` + retry · **cấm** fallback mock |
| Offline | error path · không ship hardcode detail |
| Guest | Navigate login · không GET |

## Cấm

| ❌ | ✅ |
|----|-----|
| In-app mock làm SSOT detail | GET BFF → DB |
| Invent POST/recheck trên slug | sibling field / other |
| Path ≠ `patrol/findings/{id}` | URL-MAP + controller |
| Bind list GET trên detail | list slug `cuc-tuan-tuan-kiem` |
| ERP.* / Domains/Master | Patrol DOMAIN-MAP |
| Invent `—` filler | hide-null như web |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T02:41:47.000Z` |
| contentHash | sha256:cttkd-detail-analy-20261119-024147 |
| webCommit | `142b799ba30aa781a97aacbedc82f6a7b3716cc5` |
| status | done |
| taskId | `task_654f9f30` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
