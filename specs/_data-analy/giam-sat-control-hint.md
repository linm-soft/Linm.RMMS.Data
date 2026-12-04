# Control hint — giam-sat (list · `/giam-sat`)

| | |
|---|---|
| feature | `giam-sat` |
| title | Giám sát tuần đường |
| kind | `list` |
| packKind đề xuất | `list` (rich-card check-in · segment list↔map · **≠** hub · **≠** typed Kind A–G) |
| changeScope | `new_page` (native greenfield · web `SuperviseListPage` SSOT · BY-URL list) |
| status | **done** |
| taskId | `task_88dfa348` |
| autoApprove | `ON` |
| demo | **N/A** · zones web `SUP-01…10` |
| ctx | **MISSING** `docs/context/features/giam-sat.md` — cite peer `web-rmms-supervise.md` · `supervise.md` (legacy attendance) · PO tạo CTX slug native |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsSupervise/SuperviseListPage.tsx` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `/giam-sat` · list |
| urlMap | `specs/_web-mobile-to-native/URL-MAP.md` · `SuperviseListPage` · `GET /patrol/check-ins` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-20T03:24:56.000Z` |
| thisAction | **List Giám sát** only · GET `patrol/check-ins` (±search/route/from/to/group) · summary Khu/VP/Phòng · rich cards · filter sheet live · seg map → `/giam-sat/ban-do` · card → `/giam-sat/:id` · **không** POST check-in |
| parent | Home / Field / Cuc deep-link `?group=&from=&to=` |
| peer | `giam-sat-ban-do` · `giam-sat-ban-do-camera` · `giam-sat-tai-san` · `giam-sat-detail` · `giam-sat-tuan-duong` · `giam-sat-tuan-kiem` · `giam-sat-tk-gs-td` · legacy `supervise` (attendance-logs · **không** overwrite) |

**Cấm:** invent `api/v1/giam-sat` · ERP.* · Domains/Master · mfeStdUrl · typed CRUD new_page · ship mock cards · toast giả filter/map · gộp map/detail/hub vào slug list · Excel/export toolbar · bind `attendance-logs` làm primary (legacy `supervise` only).

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`giam-sat-bff-endpoints.md`](giam-sat-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`giam-sat-real-data.md`](giam-sat-real-data.md) | 6b bind §A–§F |
| [`giam-sat-action-tree.md`](giam-sat-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | List owner | `SUP-01` · `#sc-giam-sat` | title «Giám sát tuần đường» |
| 2 | Segment list | `SUP-03` | Danh sách điểm tuần · **on** |
| 3 | Segment map | `SUP-08` | Bản đồ → push `/giam-sat/ban-do` · reset seg list |
| — | Filter sheet | `SUP-02` · `DES-MOB-SUP-FILTER` | search · route · from/to · Apply/Today/Clear · **live** |
| — | Chip row | `SUP-02` | khi có filter applied |
| — | Summary | `SUP-09` / `SUP-10` | Khu · Văn phòng · Phòng + group drill `?group=` |
| — | Cards | `SUP-04` | rich-card rows · load-more |
| — | Empty / error | `SUP-07` | live empty · retry |
| — | Toolbar export | `export: none` | pack list · web **không** · **cấm invent** |

## § Delta Current vs New (`new_page`)

| ID | Current (native / web) | New (CTX peer + live API) | Surface |
|----|------------------------|---------------------------|---------|
| GAP-MOB-GS-NAV-01 | native stub / legacy `supervise` attendance | Dual list `/giam-sat` · STD VN route | entry |
| GAP-MOB-GS-SCR-01 | Web SUP-* | Dual Design pack + reviewUrl | screen |
| GAP-MOB-GS-API-01 | Web GET `patrol/check-ins` | Native cùng Mobile.Bff proxy · **≠** attendance-logs | data |
| GAP-MOB-GS-FLT-01 | Filter sheet live search/route/from/to | Server query · chip · **cấm** toast giả | filter |
| GAP-MOB-GS-SUM-01 | Summary Khu/VP/Phòng + group | Bind `Summary` · toggle `group=` | summary |
| GAP-MOB-GS-MAP-01 | Seg map → `/giam-sat/ban-do` | push sibling · **cấm** toast · **cấm** embed map | nav |
| GAP-MOB-GS-DTL-01 | Card → `/giam-sat/:id` | enqueue/cite `giam-sat-detail` | nav |
| GAP-MOB-GS-CTX-01 | CTX slug MISSING | PO tạo `giam-sat.md` từ peer web-rmms-supervise | docs |

## UI control — như thế nào

Màn list = TopBar title + filter · segment Danh sách/Bản đồ · optional chip + summary · paged rich cards từ GET check-ins · guest → login · empty/error live · **không** POST trên slug.

| Field / row | controlHint | Kit (iOS + Android cùng turn) | Native |
|-------------|----------------|-------------------------------|--------|
| pageTitle | NavTitle | `LinmTopBar` | «Giám sát tuần đường» · lookup `supervise.title` |
| navBack | Back | TopBar leading | pop home / Field |
| navFilter | Text+icon | TopBar trailing | open `SUP-02` sheet · a11y filter |
| segList | Segment on | `LinmSegment` idx 0 | this screen |
| segMap | Segment | idx 1 | navigate `/giam-sat/ban-do` · reset 0 |
| filterSearch | SearchField | sheet | → query `search` |
| filterRoute | Select / picker | sheet | → query `route` |
| filterFrom / filterTo | DateField pair | sheet | → `from`+`to` (ICT yyyy-MM-dd) · range settle |
| filterToday | TextButton | sheet | settle today |
| filterApply / filterClear | Primary / Ghost | sheet | dismiss · reload |
| chipRow | Chip | chip bar | applied summary text |
| summaryKhu/Vp/Phong | SummaryCell | 3 cols | `Summary.*.groupCount` · expand names |
| groupRow | ListRow toggle | name list | set/clear `group=` |
| card* | RichCard | `LinmRichCheckinCard` | bind §B real-data |
| loadMore | Ghost button | footer | page++ append |
| empty / error / retry | Empty / Error | chrome | **cấm** fake cards |
| export / typed CRUD | — | **OUT** | — |

## Fields (`SUP-04` cards — dual copy via lookup)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| pageTitle | Giám sát tuần đường | NavTitle | * | lookup | |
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

| Factor | List `giam-sat` | Note |
|--------|-----------------|------|
| GPS | RO on card/detail only | **cấm** capture / fake trên list |
| camera | thumb RO | photos from check-in · **cấm** POST |
| offline | list mở · empty/error | **cấm** demoItems ship |
| map | sibling `/giam-sat/ban-do` only | **cấm** embed |
| token | Keychain / Encrypted | Bearer BFF |
| filter | search+route+from/to+group server | phoneListFilterSession parity |
| export | **none** | **cấm invent** |

## Hành vi

| Case | UI |
|------|----|
| Appear | GET check-ins page 1 · bind summary+cards |
| URL `?group&from&to` | seed filter · write session · reload |
| Tap filter | open sheet · prefill draft |
| Apply / Today / Clear | settle range · GET · dismiss |
| Expand summary col | show group names · tap → `group=` toggle |
| Segment map | push `giam-sat-ban-do` · reset seg |
| Tap card | push `giam-sat-detail` (+ sessionId) |
| Load more | append next page |
| Guest | empty + CTA login |
| Fail | error + Retry · **cấm** mock |

## Gaps (this new_page)

| ID | Default | Status |
|----|---------|--------|
| GAP-MOB-GS-NAV-01 | Dual route `/giam-sat` | **Must** |
| GAP-MOB-GS-API-01 | GET check-ins via Mobile.Bff | **Must** |
| GAP-MOB-GS-FLT-01 | Live filter sheet | **Must** · cấm toast |
| GAP-MOB-GS-SUM-01 | Summary + group | **Must** |
| GAP-MOB-GS-MAP-01 | Seg → ban-do sibling | **Must** |
| GAP-MOB-GS-DTL-01 | Card → detail | cite/enqueue detail |
| GAP-MOB-GS-CTX-01 | CTX `giam-sat.md` | PO · không block DoR analy |

## UNCLEAR

**none** — BY-URL + `PatrolCheckInsController.Search` + `SuperviseListPage` confirmed · primary ≠ attendance-logs.

## Handoff → PO

| Field | Value |
|-------|-------|
| feature / packKind | `giam-sat` / **list** |
| phase_from / phase_to | `data_analy` **done** → `po` |
| BFF | `giam-sat-bff-endpoints.md` |
| real-data | `giam-sat-real-data.md` |
| action-tree | `giam-sat-action-tree.md` |
| compact | `specs/giam-sat/handoff/data_analy-compact.md` |
| CTX | MISSING → PO từ peer `web-rmms-supervise.md` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T03:24:56.000Z |
| versionGate | ok |
| contentHash | sha256:giam-sat-control-hint-20261120 |
| taskId | `task_88dfa348` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
