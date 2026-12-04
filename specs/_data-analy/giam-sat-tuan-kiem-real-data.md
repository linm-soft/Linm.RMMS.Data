# Real-data bind — giam-sat-tuan-kiem

| | |
|---|---|
| feature | `giam-sat-tuan-kiem` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy Patrol |
| taskId | `task_0485df8a` |
| packKind | `list` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | BY-URL `/giam-sat/tuan-kiem` · `PatrolCheckInsController.Search` · `SuperviseInspectPage`/`SuperviseListPage` · BFF table · `patrolType=Tuần kiểm` | EmptyState SUP-07 · list mở | error + Retry · **cấm** fake cards |
| `derived` | cardTitle · weather/issue/handling · chainage · chip text · activityLine | filter → 0 OK | — |
| `seedCite` | DB Patrol sessions/check-ins type inspect | empty OK | Dev/QA seed nếu AC cần ≥1 card |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| query.patrolType | (lock) | Hidden | — | always `Tuần kiểm` | — | yes | yes |
| items[].id | (id) | — | — | `Items[].CheckIn.Id` | — | yes | yes |
| items[].sessionId | (session) | — | — | `CheckIn.SessionId` | — | yes | yes |
| cardTitle | Họ tên | Text | — | UserDisplayName \|\| UserName | — | yes | yes |
| khuName | Khu | Text | — | KhuName / ZoneOrgName | — | yes | yes |
| vanPhongName | Văn phòng | Text | — | VanPhongName / VpOrgName | — | yes | yes |
| phongName | Phòng | Text | — | PhongName | — | yes | yes |
| plannedRoute | Tuyến dự kiến | Text | route | SessionRouteName / SessionRoute | — | yes | yes |
| actualChainage | Tuyến thực tế | Text | — | CheckIn RouteName+chainage / Route | — | yes | yes |
| weather / issue / handling | … | Text | — | derived from Content/flags (web helpers) | — | yes | yes |
| content | Nội dung | Text | — | CheckIn.Content | — | yes | yes |
| checkInAt | Thời điểm | Text | — | CheckIn.CreatedAt | — | yes | yes |
| photoLocalIds | Ảnh | Thumb | file | CheckIn.PhotoLocalIds | — | yes | yes |
| summary.khu/vp/phong | Totals | SummaryCell | — | `Summary.Khu\|VanPhong\|Phong` | — | yes | yes |
| group.key | (filter) | ListRow | — | `groups[].Key` → query `group` | — | yes | yes |
| hasMore / page | Load more | Button | — | HasMore · Page | — | yes | yes |
| filter* | Filter | Sheet | — | query params · scope `supervise-inspect` · **no write entity** | — | yes | yes |
| segMap / cardNav | Nav | Segment/Nav | — | local | — | yes | yes |
| guest* | Guest | Empty+CTA | — | local auth | — | yes | yes |

§B path **khớp** `giam-sat-tuan-kiem-bff-endpoints.md` — **không** invent resource · **không** primary `attendance-logs` · **không** omit `patrolType`.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| Check-in page (inspect) | `GET patrol/check-ins?patrolType=Tuần kiểm` | Patrol seed inspect | Invent giam-sat-tuan-kiem controller · empty type |
| Route options | derived from page items (+ applied) | route catalog optional P2 | Invent route list API bắt buộc P1 |
| File thumb | FileService ids on PhotoLocalIds | attachments | invent photo URL |

## §D — Map / vẽ (`packKind=list`)

| Mục | Ghi |
|-----|-----|
| Engine | **none** trên slug — segment → sibling `giam-sat-ban-do` |
| Tools | N/A |
| Save | **none** P1 — RO list |

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| Items / Summary | DB Patrol (inspect) | field check-in siblings write | GET refresh appear/filter/retry/load-more | list |
| Filter session | phoneListFilterSession `supervise-inspect` | user | — | sheet/chip |
| Guest | token | user | — | gate |
| Offline / fail | — | network | — | error + Retry · **cấm** fake |

`progress: none` lifecycle entity trên list — refresh only · **cấm** POST trên slug.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «cards = check-ins tuần kiểm thật» · ≠ root `giam-sat` · ≠ road · ≠ hub `tuan-kiem` · ≠ legacy attendance |
| Design | control SUP-* · dual chrome · rich cards · filter sheet · title inspect |
| SA | giữ `patrol/check-ins` + `patrolType=Tuần kiểm` · **cấm invent** |
| Dev iOS+Android | cùng §B · prefix mobile-bff · lock type |

## § Cấm

- Mock / hardcode cards khi BFF OK → **GAP-MOB-REAL-02**  
- Invent `giam-sat-tuan-kiem` API · ERP.* · mfeStdUrl · WebView  
- Primary bind attendance-logs · omit patrolType · gộp map/detail/hub/journal · FilterBar export  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Reuse root filterScope `supervise` hoặc `supervise-road` session (phải `supervise-inspect`)  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T07:15:00.000Z |
| versionGate | ok |
| contentHash | sha256:giam-sat-tuan-kiem-real-data-20261120 |
| taskId | `task_0485df8a` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
