# Real-data bind — cuc-ke-hoach-thong-tin-detail (mobile)

| | |
|---|---|
| feature | `cuc-ke-hoach-thong-tin-detail` |
| agent | `agent-data-analy-mobile` |
| packKind | `sheet` |
| mode | `feature_context` |
| taskId | `task_48c1ae69` |
| at | `2026-11-18T20:20:00.000Z` |
| bffAlign | khớp `cuc-ke-hoach-thong-tin-detail-bff-endpoints.md` · GET `maintenance/work-orders/{id}` |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | `WorkOrdersController` GET `{id}` · URL-MAP `/cuc/ke-hoach/thong-tin/:id` · `PlanInfoDetailPage.tsx` | LOOKUP `planInfo.detailMiss` | LOOKUP `planInfo.loadError` + retry |
| `catalog` (labels) | `lookupStatic.ts` `PLAN_INFO_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')` | — | — |
| `derived` (auth) | `hasAccessToken()` · `PLAN_INFO_LOGIN` | — | Navigate login |
| `derived` (path) | `useParams().id` decodeURIComponent trim | empty id → failed | — |

**CTX:** `docs/context/features/cuc-ke-hoach-thong-tin-detail.md` (written this turn từ web SSOT). **Cấm** invent detail mock / `demoItems`.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-----|-------------|---------|------------|
| title | Chi tiết kế hoạch | Text | LOOKUP `detailTitle` | **—** | — | yes | gap |
| workId | (path) | PathParam | — | path → GET `{id}` | — | yes | gap |
| code | Mã | Text | LOOKUP `field.code` | `maintenance/work-orders/{id}` → `code` | — | yes | gap |
| title | Tiêu đề | Text | LOOKUP `field.title` | → `title` | — | yes | gap |
| routeName | Tuyến | Text | LOOKUP `field.route` | → `routeName` | — | yes | gap |
| workType | Loại việc | Text | LOOKUP `workType.*` | → `workType` | — | yes | gap |
| status | Trạng thái | Text | LOOKUP `status.*` | → `status` | — | yes | gap |
| dueAt | Hạn | DateText | LOOKUP `field.dueAt` | → `dueAt` | — | yes | gap |
| progressPercent | Tiến độ | Text | LOOKUP `field.progress` | → `progressPercent` | — | yes | gap |
| teamName | Đơn vị | Text | LOOKUP `field.team` | → `teamName` | — | yes | gap |
| assigneeName | Người nhận | Text | LOOKUP `field.assignee` | → `assigneeName` | — | yes | gap |
| note | Ghi chú | Text | LOOKUP `field.note` | → `note \|\| description` | — | yes | gap |
| emptyMiss | Không tìm thấy kế hoạch. | EmptyChrome | LOOKUP `detailMiss` | **—** (null/404) | — | yes | gap |
| errorMsg | Không tải được… | Text / Toast | LOOKUP `loadError` | **—** | — | yes | gap |
| btnRetry | Thử lại | Button | LOOKUP `retry` | re-GET | — | yes | gap |

**write field=—** toàn bộ (read-only sheet). **cấm** PATCH progress trên owner.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `PLAN_INFO_LOOKUP_STATIC` | **không** search API · file + `useFormOptions('web-rmms-activity')` | file cite | Dropdown cứng copy khác page |
| work-orders | GET `maintenance/work-orders/{id}` | DB Maintenance domain | in-app mock SSOT |

## §D — Map / vẽ

`map: none`

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| `status` | GET DTO | **không** trên slug detail | — | Text label LOOKUP |
| `progressPercent` | GET DTO | **không** PATCH trên slug | — | text `{n}%` |

Mutation progress/complete → `cong-viec*` / other — **cấm** bind POST trên detail owner.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = data thật từ GET work-orders/{id}» · AC fields/empty/error · auth |
| Design | control-map khớp §B · dual iOS/Android · **không** invent FAB/edit/export |
| SA | **không** migration · giữ path `maintenance/work-orders/{id}` |
| Dev | **cấm** mock object SSOT · load BFF · RO fields như web |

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
| Invent POST/progress trên slug | sibling / `cong-viec*` |
| Path ≠ `maintenance/work-orders/{id}` | URL-MAP + controller |
| Bind list GET trên detail | list slug |
| ERP.* / Domains/Master | Maintenance DOMAIN-MAP |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T20:20:00.000Z |
| contentHash | sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034 |
| webCommit | 18074c5bc11fa6749e9cb520a13c6dc37d0b850d |
