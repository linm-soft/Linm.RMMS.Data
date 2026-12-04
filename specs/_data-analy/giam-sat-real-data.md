# Real-data bind — giam-sat

| | |
|---|---|
| feature | `giam-sat` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy Patrol |
| taskId | `task_88dfa348` |
| packKind | `list` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | BY-URL `/giam-sat` · `PatrolCheckInsController.Search` · `SuperviseListPage` · BFF table | EmptyState SUP-07 · list mở | error + Retry · **cấm** fake cards |
| `derived` | cardTitle · weather/issue/handling labels · chainage display · chip text · activityLine | filter → 0 OK | — |
| `seedCite` | DB Patrol sessions/check-ins | empty OK | Dev/QA seed nếu AC cần ≥1 card |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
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
| summary.khu/vp/phong | Totals | SummaryCell | — | `Summary.Khu|VanPhong|Phong` | — | yes | yes |
| group.key | (filter) | ListRow | — | `groups[].Key` → query `group` | — | yes | yes |
| hasMore / page | Load more | Button | — | HasMore · Page | — | yes | yes |
| filter* | Filter | Sheet | — | query params · **no write entity** | — | yes | yes |
| segMap / cardNav | Nav | Segment/Nav | — | local | — | yes | yes |
| guest* | Guest | Empty+CTA | — | local auth | — | yes | yes |

§B path **khớp** `giam-sat-bff-endpoints.md` — **không** invent `giam-sat` resource · **không** primary `attendance-logs` trên list.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| Check-in page | `GET patrol/check-ins` | Patrol seed | Invent giam-sat controller |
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
| Items / Summary | DB Patrol | field check-in siblings write | GET refresh appear/filter/retry/load-more | list |
| Filter session | phoneListFilterSession | user | — | sheet/chip |
| Guest | token | user | — | gate |
| Offline / fail | — | network | — | error + Retry · **cấm** fake |

`progress: none` lifecycle entity trên list — refresh only · **cấm** POST trên slug.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «cards = check-ins thật» · ≠ legacy attendance `supervise` |
| Design | control SUP-* · dual chrome · rich cards · filter sheet |
| SA | giữ `patrol/check-ins` · **cấm invent** |
| Dev iOS+Android | cùng §B · prefix mobile-bff |

## § Cấm

- Mock / hardcode cards khi BFF OK → **GAP-MOB-REAL-02**  
- Invent `giam-sat` API · ERP.* · mfeStdUrl · WebView  
- Primary bind attendance-logs · gộp map/detail · FilterBar export  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T03:24:56.000Z |
| versionGate | ok |
| contentHash | sha256:giam-sat-real-data-20261120 |
| taskId | `task_88dfa348` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
