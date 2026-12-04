# Control hint — cong-viec (list · `/cong-viec`)

| | |
|---|---|
| feature | `cong-viec` |
| title | Danh sách công việc |
| kind | `list` |
| packKind đề xuất | `list` (WO cards · filter sheet · hub assign · peer icons · **cấm** Lin* typed CRUD / Kind A–G / erp-form-context) |
| changeScope | `new_page` (native greenfield · web `WorkListPage` SSOT · **≠** overwrite peer `mnt-list` / `web-rmms-work`) |
| status | **done** |
| taskId | `task_fb2905fb` |
| autoApprove | `ON` |
| demo | **N/A** · zone web `GV-W` / `WORK-L` |
| ctx | **MISSING** `docs/context/features/cong-viec.md` — cite peer `mnt-list.md` + `web-rmms-work.md` · PO tạo CTX slug |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsWork/WorkListPage.tsx` |
| webRoute | `/cong-viec` · product `/work` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `cong-viec` list |
| urlMap | `URL-MAP.md` · `WorkListPage` · `GET /maintenance/work-orders` · `GET /integration/road-routes/search` |
| map | `docs/html-to-native-map.md` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-20T04:10:00.000Z` |
| thisAction | **List công việc** only · search · filter sheet · org band · cards · hub assign (qlHat) · peer icon nav · **không** implement detail/progress/log/chat/estimate/assign form body |
| parent | shell tab Work · Home tile «Công việc» · back → `trang-chu` |
| peer | `mnt-list` · `web-rmms-work` · siblings `cong-viec-detail` / `cong-viec-tien-do` / `cong-viec-nhat-ky` / `cong-viec-trao-doi` / `uoc-luong` — **không** overwrite |

**Cấm:** invent `api/v1/cong-viec` · ERP.* · mfeStdUrl · typed CRUD · Excel/export toolbar · ship mock list SSOT · gộp detail/progress/log/chat/estimate vào slug · invent filter ngoài web · raw alert · demo-json fallback.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`cong-viec-bff-endpoints.md`](cong-viec-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`cong-viec-real-data.md`](cong-viec-real-data.md) | 6b bind §A–§F |
| [`cong-viec-action-tree.md`](cong-viec-action-tree.md) | 7 tree + share/reuse |

## § Delta Current vs New (`new_page` · BY-URL list)

| ID | Current | New (BY-URL + WorkListPage) | Surface |
|----|---------|------------------------------|---------|
| GAP-MOB-CV-LIST-01 | peer `mnt-list` P1 / toast filter | Native `/cong-viec` · live list + filter sheet | screen |
| GAP-MOB-CV-DATA-01 | demo fallback risk (old mnt) | GET work-orders only · empty/error · **cấm** fake rows | bind |
| GAP-MOB-CV-FILTER-01 | toast «Bộ lọc» P1 | sheet route + from/to · `sessionStorage` · road-routes | filter |
| GAP-MOB-CV-HUB-01 | hub → estimate toast | hub qlHat → `/van-de` hoặc assign `?mode=assign` | nav |
| GAP-MOB-CV-PEER-01 | toast peer | icons → BY-URL siblings · **không** API mutate trên list | nav |
| GAP-MOB-CV-PACK-01 | — | **cấm** typed CRUD / export toolbar trên list | pack |

**OUT:** invent WorkListController · ERP.* · mfeStdUrl · overwrite `mnt-list` / `web-rmms-work`.

## § Tab / filter index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | List page | `GV-W` | `data-zone=GV-W` · cards `WORK-L` |
| — | In-page tabs | `tabs: none` | shell tab Work = entry |
| — | Filter bar | `filter: sheet+orgBand` | header Lọc · ManagerFilterBand · route/from/to sheet |
| — | Toolbar | `toolbar: filter` | **không** reload icon riêng · **không** export |
| — | Toolbar export | `export: none` | web **không** · **cấm invent** |

## UI control — như thế nào

Màn `GV-W` = title «Danh sách công việc» + org band + search + hub (qlHat) + cards + filter sheet. Filter `sessionStorage` key `rmms.work.listFilter`. `?mode=assign` → embed AssignFormPage (in-slug · **không** BY-URL riêng). Design kit dual · Dev **cấm** raw alert · **cấm** demo rows.

| Field / row | controlHint | Kit (iOS + Android cùng turn) | Native |
|-------------|----------------|-------------------------------|--------|
| pageTitle | LargeTitle | `LinmLargeTitle` / nav title | «Danh sách công việc» |
| btnFilter | Toolbar | funnel | «Lọc» → filter sheet |
| orgBand | Manager summary | org band | `page.summary` · group filter |
| search | SearchField | `LinmSearchField` | debounce 300 → GET search |
| scope.incident | Banner note | caption | khi `?incidentId=` |
| hubAssign | HubRow (qlHat) | `LinmListRow` + | «Giao việc xử lý» |
| listLoading | Loading | indicator | «Đang tải…» |
| listError / offline | Banner error | error + toast | loadError / «Mất sóng — không giả dữ liệu.» |
| listEmpty | Empty | empty state | «Chưa có công việc» / filter empty |
| card | List card press | `LinmListCard` | → `cong-viec-detail` |
| card.title | Text title | title | `title \|\| code` |
| card.org | Org lines | caption | khu / vanPhong / phong |
| card.facts | WorkFacts | secondary | assign · due · route · incident · phone |
| card.status | Status bar | caption | status VN map |
| act.chat | IconButton | chat | → `cong-viec-trao-doi?id=` · stopPropagation |
| act.progress | IconButton | sync | open statuses → `cong-viec-tien-do?id=` |
| act.log | IconButton | list | status=done → `cong-viec-nhat-ky?id=` |
| act.estimate | IconButton | plus | → `/uoc-luong?entry=work` |
| filter.sheet | Bottom sheet | sheet | route · from/to · Hôm nay/Áp dụng |
| mode.assign | Embed form | in-slug | `?mode=assign` · AssignFormPage · **không** gộp DoD list |
| back | Nav back | system | → parent shell / home |

## Fields (`GV-W` — dual copy VN · `WORK_LOOKUP_STATIC`)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| pageTitle | Danh sách công việc | LargeTitle | * | lookup | `work.list.title` |
| btnFilter | Lọc | Toolbar | * | header | open sheet |
| search | Tìm kiếm công việc… | SearchField | | GET search | debounce |
| hub.title / sub | Giao việc xử lý · … | HubRow | | qlHat | deny toast nếu !qlHat |
| filter.route | Tuyến | Select | | GET road-routes/search | sheet |
| filter.from / to | Từ/Đến ngày | Date | * | GET fromDate/toDate | default today ICT |
| group | Nhóm org | Band | | GET group | ManagerFilterBand |
| id | (key) | Hidden | * | GET | nav detail |
| title / code | (title) | Text | * | GET | card |
| teamName / assigneeName | giao việc cho… | Text | | GET | WorkFacts |
| assigneePhone | Gọi điện | Tel link | | GET | optional |
| routeName / km* | Tuyến · lý trình | Text | | GET | — |
| incident* | Từ sự cố … | Text | | GET | incidentId/code |
| dueAt / createdAt | thời hạn | Datetime | * | GET | ICT · remain/overdue |
| status | Tình trạng xử lý: … | Status | * | GET | new/in_progress/done/cancelled |
| export / typed CRUD | — | **OUT** | | — | **cấm invent** |
| progress/comments POST | — | **OUT** list | | siblings | nav only |

### Status VN map

| API `status` | VN | chrome |
|--------------|----|--------|
| `new` | Chờ xử lý | warn |
| `in_progress` | Đang xử lý | info |
| `done` | Đã hoàn thành | ok |
| `cancelled` | Đã hủy | gray |

## Không có trên slug `cong-viec` (cấm gộp)

| Surface | Lý do |
|---------|--------|
| Detail `/cong-viec/:id` | sibling `cong-viec-detail` · card nav |
| Progress `/cong-viec/tien-do` | sibling · icon sync |
| Log `/cong-viec/nhat-ky` | sibling · icon list |
| Chat `/cong-viec/trao-doi` | sibling · icon chat |
| Estimate `/uoc-luong` | sibling · hub/card plus |
| AssignForm body DoD | in-slug `?mode=assign` · **không** list DoD primary |
| Excel / export toolbar | web **không** |
| Peer overwrite `mnt-list` / `web-rmms-work` | cite only |

## Kit map (Design → Dev)

| Web chrome | Map | Kit dual |
|------------|---------|----------|
| `.content` `GV-W` | list page | LargeTitle + scroll |
| `ManagerFilterBand` | org band | org summary |
| `.search` | search | `LinmSearchField` |
| `.hubRow` | hub | `LinmListRow` |
| `.listCard` `WORK-L` | card | pressable card |
| `.listCardActions` | icon row | `LinmIconButton` |
| `filter.sheet` | sheet | bottom sheet |

## Tech factors

| Factor | Value |
|--------|-------|
| Auth | JWT · `roleCaps.qlHat` → hub · `viewRole=cuc` watchOnly ẩn chat/progress/estimate |
| Page | `page=1` · `pageSize=50` |
| Filter persist | `sessionStorage` `rmms.work.listFilter` · default from/to = today ICT |
| Query scope | `?incidentId=` · `?status=` · `?overdue=1` · `?group=` · `?mode=assign` |
| Datetime | ICT |
| Dual | iOS SwiftUI + Android Compose · same BFF |
| DOMAIN | Maintenance (+ Integration road-routes cite) · **cấm** ERP.* / Domains/Master |

## Open questions / GAP

| Id | Note |
|----|------|
| GAP-F-CV-01 | CTX `cong-viec.md` MISSING — PO tạo từ peer |
| GAP-F-CV-02 | AssignForm in-slug — SA/PO confirm DoD tách vs list |
| GAP-F-CV-03 | export OUT · **cấm invent** |
| GAP-F-CV-04 | siblings enqueue pending_confirm · **không** start trong task này |

## Handoff → PO

| Field | Value |
|-------|-------|
| feature / packKind | `cong-viec` / **list** |
| phase_from / phase_to | `data_analy` **done** → `po` |
| BFF | `cong-viec-bff-endpoints.md` |
| Action tree | `cong-viec-action-tree.md` |
| Real-data | `cong-viec-real-data.md` |
| Next | `/agent-po-mobile` · **cấm** start trong task này |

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
| contentHash | sha256:cong-viec-control-hint-20261120 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
