# Control hint — van-de (list · `/van-de`)

| | |
|---|---|
| feature | `van-de` |
| title | Quản lý vấn đề |
| kind | `list` |
| packKind đề xuất | `list` (incident inbox · filter · cards · FAB · **cấm** Lin* typed CRUD / Kind A–G / erp-form-context) |
| changeScope | `new_page` (native greenfield · web `IncidentListPage` SSOT · **≠** overwrite peer `incident-list` / `web-rmms-incident`) |
| status | **done** |
| taskId | `task_ad71cb31` |
| autoApprove | `ON` |
| demo | **N/A** · zone web `INC-L` |
| ctx | **MISSING** `docs/context/features/van-de.md` — cite peer `incident-list.md` + `web-rmms-incident.md` · PO tạo CTX slug |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsIncident/IncidentListPage.tsx` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `/van-de` |
| urlMap | `specs/_web-mobile-to-native/URL-MAP.md` · `IncidentListPage` · `GET /incident/incidents` · patrol findings/sessions · road-routes/search |
| map | `docs/html-to-native-map.md` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T17:24:54.000Z` |
| thisAction | **List vấn đề** only · segment list/map · filter sheet + chips · cards · FAB create · **không** implement create/detail/checklist/chat |
| parent | shell tab Incident · Home tile «Vấn đề» · back → `trang-chu` |
| peer | `incident-list` · `web-rmms-incident` · siblings `van-de-moi` / `van-de-detail` / `van-de-checklist` / `van-de-trao-doi` — **không** overwrite |

**Cấm:** invent `api/v1/van-de` · ERP.* · mfeStdUrl · typed CRUD · Excel/export toolbar · ship mock list SSOT · gộp create/detail/checklist/chat vào slug · invent filter ngoài web · raw alert.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`van-de-bff-endpoints.md`](van-de-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`van-de-real-data.md`](van-de-real-data.md) | 6b bind §A–§F |
| [`van-de-action-tree.md`](van-de-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | List page | `INC-L` | `data-zone=INC-L` · cards + FAB |
| 2 | Segment | `segment` | Danh sách / Bản đồ sự cố |
| 3 | Map pane | `incident.map` | embedded `GisMapPage` · peer `ban-do` |
| — | In-page tabs | `tabs: none` | segment ≠ tabs |
| — | Filter bar | `filter: sheet+chips` | header Lọc · status/severity chips · ManagerFilterBand |
| — | Toolbar | `toolbar: filter (+ checklist if write)` | **không** reload icon riêng · **không** export |
| — | Toolbar export | `export: none` | web **không** · **cấm invent** |

## UI control — như thế nào

Màn `INC-L` = title «Quản lý vấn đề» + segment + org band + chips + cards + FAB (write). Filter sheet sessionStorage. Dot-scope `?sessionId=` → nav `phat-hien` (peer). Design kit dual · Dev **cấm** raw alert.

| Field / row | controlHint | Kit (iOS + Android cùng turn) | Native |
|-------------|----------------|-------------------------------|--------|
| pageTitle | LargeTitle | `LinmLargeTitle` / nav title | «Quản lý vấn đề» |
| btnChecklist | Toolbar (write) | header action | «Mẫu kiểm tra» → `/van-de/checklist` |
| btnFilter | Toolbar | funnel | «Lọc» → filter sheet |
| segment.list / map | Segment | segmented control | Danh sách / Bản đồ sự cố |
| orgBand | Manager summary | org band | `page.summary` · group filter |
| chip.status | Chip filter | chip | `''` Tất cả TT · `open` Mới |
| chip.severity | Chip toggle | chip | `high` Cao · `medium` Trung bình |
| banner.vis | Banner CTA (write) | peer banner | «Nhận diện sự cố» → `/van-de/moi` |
| listLoading | Loading | indicator | «Đang tải…» |
| listError / offline | Banner error | error + toast | loadError / «Mất sóng — không giả dữ liệu.» |
| listEmpty | Empty | empty state | «Chưa có vấn đề» / filter empty |
| card | List card press | `LinmListCard` | → detail (or phat-hien if sessionId) |
| card.title | Text title | title | `title \|\| code` |
| card.org | Org lines | caption | khu / vanPhong / phong |
| card.type+code | Text meta | secondary | incidentType · code · note |
| card.route+chainage | Place stack | secondary | routeName · km |
| card.discoverer | Text | secondary | reporter/discoverer |
| card.phone | Tel link | link | `reporterPhone` · stopPropagation |
| card.requestedAt | Datetime | secondary | ICT · requestedAt\|\|createdAt |
| card.hasGps | Chip | gps chip | Có/Chưa định vị |
| card.thumb | Thumb | media | mediaIds |
| card.status | Status line | caption | status label / dot confirm |
| entry.chat / assign / detail / map | Icon row | icon buttons | peers · stopPropagation |
| fabCreate | FAB (write) | FAB + | → `/van-de/moi` |
| filter.sheet | Bottom sheet | sheet | search · route · kind · status · from/to · Today/Apply |
| back | Nav back | system | → parent shell / home |

## Fields (`INC-L` — dual copy VN · `INCIDENT_LOOKUP_STATIC`)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| pageTitle | Quản lý vấn đề | LargeTitle | * | lookup | `incident.list.title` |
| btnFilter | Lọc | Toolbar | * | header | open sheet |
| btnChecklist | Mẫu kiểm tra | Toolbar | | roleCaps write | → checklist sibling |
| seg.list | Danh sách | Segment | * | local | — |
| seg.map | Bản đồ sự cố | Segment | * | local | embed Gis |
| search | Tìm kiếm vấn đề… | Text search | | sheet → GET | sessionStorage |
| route | Tuyến | Select | | GET road-routes/search | filter.route |
| kind | Loại | Select | | KIND_FILTER | Damage=Hư/Hỏng · Lost=Mất |
| status | Trạng thái | Chip/Select | | GET status | open/new/in_progress/completed/closed |
| severity | Mức độ | Chip | | GET severity | high/medium toggle |
| from / to | Từ/Đến ngày | Date | * | GET fromDate/toDate | default today ICT |
| group | Nhóm org | Band | | GET group | ManagerFilterBand |
| id | (key) | Hidden | * | GET | nav detail |
| title | (title) | Text | * | GET | card |
| code | (code) | Text meta | | GET | — |
| incidentType | (type) | Text meta | | GET | — |
| routeName / chainage | (place) | Text | | GET | shownRouteName + km |
| discoverer / phone | … | Text / tel | | GET | reporter* |
| requestedAt | (datetime) | Text datetime | * | GET | ICT |
| hasGps | Có/Chưa định vị | Chip | * | GET | — |
| status | Trạng thái: … | Text | * | GET | incidentStatusLabel |
| mediaIds | thumb | Image | | GET | IncidentThumb |
| FAB / banner | Tạo / Nhận diện | FAB/Banner | | write | → van-de-moi |
| export / typed CRUD | — | **OUT** | | — | **cấm invent** |
| close / assign API | — | **OUT** list | | siblings | assign = nav cong-viec only |

## Không có trên slug `van-de` (cấm gộp)

| Surface | Lý do |
|---------|--------|
| Create form `/van-de/moi` | sibling `van-de-moi` · FAB/banner nav only |
| Detail `/van-de/:id` | sibling `van-de-detail` · card/icon nav |
| Checklist `/van-de/checklist` | sibling · header nav |
| Chat `/van-de/trao-doi` | sibling · row icon |
| Assign POST | nav `cong-viec?mode=assign` · **không** POST trên list |
| Excel / export toolbar | web **không** |
| Peer overwrite `incident-list` / `web-rmms-incident` | cite only |

## Kit map (Design → Dev)

| Web chrome | Map | Kit dual |
|------------|---------|----------|
| `.content` `INC-L` | list page | LargeTitle + scroll |
| `.seg` | segment | segmented |
| `ManagerFilterBand` | org band | org summary |
| `.chips` status/severity | filter chips | chips |
| `.listCard` | card | pressable card |
| `.fab` | FAB | FAB write |
| `filter.sheet` | sheet | bottom sheet |
| map pane | embed map | peer Gis / ban-do |

## Tech factors

| Factor | Value |
|--------|-------|
| Auth | JWT · `camIncidentAccess` write → FAB/banner/checklist · assign via `camIncidentCanAssign` |
| Page | `page=1` · `pageSize=50` |
| Filter persist | `sessionStorage` key `rmms.incident.listFilter` · default from/to = today ICT |
| Dot-scope | `?sessionId=` → GET patrol session + findings · row → `/phat-hien/...` |
| Datetime | ICT `formatIctDisplay` |
| Dual | iOS SwiftUI + Android Compose · same BFF |
| DOMAIN | Incident (+ Patrol · Integration cite) · **cấm** ERP.* / Domains/Master |

## Open questions / GAP

| Id | Note |
|----|------|
| GAP-F-VD-01 | CTX `van-de.md` MISSING — PO tạo từ packet + peer cite |
| GAP-F-VD-02 | Map segment = embed Gis · **không** invent Incident map API |
| GAP-F-VD-03 | Export toolbar OUT · **cấm invent** |
| GAP-F-VD-04 | Siblings create/detail/checklist/chat — enqueue riêng · **không** gộp |

## Version meta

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

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
