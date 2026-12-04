# Real-data bind — cuc-nghiem-thu-danh-sach-detail (mobile · Cục sheet RO)

| | |
|---|---|
| feature | `cuc-nghiem-thu-danh-sach-detail` |
| agent | `agent-data-analy-mobile` |
| packKind | `sheet` |
| mode | `feature_context` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy Patrol `NghiemThu` |
| changeScope | `new_page` · **cấm** typed CRUD |
| taskId | `task_29587222` |
| web SSOT | `AcceptDetailPage.tsx` · `ACCEPT_LOOKUP_STATIC` · `patrolNghiemThuEndpoint.getById` |
| at | `2026-11-19T04:29:53.000Z` |
| bffAlign | khớp `cuc-nghiem-thu-danh-sach-detail-bff-endpoints.md` · GET `patrol/nghiem-thu/{id}` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01** · **GAP-MOB-REAL-02**

## § Delta Current vs New

| Bind | Current | New |
|------|---------|-----|
| Detail | draft / missing native | GET `patrol/nghiem-thu/{id}` · hide-null fields |
| Fields | — | code · template · route · KM · status · result · notes · times · assignee · zone · fieldInfo |
| sameMfe | web PH accept detail yes | same resource · mobile prefix |
| CRUD | — | **OUT** sheet · **cấm** POST/PUT/DELETE |
| scores / media | domain có | **OUT** P1 UI (web AcceptDetail không hiện) |
| Files | FileService | **OUT** AcceptDetail RO |
| List | — | sibling list slug |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | `NghiemThuController` GET `{id}` · URL-MAP · AcceptDetailPage | EmptyChrome `detailMiss` · giữ shell | Toast fail · **cấm** fake NT-* |
| `catalog` | `ACCEPT_LOOKUP_STATIC` (labels UI) | — | fallback labelOf |
| `entity` | `rmms_nghiem_thu` (Patrol) | — | soft `IsActive` |
| `derived` (auth) | `hasAccessToken()` · `ACCEPT_LOGIN` | — | Navigate login |
| `derived` (path) | `useParams().id` decodeURIComponent trim | empty id → failed | — |
| `demo` | **N/A** | — | **cấm** demo-json SSOT |
| `anti-source` | WO · sessions · ERP.* · field edit chrome · invent path · scores UI | — | **cấm** gộp |

**CTX:** `docs/context/features/cuc-nghiem-thu-danh-sach-detail.md` (written this turn từ web SSOT).

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-----|-------------|---------|------------|
| title | Chi tiết nghiệm thu | Text | LOOKUP `detailTitle` | **—** | — | yes | yes |
| recordId | (path) | PathParam | — | path → GET `{id}` | — | yes | yes |
| code | Mã | Text | LOOKUP `field.code` | `patrol/nghiem-thu/{id}` → `code` | — | yes | yes |
| template | Mẫu | Text | LOOKUP `field.template` | → `templateLabel \|\| templateType` | — | yes | yes |
| route | Tuyến | Text | LOOKUP `field.route` | → `route` | — | yes | yes |
| km | KM | Text | LOOKUP `field.km` | → `kmFrom`/`kmTo` + route | — | yes | yes |
| status | Trạng thái | Text | LOOKUP `field.status` | → `status` | — | yes | yes |
| result | Kết quả | Text | LOOKUP `field.result` | → `resultCode` | — | yes | yes |
| resultNote | Ghi chú kết quả | Text | LOOKUP `field.resultNote` | → `resultNote` | — | yes | yes |
| inspectedAt | Ngày nghiệm thu | DateText | LOOKUP `field.inspectedAt` | → `inspectedAt` ICT | — | yes | yes |
| workStarted | Bắt đầu | DateText | LOOKUP `field.workStarted` | → `workStartedAt` | — | yes | yes |
| workEnded | Kết thúc | DateText | LOOKUP `field.workEnded` | → `workEndedAt` | — | yes | yes |
| assignee | Người nghiệm thu | Text | LOOKUP `field.assignee` | → `assigneeName \|\| assigneeCode` | — | yes | yes |
| zone | Khu | Text | LOOKUP `field.zone` | → `zoneOrgCode \|\| vpOrgCode` | — | yes | yes |
| fieldInfo | Thông tin hiện trường | Text | LOOKUP `field.fieldInfo` | → `fieldInfo` | — | yes | yes |
| note | Ghi chú | Text | LOOKUP `field.note` | → `note` | — | yes | yes |
| emptyMiss | Không tìm thấy hồ sơ nghiệm thu. | EmptyChrome | LOOKUP `detailMiss` | **—** (null/404) | — | yes | yes |
| errorMsg | Không tải được… | Text / Toast | LOOKUP `loadError` | **—** | — | yes | yes |
| btnRetry | Thử lại | Button | LOOKUP `retry` | re-GET | — | yes | yes |
| navBack | (list) | BackButton | — | nav list | — | n/a | yes |

**write field=—** toàn bộ (read-only sheet). §B path **khớp** BFF table — **không** invent root. Hide-null = web `Field` bỏ nếu `!value`.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC UI | `ACCEPT_LOOKUP_STATIC` | lookupStatic.ts | invent keys ngoài catalog |
| api detail | `GET …/patrol/nghiem-thu/{id}` | NghiemThuController | invent path / ERP |
| init-data | `GET …/init-data` | domain live | **OUT** detail RO P1 UI (web không gọi) |
| files | `mobile-bff/api/v1/files/*` | FileService | **OUT** AcceptDetail |
| scores | DTO `scores[]` | GetById | **OUT** P1 UI (web không hiện) |

## §D — Map / vẽ

`map: none` — sheet pack.

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| detail load | path id | appear / retry | GET `{id}` refresh | fields |
| `status` / `resultCode` | entity | owners khác | GET | Text RO |
| Offline / 4xx | — | network | — | toast + empty · **cấm** fake |

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = data thật từ GET nghiem-thu/{id}» · AC hide-null/empty/error · auth · keep no write |
| Design | dual sheet · PH-10 · list entry · **không** invent FAB/edit/export/scores |
| SA | catch-all giữ · **cấm** invent mobile NT controller · **SKIP** Step 4b |
| Dev iOS + Android | §B bind · hide-null · **cấm** demoItems · **cấm** invent path |

## § Empty / fail

| Case | UI |
|------|-----|
| empty / missing id | empty `detailMiss` + retry · không GET |
| null / 404 | empty `detailMiss` + retry |
| Network / 4xx | toast/error `loadError` + retry · **cấm** fallback mock |
| Offline | error path · không ship hardcode detail |
| Guest | Navigate login · không GET |

## § Cấm

| ❌ | ✅ |
|----|-----|
| In-app `demoItems` SSOT | GET BFF |
| Invent path / ERP.* | `patrol/nghiem-thu/{id}` |
| Typed CRUD / Sửa / Lưu trên slug | sheet RO only |
| scores / MediaIds / GPS edit UI | field pack khác |
| List GET / search trên detail | sibling list |
| Step 4b ở data_analy | SA reuse live |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T04:29:53.000Z |
| versionGate | ok |
| contentHash | sha256:313fdcda35f111bdc3f7b86f40828e40465cac31e4fa16e3da9ca4746a5fdcea |
| taskId | `task_29587222` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
