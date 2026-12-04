# Control hint — giam-sat-tuan-duong (list · `/giam-sat/tuan-duong`)

| | |
|---|---|
| feature | `giam-sat-tuan-duong` |
| title | Giám sát tuần đường |
| kind | `list` |
| packKind đề xuất | `list` (rich-card check-in · `patrolType=Tuần đường` · segment list↔map · **≠** hub · **≠** typed Kind A–G · **≠** root `giam-sat`) |
| changeScope | `new_page` (native greenfield · web `SuperviseRoadPage` SSOT · BY-URL list) |
| status | **done** |
| taskId | `task_0c064757` |
| autoApprove | `ON` |
| demo | **N/A** · zones web SUP-01…10 · split `SuperviseListPage` |
| ctx | `docs/context/features/giam-sat-tuan-duong.md` · peer `giam-sat.md` · `web-rmms-supervise.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsActivity/SuperviseSplitPage.tsx` → `SuperviseListPage` |
| webRoute | `/giam-sat/tuan-duong` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `giam-sat-tuan-duong` · list |
| urlMap | `URL-MAP.md` · `SuperviseRoadPage` · `GET /patrol/check-ins` (+ `patrolType`) |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-20T05:11:32.000Z` |
| thisAction | **List Giám sát tuần đường** only · GET `patrol/check-ins?patrolType=Tuần đường` (±search/route/from/to/group) · filterScope `supervise-road` · summary Khu/VP/Phòng · rich cards · filter sheet live · seg map → `/giam-sat/ban-do` · card → `/giam-sat/:id` · **không** POST check-in |
| parent | Home tile `superviseRoad` / Field / Cuc / roleEntry back |
| peer | `giam-sat` (root · patrolType empty) · `giam-sat-tuan-kiem` · `giam-sat-tk-gs-td` · `giam-sat-ban-do` · `giam-sat-detail` · `tuan-duong` — **không** overwrite |

**Cấm:** invent `api/v1/giam-sat-tuan-duong` · ERP.* · Domains/Master · mfeStdUrl · typed CRUD new_page · ship mock cards · toast giả filter/map · gộp map/detail/hub/journal vào slug · Excel/export toolbar · bind `attendance-logs` primary · omit `patrolType=Tuần đường` (sẽ lẫn root/inspect).

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`giam-sat-tuan-duong-bff-endpoints.md`](giam-sat-tuan-duong-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`giam-sat-tuan-duong-real-data.md`](giam-sat-tuan-duong-real-data.md) | 6b bind §A–§F |
| [`giam-sat-tuan-duong-action-tree.md`](giam-sat-tuan-duong-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | List owner | `SUP-01` · `/giam-sat/tuan-duong` | title «Giám sát tuần đường» · lookup `supervise.title.road` |
| 2 | Segment list | `SUP-03` | Danh sách điểm tuần · **on** |
| 3 | Segment map | `SUP-08` | Bản đồ → push `/giam-sat/ban-do` · reset seg list |
| — | Filter sheet | `SUP-02` · `DES-MOB-SUP-FILTER` · scope `supervise-road` | search · route · from/to · Apply/Today/Clear · **live** |
| — | Chip row | `SUP-02` | khi có filter applied |
| — | Summary | `SUP-09` / `SUP-10` | Khu · Văn phòng · Phòng + group drill `?group=` |
| — | Cards | `SUP-04` | rich-card rows · load-more · **patrolType locked** |
| — | Empty / error | `SUP-07` | live empty · retry |
| — | Toolbar export | `export: none` | pack list · web **không** · **cấm invent** |

## § Delta Current vs New (`new_page`)

| ID | Current (native / web) | New (CTX + live API) | Surface |
|----|------------------------|----------------------|---------|
| GAP-MOB-GSTD-NAV-01 | native stub / home tile | Dual route `/giam-sat/tuan-duong` · STD VN | entry |
| GAP-MOB-GSTD-SCR-01 | Web SuperviseRoadPage split | Dual Design pack + reviewUrl | screen |
| GAP-MOB-GSTD-API-01 | Web GET check-ins + `patrolType=Tuần đường` | Native cùng Mobile.Bff proxy · **≠** attendance-logs · **≠** root empty type | data |
| GAP-MOB-GSTD-FLT-01 | filterScope `supervise-road` live | Server query · chip · **cấm** toast giả · **cấm** reuse root `supervise` scope session | filter |
| GAP-MOB-GSTD-SUM-01 | Summary Khu/VP/Phòng + group | Bind `Summary` · toggle `group=` | summary |
| GAP-MOB-GSTD-MAP-01 | Seg map → `/giam-sat/ban-do` | push sibling · **cấm** toast · **cấm** embed | nav |
| GAP-MOB-GSTD-DTL-01 | Card → `/giam-sat/:id` | enqueue/cite `giam-sat-detail` | nav |
| GAP-MOB-GSTD-PEER-01 | peer `giam-sat` / `giam-sat-tuan-kiem` | **reuse** chrome+API · **không** overwrite peer packs | share |

**OUT:** invent controller · ERP.* · mfeStdUrl · POST check-in · export · journal `giam-sat-tk-gs-td` gộp vào slug.

## UI control — như thế nào

Màn list = TopBar title road + filter · segment Danh sách/Bản đồ · optional chip + summary · paged rich cards từ GET check-ins **với** `patrolType=Tuần đường` · guest → login · empty/error live · **không** POST trên slug.

| Field / row | controlHint | Kit (iOS + Android cùng turn) | Native |
|-------------|----------------|-------------------------------|--------|
| pageTitle | NavTitle | `LinmTopBar` | «Giám sát tuần đường» · `supervise.title.road` |
| navBack | Back | TopBar leading | pop roleEntry / home |
| navFilter | Text+icon | TopBar trailing | open `SUP-02` sheet · a11y filter |
| segList | Segment on | `LinmSegment` idx 0 | this screen |
| segMap | Segment | idx 1 | navigate `/giam-sat/ban-do` · reset 0 |
| filterSearch | SearchField | sheet | → query `search` |
| filterRoute | Select / picker | sheet | → query `route` |
| filterFrom / filterTo | DateField pair | sheet | → `from`+`to` (ICT yyyy-MM-dd) |
| filterToday | TextButton | sheet | settle today |
| filterApply / filterClear | Primary / Ghost | sheet | dismiss · reload |
| chipRow | Chip | chip bar | applied summary text |
| summaryKhu/Vp/Phong | SummaryCell | 3 cols | `Summary.*.groupCount` |
| groupRow | ListRow toggle | name list | set/clear `group=` |
| card* | RichCard | `LinmRichCheckinCard` | bind §B real-data |
| loadMore | Ghost button | footer | page++ append |
| empty / error / retry | Empty / Error | chrome | **cấm** fake cards |
| export / typed CRUD | — | **OUT** | — |
| patrolType | Hidden lock | query | always `Tuần đường` · **cấm** UI đổi |

## Fields (`SUP-04` cards — dual copy via lookup)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| pageTitle | Giám sát tuần đường | NavTitle | * | lookup road | |
| cardTitle | (họ tên / user) | Text | * | UserDisplayName / UserName | |
| khu / vanPhong / phong | Khu · VP · Phòng | Text lines | | Summary item fields | fallback «—» |
| planned | Tuyến dự kiến | Text | | SessionRouteName / SessionRoute | |
| actual | Tuyến thực tế | Text | * | actualChainage / Route | |
| weather / issue / handling | Thời tiết · Sự cố · Xử lý | Text | | card helpers | |
| content | Nội dung | Text 1-line | | Content | + «xem thêm» → detail |
| checkInAt | Thời điểm | Text muted | * | CreatedAt / checkInAt | ICT |
| thumb | Ảnh | Thumb | | PhotoLocalIds | FileService ids |
| emptyTitle | (empty) | Empty | | 0 items | live |
| loadMore | Tải thêm | Button | | HasMore | |

## Tech factors

| Factor | List `giam-sat-tuan-duong` | Note |
|--------|---------------------------|------|
| GPS | RO on card/detail only | **cấm** capture / fake trên list |
| camera | thumb RO | photos from check-in · **cấm** POST |
| offline | list mở · empty/error | **cấm** demoItems ship |
| map | sibling `/giam-sat/ban-do` only | **cấm** embed |
| token | Keychain / Encrypted | Bearer BFF |
| filter | search+route+from/to+group server · scope `supervise-road` | phoneListFilterSession parity · **≠** root scope |
| patrolType | locked `Tuần đường` | **cấm** omit / invent enum |
| export | **none** | **cấm invent** |

## Hành vi

| Case | UI |
|------|----|
| Appear | GET check-ins page 1 · `patrolType=Tuần đường` · bind summary+cards |
| URL `?group&from&to` | seed filter · write `supervise-road` session · reload |
| Tap filter | open sheet · prefill draft |
| Apply / Today / Clear | settle · dismiss · reload |
| Group drill | set/clear `group=` · reload |
| Seg map | push `/giam-sat/ban-do` · **cấm** toast |
| Card | push `/giam-sat/:id` (±sessionId) |
| Load more | page++ append |
| Empty / error | live · Retry |
| Guest | Empty + CTA login |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T05:11:32.000Z |
| versionGate | ok |
| contentHash | sha256:giam-sat-tuan-duong-control-hint-20261120 |
| taskId | `task_0c064757` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
