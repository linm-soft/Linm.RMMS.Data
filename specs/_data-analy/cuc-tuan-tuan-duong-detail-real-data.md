# Real-data bind — cuc-tuan-tuan-duong-detail (mobile)

| | |
|---|---|
| feature | `cuc-tuan-tuan-duong-detail` |
| agent | `agent-data-analy-mobile` |
| packKind | `sheet` |
| mode | `feature_context` |
| taskId | `task_c1659201` |
| at | `2026-11-19T00:50:00.000Z` |
| bffAlign | khớp `cuc-tuan-tuan-duong-detail-bff-endpoints.md` · GET `patrol/sessions/{id}` |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | `PatrolSessionsController` GET `{id}` · URL-MAP `/cuc/tuan/tuan-duong/:id` · `PatrolRoadDetailPage.tsx` | LOOKUP `patrolRoad.detailMiss` | LOOKUP `patrolRoad.loadError` + retry |
| `catalog` (labels) | `lookupStatic.ts` `PATROL_ROAD_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')` | — | — |
| `derived` (auth) | `hasAccessToken()` · `PATROL_ROAD_LOGIN` | — | Navigate login |
| `derived` (path) | `useParams().id` decodeURIComponent trim | empty id → failed | — |
| `derived` (display) | `shownRouteName` · `chainageKmOnly` · user/zone fallbacks · coverage `%` | hide-null | — |

**CTX:** `docs/context/features/cuc-tuan-tuan-duong-detail.md` (written this turn từ web SSOT). **Cấm** invent detail mock / `demoItems`.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-----|-------------|---------|------------|
| title | Chi tiết tuần đường | Text | LOOKUP `detailTitle` | **—** | — | yes | gap |
| sessionId | (path) | PathParam | — | path → GET `{id}` | — | yes | gap |
| code | Mã | Text | LOOKUP `field.code` | `patrol/sessions/{id}` → `code` | — | yes | gap |
| patrolType | Loại tuần | Text | LOOKUP `field.type` | → `patrolType` | — | yes | gap |
| route | Tuyến | Text | LOOKUP `field.route` | → `routeName`/`route` derived | — | yes | gap |
| km | KM | Text | LOOKUP `field.km` | → `fromKm`/`toKm` derived | — | yes | gap |
| status | Trạng thái | Text | LOOKUP `field.status` | → `status` | — | yes | gap |
| plannedDate | Ngày tuần | DateText | LOOKUP `field.date` | → `plannedDate` | — | yes | gap |
| startedAt | Bắt đầu | DateText | LOOKUP `field.started` | → `startedAt` | — | yes | gap |
| user | Người tuần | Text | LOOKUP `field.user` | → displayName/userName/assigneeCode | — | yes | gap |
| zone | Khu | Text | LOOKUP `field.zone` | → khuName/zoneOrgName/assigneeOrgName | — | yes | gap |
| checkInCount | Điểm tuần | Text | LOOKUP `field.checkIns` | → `checkInCount` | — | yes | gap |
| coveragePercent | Phủ sóng | Text | LOOKUP `field.coverage` | → `coveragePercent` | — | yes | gap |
| note | Ghi chú | Text | LOOKUP `field.note` | → `note` | — | yes | gap |
| emptyMiss | Không tìm thấy phiên tuần đường. | EmptyChrome | LOOKUP `detailMiss` | **—** (null/404) | — | yes | gap |
| errorMsg | Không tải được danh sách tuần đường. | Text / Toast | LOOKUP `loadError` | **—** | — | yes | gap |
| btnRetry | Thử lại | Button | LOOKUP `retry` | re-GET | — | yes | gap |

**write field=—** toàn bộ (read-only sheet). **cấm** POST check-ins / PUT session trên owner. **hide-null:** empty string → không render field (web `Field`).

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `PATROL_ROAD_LOOKUP_STATIC` | **không** search API · file + `useFormOptions('web-rmms-activity')` | file cite | Dropdown cứng copy khác page |
| patrol sessions | GET `patrol/sessions/{id}` | DB Patrol domain | in-app mock SSOT |

## §D — Map / vẽ

`map: none` — checkInCount text only · **cấm** embed map / GPS pin P1 trên slug.

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| `status` | GET DTO | **không** trên slug detail | — | Text raw |
| `coveragePercent` | GET DTO | **không** PATCH trên slug | — | text `{n}%` |
| `checkInCount` | GET DTO | **không** POST check-in trên slug | — | count text |

Mutation session / check-in / journal → field / other owners — **cấm** bind write trên detail owner.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = data thật từ GET patrol/sessions/{id}» · AC fields hide-null / empty / error · auth |
| Design | control-map khớp §B · dual iOS/Android · **không** invent FAB/edit/export |
| SA | **không** migration · giữ path `patrol/sessions/{id}` |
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
| Invent POST/check-in trên slug | sibling field / GIS |
| Path ≠ `patrol/sessions/{id}` | URL-MAP + controller |
| Bind list GET trên detail | list slug `cuc-tuan-tuan-duong` |
| ERP.* / Domains/Master | Patrol DOMAIN-MAP |
| Invent `—` filler | hide-null như web |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T00:50:00.000Z` |
| contentHash | sha256:a3daad73d57df517bba7406fb815b82c5cb3746845fcc283a6eac8c2e5145149 |
| webCommit | `098479516d30287aa5f6f50b1a4e7afb66063207` |
| status | done |
| taskId | `task_c1659201` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
