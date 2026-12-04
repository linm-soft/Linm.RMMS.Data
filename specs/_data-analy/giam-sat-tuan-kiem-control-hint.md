# Control hint — giam-sat-tuan-kiem (list · `/giam-sat/tuan-kiem`)

| | |
|---|---|
| feature | `giam-sat-tuan-kiem` |
| title | Giám sát tuần kiểm |
| kind | `list` |
| packKind đề xuất | `list` (rich-card check-in · `patrolType=Tuần kiểm` · segment list↔map · **≠** hub `tuan-kiem` · **≠** typed Kind A–G · **≠** root `giam-sat` · **≠** road) |
| changeScope | `new_page` (native greenfield · web `SuperviseInspectPage` SSOT · BY-URL list) |
| status | **done** |
| taskId | `task_0485df8a` |
| autoApprove | `ON` |
| demo | **N/A** · zones web SUP-01…10 · split `SuperviseListPage` |
| ctx | `docs/context/features/giam-sat-tuan-kiem.md` · peer `giam-sat.md` · `giam-sat-tuan-duong.md` · `web-rmms-supervise.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsActivity/SuperviseSplitPage.tsx` → `SuperviseInspectPage` |
| webRoute | `/giam-sat/tuan-kiem` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `giam-sat-tuan-kiem` · list |
| urlMap | `URL-MAP.md` · `SuperviseInspectPage` · `GET /patrol/check-ins` (+ `patrolType`) |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-20T07:15:00.000Z` |
| thisAction | **List Giám sát tuần kiểm** only · GET `patrol/check-ins?patrolType=Tuần kiểm` (±search/route/from/to/group) · filterScope `supervise-inspect` · summary Khu/VP/Phòng · rich cards · filter sheet live · seg map → `/giam-sat/ban-do` · card → `/giam-sat/:id` · **không** POST check-in |
| parent | Home tile `superviseInspect` / Field / Cuc / roleEntry back |
| peer | `giam-sat` (root · patrolType empty) · `giam-sat-tuan-duong` · `giam-sat-ban-do` · `giam-sat-detail` · hub `tuan-kiem` — **không** overwrite |

**Cấm:** invent `api/v1/giam-sat-tuan-kiem` · ERP.* · Domains/Master · mfeStdUrl · typed CRUD new_page · ship mock cards · toast giả filter/map · gộp map/detail/hub/journal vào slug · Excel/export toolbar · bind `attendance-logs` primary · omit `patrolType=Tuần kiểm` (sẽ lẫn root/road) · gộp field hub `tuan-kiem`.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`giam-sat-tuan-kiem-bff-endpoints.md`](giam-sat-tuan-kiem-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`giam-sat-tuan-kiem-real-data.md`](giam-sat-tuan-kiem-real-data.md) | 6b bind §A–§F |
| [`giam-sat-tuan-kiem-action-tree.md`](giam-sat-tuan-kiem-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | List owner | `SUP-01` · `/giam-sat/tuan-kiem` | title «Giám sát tuần kiểm» · lookup `supervise.title.inspect` |
| 2 | Segment list | `SUP-03` | Danh sách điểm tuần · **on** |
| 3 | Segment map | `SUP-08` | Bản đồ → push `/giam-sat/ban-do` · reset seg list |
| — | Filter sheet | `SUP-02` · `DES-MOB-SUP-FILTER` · scope `supervise-inspect` | search · route · from/to · Apply/Today/Clear · **live** |
| — | Chip row | `SUP-02` | khi có filter applied |
| — | Summary | `SUP-09` / `SUP-10` | Khu · Văn phòng · Phòng + group drill `?group=` |
| — | Cards | `SUP-04` | rich-card rows · load-more · **patrolType locked** |
| — | Empty / error | `SUP-07` | live empty · retry |
| — | Toolbar export | `export: none` | pack list · web **không** · **cấm invent** |

## § Delta Current vs New (`new_page`)

| ID | Current (native / web) | New (CTX + live API) | Surface |
|----|------------------------|----------------------|---------|
| GAP-MOB-GSTK-NAV-01 | native stub / home tile | Dual route `/giam-sat/tuan-kiem` · STD VN | entry |
| GAP-MOB-GSTK-SCR-01 | Web SuperviseInspectPage split | Dual Design pack + reviewUrl | screen |
| GAP-MOB-GSTK-API-01 | Web GET check-ins + `patrolType=Tuần kiểm` | Native cùng Mobile.Bff proxy · **≠** attendance-logs · **≠** root empty · **≠** road | data |
| GAP-MOB-GSTK-FLT-01 | filterScope `supervise-inspect` live | Server query · chip · **cấm** toast giả · **cấm** reuse root/`supervise-road` session | filter |
| GAP-MOB-GSTK-SUM-01 | Summary Khu/VP/Phòng + group | Bind `Summary` · toggle `group=` | summary |
| GAP-MOB-GSTK-MAP-01 | Seg map → `/giam-sat/ban-do` | push sibling · **cấm** toast · **cấm** embed | nav |
| GAP-MOB-GSTK-DTL-01 | Card → `/giam-sat/:id` | enqueue/cite `giam-sat-detail` | nav |
| GAP-MOB-GSTK-PEER-01 | peer `giam-sat` / `giam-sat-tuan-duong` / hub `tuan-kiem` | **reuse** chrome+API · **không** overwrite peer packs | share |

**OUT:** invent controller · ERP.* · mfeStdUrl · POST check-in · export · hub `tuan-kiem` gộp vào slug.

## UI control — như thế nào

Màn list = TopBar title inspect + filter · segment Danh sách/Bản đồ · optional chip + summary · paged rich cards từ GET check-ins **với** `patrolType=Tuần kiểm` · guest → login · empty/error live · **không** POST trên slug.

| Field / row | controlHint | Kit (iOS + Android cùng turn) | Native |
|-------------|----------------|-------------------------------|--------|
| pageTitle | NavTitle | `LinmTopBar` | «Giám sát tuần kiểm» · `supervise.title.inspect` |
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
| patrolType | Hidden lock | query | always `Tuần kiểm` · **cấm** UI đổi |

## Fields (`SUP-04` cards — dual copy via lookup)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| pageTitle | Giám sát tuần kiểm | NavTitle | * | lookup inspect | |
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

| Factor | List `giam-sat-tuan-kiem` | Note |
|--------|---------------------------|------|
| GPS | RO on card/detail only | **cấm** capture / fake trên list |
| camera | thumb RO | photos from check-in · **cấm** POST |
| offline | list mở · empty/error | **cấm** demoItems ship |
| map | sibling `/giam-sat/ban-do` only | **cấm** embed |
| token | Keychain / Encrypted | Bearer BFF |
| filter | search+route+from/to+group server · scope `supervise-inspect` | phoneListFilterSession parity · **≠** root/`supervise-road` |
| patrolType | locked `Tuần kiểm` | **cấm** omit / invent enum |
| export | **none** | **cấm invent** |

## Hành vi

| Case | UI |
|------|----|
| Appear | GET check-ins page 1 · `patrolType=Tuần kiểm` · bind summary+cards |
| URL `?group&from&to` | seed filter · write `supervise-inspect` session · reload |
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
| generatedAt | 2026-11-20T07:15:00.000Z |
| versionGate | ok |
| contentHash | sha256:giam-sat-tuan-kiem-control-hint-20261120 |
| taskId | `task_0485df8a` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
