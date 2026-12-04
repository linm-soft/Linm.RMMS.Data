# Real-data bind — cuc-nghiem-thu-danh-sach (mobile · Cục list RO)

| | |
|---|---|
| feature | `cuc-nghiem-thu-danh-sach` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy Patrol `NghiemThu` |
| changeScope | `new_page` · **cấm** typed CRUD |
| taskId | `task_25e4ad79` |
| web SSOT | `AcceptListPage.tsx` · `ACCEPT_LOOKUP_STATIC` · `patrolNghiemThuEndpoint.getList` |
| generatedAt | `2026-11-19T03:42:46.000Z` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01** · **GAP-MOB-REAL-02**

## § Delta Current vs New

| Bind | Current | New |
|------|---------|-----|
| List | draft / missing native | GET `patrol/nghiem-thu` · search/page/pageSize=20 |
| Row | — | `code` · `route` · `status` · `resultCode` · KM chainage |
| sameMfe | web PH accept list yes | same resource · mobile prefix |
| CRUD | — | **OUT** list · **cấm** POST/PUT/DELETE |
| init-data | web list **không** gọi | **OUT** P1 list UI (optional later) |
| Files | FileService | **OUT** list |
| Detail | — | sibling GET `{id}` |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | `NghiemThuController` · URL-MAP · AcceptListPage | EmptyChrome · giữ shell | Toast fail · **cấm** fake NT-* |
| `catalog` | `ACCEPT_LOOKUP_STATIC` (labels UI) | — | fallback labelOf |
| `entity` | `rmms_nghiem_thu` (Patrol) | — | soft `IsActive` |
| `demo` | **N/A** | — | **cấm** demo-json SSOT |
| `anti-source` | WO · sessions · ERP.* · field create chrome · invent path | — | **cấm** gộp |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-----|-------------|---------|------------|
| items | Danh sách NT | List cards | — | `GET patrol/nghiem-thu` | — | yes | yes |
| row.code | Mã | Text | — | `code` | — | yes | yes |
| row.route | Tuyến | Text | — | `route` | — | yes | yes |
| row.status | Trạng thái | Chip | — | `status` | — | yes | yes |
| row.result | Kết quả | Chip | — | `resultCode` | — | yes | yes |
| row.km | KM | Text | LOOKUP_STATIC | `kmFrom`/`kmTo` + route | — | yes | yes |
| search | Tìm mã / tuyến / kết quả | SearchText | — | `?search=` | — | yes | yes |
| pager | Trang {page}/{total} | Pagination | — | `?page=&pageSize=20` | — | yes | yes |
| empty/error/retry | … | EmptyChrome/Button | LOOKUP_STATIC | — | — | yes | yes |
| rowTap | Chi tiết | ListRow | — | nav detail + `id` | — | n/a | yes |
| navBack | (hub) | BackButton | — | nav hub | — | n/a | yes |

§B path **khớp** `cuc-nghiem-thu-danh-sach-bff-endpoints.md` — **không** invent root.

### Row line rules

| Line | Rule |
|------|------|
| code | `code` (NT-*) · ẩn span nếu empty |
| title | `route` \|\| `code` \|\| `—` |
| chips | `status` nếu non-empty · `resultCode` nếu non-empty |
| km | `KM: {chainageKmOnly(...)}` · ẩn nếu không có |
| empty | 0 Items + API OK → EmptyChrome · **cấm** inject demo |

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC UI | `ACCEPT_LOOKUP_STATIC` | lookupStatic.ts | invent keys ngoài catalog |
| api list | `GET …/patrol/nghiem-thu` | NghiemThuController | invent path / ERP |
| init-data | `GET …/init-data` | domain live | **OUT** list P1 UI (web không gọi) |
| files | `mobile-bff/api/v1/files/*` | FileService | **OUT** list |

## §D — Map / vẽ

`map: none` — list pack.

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| list page | query | user pager/search | GET list refresh | cards |
| `status` / `resultCode` | entity | owners khác | GET list | chips RO |
| Offline / 4xx | — | network | — | toast + empty · **cấm** fake |

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD list RO · search/pager · keep no FAB · detail AC → sibling |
| Design | dual list · PH-01..05 · hub entry |
| SA | catch-all giữ · **cấm** invent mobile NT controller · **SKIP** Step 4b |
| Dev iOS + Android | §B bind · pageSize=20 · **cấm** demoItems · **cấm** invent path |

## § Cấm

| ❌ | ✅ |
|----|-----|
| In-app `demoItems` SSOT | GET BFF |
| Invent path / ERP.* | `patrol/nghiem-thu` |
| Typed CRUD / FAB Tạo trên list | list RO only |
| Kind B filter / export | search form PH-02 only |
| GET `{id}` / scores editor trên list | sibling detail |
| Step 4b ở data_analy | SA reuse live |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T03:42:46.000Z |
| versionGate | ok |
| contentHash | sha256:5a79ecf10d966ec2e4c8e45f055d2148d0806e7409e7c62fbd74c8a7f5f4f6e3 |
| taskId | `task_25e4ad79` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
