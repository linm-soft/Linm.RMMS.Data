# Real-data bind — van-de (list)

| | |
|---|---|
| feature | `van-de` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · Incident list proxy |
| packKind | `list` |
| taskId | `task_ad71cb31` |
| webPage | `IncidentListPage.tsx` · zone `INC-L` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01** · §B path khớp `van-de-bff-endpoints.md`

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | URL-MAP · GET `incident/incidents` · `IncidentsController.GetList` | «Chưa có vấn đề» / filter empty · **không** mock | «Không tải danh sách. Thử lại.» |
| `api` | GET `integration/road-routes/search` | route select empty | silent / keep draft |
| `api` | GET patrol sessions/findings khi `sessionId` | — | same load error |
| `session` | roleCaps write / assign · JWT | hide FAB/banner/checklist | 401 → error |
| `local` | filter sessionStorage · segment · severityChip · online | — | offline copy |
| `derived` | placeLines · status label · discoverer · ICT datetime · filterOn | — | — |
| `write` | **none** on list slug | — | — |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| id | (key) | Hidden | — | GET items[].id | — | yes | yes |
| title | (title) | Text | — | GET title\|\|code | — | yes | yes |
| code | (code) | Text meta | — | GET code | — | yes | yes |
| incidentType | (type) | Text meta | — | GET incidentType | — | yes | yes |
| routeName | (route) | Text | — | GET routeName/routeCode | — | yes | yes |
| chainage | (km) | Text | — | GET kmStart/kmEnd | — | yes | yes |
| discoverer | Người phát hiện… | Text | — | GET reporter* | — | yes | yes |
| phone | Số điện thoại | Tel | — | GET reporterPhone | — | yes | yes |
| requestedAt | (datetime) | Text datetime | — | GET requestedAt\|\|createdAt | — | yes | yes |
| hasGps | Có/Chưa định vị | Chip | — | GET hasGps | — | yes | yes |
| status | Trạng thái | Text | lookup | GET status | — | yes | yes |
| mediaIds | thumb | Image | — | GET mediaIds | — | yes | yes |
| khu/vanPhong/phong | org | Caption | — | GET *Name | — | yes | yes |
| summary/group | org band | Band | — | GET page.summary · group | — | yes | yes |
| search/route/kind/status/from/to/severity | filters | Sheet/chips | road-routes · KIND · STATUS · SEV | GET query | — | yes | yes |
| fab/banner/checklist/chat/detail/map/assign | nav | FAB/icon | — | local nav | — | yes | yes |
| export / close / POST create | — | **OUT** | — | — | — | no | no |

§B path **khớp** BFF table — list GET (+ optional patrol + road-routes) trên slug · **không** write.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| road-routes | GET `integration/road-routes/search` | filter route select | Invent route list offline SSOT |
| kind/status/severity labels | static `KIND_FILTER` / `STATUS_CHIP` / `SEVERITY_CHIP` + `INCIDENT_LOOKUP_STATIC` | `useFormOptions('web-rmms-incident')` | Invent chip values ngoài web |
| init-data severities | GET init-data | **OUT** list UI primary | — |

## §D — Map / vẽ

`map: embed` — segment «Bản đồ sự cố» = peer `GisMapPage` `incidentOnly` · filter props từ applied · **cấm** invent Incident GeoJSON riêng trên slug.

## §E — Progress / vòng đời

| State | Trigger | UI |
|-------|---------|-----|
| offline | !online | «Mất sóng — không giả dữ liệu.» · clear items |
| loading | mount / filter change GET | «Đang tải…» |
| ready | GET 200 · items>0 | cards INC-L |
| empty | GET 200 · [] | empty / filter empty |
| error | GET fail | banner + toast + retry via filter reload |
| filter | sheet Apply / Today / chips / group | write sessionStorage · refetch |
| map | segment map | embed Gis |
| write-nav | FAB / banner / icons | nav siblings · **không** POST list |

`progress: list + filter lifecycle` — **không** create/edit/close workflow trên slug.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «mở list = GET incidents thật» · filter · FAB nav · tạo CTX `van-de.md` |
| Design | zone `INC-L` · segment · chips · sheet · cards · FAB · dual · **cấm** export invent |
| SA | giữ Incident proxy · Patrol/Integration cite · **cấm** ERP.* / invent `api/v1/van-de` |
| Dev iOS + Android | cùng §B · page=1 pageSize=50 · **cấm** mock SSOT · **không** overwrite peers |

## Demo / web rows (tham chiếu UI — **không** fake GET 200)

| Field | Value |
|-------|-------|
| Zone | `INC-L` · cards `data-field=list.card` |
| Title | Quản lý vấn đề |
| Empty | Chưa có vấn đề |
| Filter empty | Không có vấn đề khớp bộ lọc. |
| Fail load | Không tải danh sách. Thử lại. |
| Offline | Mất sóng — không giả dữ liệu. |
| Datetime | ICT · empty `—` |
| Peer demo cite | `incident-list.md` §5 (UI only) |

## § Cấm

- In-app mock incidents làm SSOT (`GAP-MOB-REAL-02`)
- Invent `api/v1/van-de` / mobile-only DTO fork
- Bind `mfeStdUrl` / ERP.*
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**
- Wire create/close/assign POST / export trên slug list
- Overwrite peer `incident-list` / `web-rmms-incident` artifacts

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T17:24:54.000Z |
| versionGate | ok |
| contentHash | sha256:van-de-analy-20261119 |
| taskId | `task_ad71cb31` |
| status | done |
| ctxHash | MISSING-van-de.md · peer incident-list + web-rmms-incident |
| demoHash | N/A |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
