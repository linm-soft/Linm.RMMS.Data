# Real-data bind — cuc-tuan-tuan-duong

| | |
|---|---|
| feature | `cuc-tuan-tuan-duong` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy Patrol · twin `hoat-dong-tuan-tuan-duong` · peer field `patrol-history` |
| taskId | `task_dd1d8417` |
| packKind | `list` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | CTX `cuc-tuan-tuan-duong.md` · `PatrolSessionsController` · URL-MAP `/cuc/tuan/tuan-duong` · `PatrolRoadListPage.tsx` · BFF table | EmptyState + retry | toast + errorState + retry · **cấm** fake 200 |
| `derived` | search draft → submit `search` · pager local page | — | — |
| `seedCite` | DB patrol sessions `patrolType=Tuần đường` | empty OK | Dev/QA seed nếu AC cần ≥1 row |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| listHost | Danh sách | List | — | appear = GET `patrol/sessions` | — | yes (`PatrolRoadListPage`) | yes |
| searchInput | Tìm… | SearchField | — | query `search` | — | yes | yes |
| searchBtn | Tìm | TextButton | — | submit reload | — | yes | yes |
| rowCode | Mã | Text | — | `code` | — | yes | yes |
| rowRoute | Tuyến | Text | — | `routeName`/`route` | — | yes | yes |
| rowStatus | Trạng thái | Chip | — | `status` | — | yes | yes |
| rowDate | Ngày tuần | Text | — | `plannedDate`/`startedAt` | — | yes | yes |
| rowUser | Người tuần | Text | — | displayName/userName/assignee | — | yes | yes |
| rowKm | KM | Text | — | `fromKm`/`toKm` | — | yes | yes |
| pager* | Trang | IconButton/Text | — | `page`/`totalPages` | — | yes | yes |
| emptyState / errorState / retry | — | EmptyState / SecondaryButton | — | local + reload | — | yes | yes |
| navBack / title | hub / Tuần đường | BackButton / NavTitle | — | local | — | n/a | yes |
| row tap | → detail | ListRow | — | sibling GET `{id}` | — | yes | yes |

§B path **khớp** `cuc-tuan-tuan-duong-bff-endpoints.md` — **không** invent `cuc-tuan-tuan-duong` resource · **không** write trên list.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| Road sessions | `GET patrol/sessions?patrolType=Tuần đường` | seed Patrol | Invent mobile list controller |
| Labels | LOOKUP_STATIC patrolRoad* | web lookup | Hardcode EN labels |

## §D — Map / vẽ

`packKind=list` → **N/A** map tools. **không** MapLibre trên slug này.

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| items / total | DB Patrol | appear / search / pager | GET sessions | list / pager |
| search draft | local | user | — | SearchField |
| loading / failed | local | network | — | hint / empty+retry |
| Offline / fail | — | network | — | empty + toast · **cấm** mock rows |

`progress: none` lifecycle entity trên list — refresh GET only. Write = **OUT** slug.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «list mở = phiên tuần đường thật» · dual gaps |
| Design | control-list §B · PH zones · **cấm** export CTA |
| SA | giữ `patrol/sessions` · **cấm invent** |
| Dev iOS+Android | cùng §B · prefix mobile-bff · twin reuse |

## § Cấm

- Mock / `demoItems` / hardcode rows khi BFF OK → **GAP-MOB-REAL-02**  
- Invent `cuc-tuan-tuan-duong` API · ERP.* · mfeStdUrl · WebView  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Typed CRUD / export trên slug list  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T23:35:00.000Z |
| versionGate | ok |
| contentHash | sha256:cuc-tuan-tuan-duong-real-data-20261118 |
| taskId | `task_dd1d8417` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
