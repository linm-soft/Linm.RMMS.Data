# Real-data bind — nhat-ky (mobile hub · resolver)

| | |
|---|---|
| feature | `nhat-ky` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · Patrol proxy · same paths web `JournalEntryPage` |
| packKind | `hub` |
| taskId | `task_d811ff86` |
| webPage | `JournalEntryPage.tsx` · zone `TD-04` |
| peer | `web-rmms-cam-journal` cite — **cấm** overwrite |
| demo | **N/A** · **cấm** demo-json / fake session |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01** · §B path khớp `nhat-ky-bff-endpoints.md`

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | GET `patrol/sessions` status=`Đang tuần` audience=`self` | «Chưa có ca» + CTA tuần đường | Toast/banner loadError · **cấm** fake redirect |
| `derived` | pick first `patrolType=Tuần đường` | no-session empty | — |
| `nav` | hit → replace `nhat-ky-session` · CTA → `tuan-duong` | — | — |
| `session` | Bearer JWT | — | giữ empty |
| `local` | navigator / OS online | — | offline toast · **không** fake |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| pageTitle | Sổ nhật ký | LargeTitle | — | LOOKUP / shell | — | yes | yes |
| loading | Đang tải… | Loading | — | local | — | yes | yes |
| emptyTitle | Chưa có ca | Empty | — | derived no road | — | yes | yes |
| emptyBody | Mở ca tuần đường… | Caption | — | local | — | yes | yes |
| btnBackPatrol | Về tuần đường | PrimaryButton | — | — | opens `tuan-duong` | yes | yes |
| sessionPick.id | (hidden) | — | — | GET sessions pick | handoff nav | yes | yes |
| loadError | Không tải được ca | Error | — | catch | — | yes | yes |
| journal lines / POST / PUT / export | — | OUT | — | — | **cấm** | — | — |

§B path **khớp** `nhat-ky-bff-endpoints.md`.

### Resolve rules (P1)

| Rule | Value |
|------|-------|
| status filter | `Đang tuần` (`PATROL_STATUS_ACTIVE`) |
| audience | `self` |
| pageSize | 50 |
| pick | first `patrolType === Tuần đường` |
| on hit | `navigate(journal(id), { replace: true })` |
| on miss | error state `no-session` · empty UI |
| on throw | show message · **không** redirect |

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| patrolType / status | const web types + LOOKUP peer | Patrol | Invent enum ngoài DTO |
| Journal catalog | — | siblings | Invent trên hub |

## §D — Map / vẽ

`map: none` — hub resolver không GPS/map.

## §E — Progress / vòng đời

| State | UI | API |
|-------|----|-----|
| loading | «Đang tải…» | GET in-flight |
| hit active road | silent replace → session list | GET ok · pick |
| no-session | empty + «Về tuần đường» | GET ok · 0 road |
| load error | error text + retry optional | catch 4xx/5xx |
| offline | toast · empty | **không** fake |
| write journal | **OUT** | siblings |

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «mở `/nhat-ky` = GET sessions thật · redirect hoặc empty» · **cấm** mock ca |
| Design | zone `TD-04` · dual · `filter: none` · `export: none` · `toolbar: none` |
| SA | giữ Patrol proxy · **cấm** ERP.* · **cấm** invent NhatKyController · Step 4b N/A |
| Dev iOS + Android | cùng §B · prefix mobile-bff · peer cam-journal cite · **cấm** demo fallback |

## Demo / web rows (tham chiếu UI — **không** fake GET 200)

| Field | Value |
|-------|-------|
| Zone | `TD-04` · loading · empty · error |
| emptyTitle | Chưa có ca |
| emptyBody | Mở ca tuần đường trước khi ghi nhật ký. |
| btnBackPatrol | Về tuần đường |
| loading | Đang tải… |
| loadError fallback | Không tải được ca |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T00:53:16.000Z |
| versionGate | ok |
| contentHash | sha256:nhat-ky-real-data-20261120 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
