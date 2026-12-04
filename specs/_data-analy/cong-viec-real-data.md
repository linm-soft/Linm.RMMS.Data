# Real-data bind — cong-viec (mobile list)

| | |
|---|---|
| feature | `cong-viec` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · Maintenance proxy · same paths web |
| packKind | `list` |
| taskId | `task_fb2905fb` |
| webPage | `WorkListPage.tsx` · zones `GV-W` / `WORK-L` |
| peer | `mnt-list` · `web-rmms-work` cite — **cấm** overwrite |
| demo | **N/A** · **cấm** demo-json / itemsOrDemo |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01** · §B path khớp `cong-viec-bff-endpoints.md`

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | URL-MAP · GET `maintenance/work-orders` · `integration/road-routes/search` | empty title/hint | Toast loadError · **cấm** fake rows |
| `session` | Bearer · roleCaps.qlHat · viewRole cuc | ẩn hub / watchOnly icons | Giữ list |
| `local` | `sessionStorage` `rmms.work.listFilter` · navigator.onLine | default today ICT | offline toast · clear items |
| `derived` | statusClass/statusText · due remain/overdue · filterBadge | `—` | — |
| `query` | incidentId · status · overdue · group · mode=assign | scope banner | assign embed |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| pageTitle | Danh sách công việc | LargeTitle | — | LOOKUP | — | yes | yes |
| orgBand | summary/group | Band | — | GET list `summary` | group query | yes | yes |
| search | Tìm kiếm… | SearchField | — | GET `search` | — | yes | yes |
| hubAssign | Giao việc xử lý | HubRow | — | — | nav van-de / assign | yes | yes |
| filter.route | Tuyến | Select | road-route | GET road-routes/search | routeName | yes | yes |
| filter.from/to | Từ/Đến | Date | — | GET fromDate/toDate | — | yes | yes |
| card.title | (title) | Text | — | GET WorkOrderDto | — | yes | yes |
| card.org | Khu/VP/Phòng | Text | — | GET khu/vanPhong/phong | — | yes | yes |
| card.assign | giao việc cho… | Text | — | GET team/assignee | — | yes | yes |
| card.phone | Gọi điện | Tel | — | GET assigneePhone | — | yes | yes |
| card.route/km | Tuyến · lý trình | Text | — | GET routeName · km* | — | yes | yes |
| card.incident | Từ sự cố… | Text | — | GET incident* | — | yes | yes |
| card.due | thời hạn | Datetime | — | GET dueAt/createdAt | — | yes | yes |
| card.status | Tình trạng… | Status | — | GET status | — | yes | yes |
| act.chat | Trao đổi | Icon | — | — | opens trao-doi | yes | yes |
| act.progress | Cập nhật | Icon | — | — | opens tien-do | yes | yes |
| act.log | Nhật ký | Icon | — | — | opens nhat-ky | yes | yes |
| act.estimate | Giao việc | Icon | — | — | opens uoc-luong | yes | yes |
| export/CRUD | — | OUT | — | — | **cấm** | — | — |

§B path **khớp** `cong-viec-bff-endpoints.md`.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| road-route | GET `integration/road-routes/search` | Integration | Invent dropdown tuyến ngoài API |
| status / workType | GET `maintenance/work-orders/init-data` (opt) | Maintenance | Invent enum ngoài DTO/LOOKUP |
| org group | page.summary bands | OrgManagerSummary | Invent org tree ngoài summary |

## §D — Map / vẽ

`map: none` trên list — không GPS bắt buộc. Peer progress may embed GPS (sibling).

## §E — Progress / vòng đời

| State | UI | API |
|-------|----|-----|
| loading | «Đang tải…» | GET in-flight |
| empty | empty title/hint | GET items=[] |
| offline | toast offline · items=[] | **không** fake |
| load error | toast loadError · items=[] | catch |
| filter apply | reload list | GET + sessionStorage |
| status new/in_progress | show progress icon | derived |
| status done | show log icon | derived |
| watchOnly cuc | ẩn chat/progress/estimate | roleCaps |
| mode=assign | embed AssignFormPage | **không** list bind |

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «list = data thật work-orders» · sibling AC riêng · **cấm** mock cards |
| Design | zones `GV-W` / `WORK-L` · dual · filter sheet · **export: none** |
| SA | giữ Maintenance proxy · **cấm** ERP.* · **cấm** invent CongViecController · Step 4b N/A |
| Dev iOS + Android | cùng §B · prefix mobile-bff · peer cite parity · **cấm** demo fallback |

## Demo / web rows (tham chiếu UI — **không** fake GET 200)

| Field | Value |
|-------|-------|
| Zone | `GV-W` · `WORK-L` · `mnt-search` · `row-mnt-hub` · `filter.sheet` |
| loadError | Không tải được danh sách công việc. |
| offline | Mất sóng — không giả dữ liệu. |
| empty | Chưa có công việc |
| filter empty | Không có công việc trong khoảng ngày đã chọn. |
| dash | `—` |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T04:10:00.000Z |
| versionGate | ok |
| contentHash | sha256:cong-viec-real-data-20261120 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
