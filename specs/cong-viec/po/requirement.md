# PO — Requirement — cong-viec

| | |
|--|--|
| Feature | `cong-viec` |
| Title | Danh sách công việc |
| Alias | VN · peer EN/legacy `mnt-list` · web `web-rmms-work` · BY-URL `/cong-viec` |
| Lane | `mobile` · packKind=`list` |
| changeScope | `new_page` (list GV-W · filter sheet · orgBand · cards · hub qlHat · peer icons · **cấm** typed CRUD / Kind A–G / erp-form-context / export) |
| formPattern | N/A (list + filter · no write mutate on primary list DoD; `?mode=assign` in-slug embed · **không** list DoD) |
| Role | `po` · `/agent-po-mobile` |
| Status | **confirmed** |
| Task | `task_d402cb21` |
| Prior | data_analy `confirmed` · hash skip `sha256:cong-viec-control-hint-20261120` · **cấm** re-scan demo |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*` only · **cấm** e2e / start:std ở role này) |
| demo | **N/A** · zone web `GV-W` / `WORK-L` |
| peerStdUrl / mfeStdUrl | — · **cấm** |
| CTX | `docs/context/features/cong-viec.md` (**created** · GAP-F-CV-01 closed) |
| Sibling | `cong-viec-detail` · `cong-viec-tien-do` · `cong-viec-nhat-ky` · `cong-viec-trao-doi` · `uoc-luong` · `van-de` (`pending_confirm` · **cấm** start / gộp) |
| Out of scope | invent `api/v1/cong-viec` · ERP.* · Excel/export · POST progress/comments/create trên slug · overwrite peers · mock list SSOT · gộp detail/progress/log/chat/estimate vào DoD list |

## 1. Goal / DoD

Persona Tuần đường / Tuần kiểm / qlHat: mở list native dual (iOS + Android) **Danh sách công việc** — GET work-orders thật, lọc sheet+orgBand, card / peer icon nav siblings. **1 action = 1 feature** — slug `cong-viec` = list `GV-W` only (`GAP-MOB-ACT-07` RO + filter). App chỉ `{BffBase}/mobile-bff/api/v1/…`. **Cấm** ERP.* · WebView · `mfeStdUrl`.

| DoD | Pass when |
|-----|-----------|
| Dual list | iOS SwiftUI + Android Compose · zone `GV-W` · LargeTitle «Danh sách công việc» · orgBand · search · hub (qlHat) · cards `WORK-L` · filter sheet |
| Appear live | GET `maintenance/work-orders?page=1&pageSize=50` (+ filters) · empty/error copy live · **cấm** mock SSOT |
| Filter | sheet route/from/to · Hôm nay/Áp dụng + orgBand group · persist `rmms.work.listFilter` · refetch |
| Hub qlHat | «Giao việc xử lý» → `/van-de` (!incidentId) hoặc `?mode=assign` · deny toast nếu !qlHat |
| Peer-nav | card → detail · chat/progress/log/estimate icons → siblings · **không** POST list |
| Kit reuse | LargeTitle · SearchField · org band · list card · icon buttons · bottom sheet · toast/error banner |
| BE | Step 4b **N/A** · reuse Maintenance GET (+ road-routes) · DOMAIN Maintenance |
| QA (queued) | Maestro slug `cong-viec` · sim 6.9" + emulator · **cấm** `yarn e2e-qa` web / `start:std` |

## 2. Screens / zones (1 surface)

| Screen id | Zone | Route | Chrome | Notes |
|-----------|------|-------|--------|-------|
| `GV-W` | `data-zone=GV-W` · cards `WORK-L` · web `WorkListPage` | `/cong-viec` | LargeTitle + orgBand + search + hub + cards + filter sheet | list owner |

- tabs: **none** (shell tab Work = entry) · filter: **sheet+orgBand** · export: **none** · toolbar: filter
- reviewUrl: (Design next) · peerStdUrl: —
- Entry: Home «Công việc» / shell Work tab → this screen · back → `trang-chu`
- In-slug: `?mode=assign` → AssignFormPage embed · **không** primary list DoD (GAP-F-CV-02)

## 3. Action tree (1 action = 1 feature)

```
trang-chu / shell Work tab
└── cong-viec                      ← THIS · list · GV-W · /cong-viec
    ├── back → shell/home          ← nav parent · không enqueue
    ├── filter sheet / orgBand     ← GET work-orders · in-page
    ├── search                     ← GET search debounce · in-page
    ├── hubAssign (qlHat)          ← van-de / mode=assign · peer/embed
    ├── card press                 ← enqueue cong-viec-detail
    ├── act.chat                   ← enqueue cong-viec-trao-doi
    ├── act.progress               ← enqueue cong-viec-tien-do
    ├── act.log (done)             ← enqueue cong-viec-nhat-ky
    ├── act.estimate / hub+        ← enqueue uoc-luong
    └── ?mode=assign embed         ← in-slug · không enqueue slug mới
```

| feature | action | kind | enqueue |
|---------|--------|------|---------|
| `cong-viec` | List + filter + cards + hub | list | **this** `task_d402cb21` |
| `cong-viec-detail` | Chi tiết WO | sheet | pending_confirm · **cấm** start |
| `cong-viec-tien-do` | Cập nhật tiến độ | sheet | pending_confirm |
| `cong-viec-nhat-ky` | Nhật ký xử lý | list | pending_confirm |
| `cong-viec-trao-doi` | Trao đổi | sheet | pending_confirm |
| `uoc-luong` | Ước lượng / giao | sheet | pending_confirm |
| `van-de` | Chọn sự cố để giao | list | pending_confirm · peer cite |

## 4. Inventory (controlHint · copy analy)

| id | Label VN | controlHint | Required | Bind |
|----|----------|-------------|----------|------|
| pageTitle | Danh sách công việc | LargeTitle | * | WORK_LOOKUP_STATIC |
| btnFilter | Lọc | Toolbar | * | open filter.sheet |
| orgBand | summary/group | Band | | GET page.summary · group |
| search | Tìm kiếm công việc… | SearchField | | GET search debounce 300 |
| scope.incident | (banner khi incidentId) | Banner note | | query `?incidentId=` |
| hubAssign | Giao việc xử lý | HubRow | | qlHat · nav van-de / assign |
| listLoading | Đang tải… | Loading | * | GET in-flight |
| listError / offline | Không tải… / Mất sóng… | Banner+toast | * | fail / !online · clear items |
| listEmpty | Chưa có công việc | Empty | * | GET `[]` / filter empty |
| card.* | title/org/facts/status | Card press | * | GET WorkOrderDto → detail |
| card.phone | Gọi điện | Tel link | | assigneePhone · stopPropagation |
| act.chat | Trao đổi | IconButton | | → cong-viec-trao-doi?id= |
| act.progress | Cập nhật | IconButton | | open statuses → cong-viec-tien-do |
| act.log | Nhật ký | IconButton | | status=done → cong-viec-nhat-ky |
| act.estimate | Giao việc | IconButton | | → /uoc-luong?entry=work |
| filter.sheet | route · from/to | Bottom sheet | * | GET query · Today/Apply |
| mode.assign | AssignForm embed | Embed | | `?mode=assign` · **không** list DoD |
| export / typed CRUD | — | **OUT** | | **cấm invent** |

### Status VN map

| API `status` | VN | chrome |
|--------------|----|--------|
| `new` | Chờ xử lý | warn |
| `in_progress` | Đang xử lý | info |
| `done` | Đã hoàn thành | ok |
| `cancelled` | Đã hủy | gray |

## 5. API (sameMobile · DOMAIN Maintenance · cấm invent)

| Method | Path | Role |
|--------|------|------|
| GET | `maintenance/work-orders` | list · page=1 pageSize=50 · search/routeName/fromDate/toDate/group/incidentId/status/overdue |
| GET | `integration/road-routes/search` | filter route select |
| GET | `maintenance/work-orders/init-data` | optional lookup status/workType |

Prefix: `mobile-bff/api/v1`. **Cấm** invent `api/v1/cong-viec` · ERP.* · App→RMMS host · POST progress/comments/create · Excel/export trên slug.

## 6. Device AC (iOS + Android)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-CV-01 | Appear | Open `/cong-viec` | GET work-orders · spinner → cards / empty |
| AC-CV-02 | GET `[]` | Appear / filter | empty «Chưa có công việc» / filter empty · **cấm** mock |
| AC-CV-03 | GET fail | Appear | banner «Không tải được danh sách công việc.» + toast · retry via filter |
| AC-CV-04 | Offline | Appear / refetch | «Mất sóng — không giả dữ liệu.» · clear items |
| AC-CV-05 | Filter Apply / Today / group | Change filter | write sessionStorage · refetch |
| AC-CV-06 | Default dates | Open sheet | from/to = today ICT |
| AC-CV-07 | Search | Type ≥ debounce | GET search · refresh cards |
| AC-CV-08 | qlHat | Hub visible | tap → van-de / mode=assign · **không** POST list |
| AC-CV-09 | !qlHat | Hub deny | toast deny · hide or block hub |
| AC-CV-10 | watchOnly cuc | viewRole=cuc | ẩn chat/progress/estimate icons |
| AC-CV-11 | Card press | Tap card | push `cong-viec-detail` |
| AC-CV-12 | Peer icons | Tap chat/progress/log/estimate | push siblings · stopPropagation |
| AC-CV-13 | Phone | Tap phone | tel: · stopPropagation · no nav |
| AC-CV-14 | Dual parity | iOS + Android | cùng zones · copy · BFF bind §B |
| AC-CV-15 | Token | Any API | Bearer Keychain / Encrypted · chỉ BffPrefix |
| AC-CV-16 | Alert | Any error | **cấm** UIAlert / AlertDialog · toast / in-app banner |
| AC-CV-17 | Safe area | Layout | title + band + list không đè notch / home |
| AC-CV-18 | mode=assign | Query present | embed AssignForm · **không** fail list DoD |

## 7. Tech factors

| Factor | Value |
|--------|-------|
| Auth | JWT · `roleCaps.qlHat` → hub · `viewRole=cuc` watchOnly ẩn chat/progress/estimate |
| Page | `page=1` · `pageSize=50` |
| Filter persist | `sessionStorage` / native equiv key `rmms.work.listFilter` |
| Query scope | `?incidentId=` · `?status=` · `?overdue=1` · `?group=` · `?mode=assign` |
| Datetime | ICT · empty `—` · remain/overdue derived |
| Export | none · GAP-F-CV-03 closed (OUT) |
| Dual | iOS SwiftUI + Android Compose · same BFF |
| DOMAIN | Maintenance (+ Integration road-routes cite) · **cấm** ERP.* / Domains/Master |
| Step 4b | **N/A** (reuse GET) |

## 8. Gaps / open questions

| Id | Status | Note |
|----|--------|------|
| GAP-F-CV-01 | **closed** | CTX `cong-viec.md` created · cite peers |
| GAP-F-CV-02 | **closed** (decision) | AssignForm `?mode=assign` = in-slug embed · **không** primary list DoD |
| GAP-F-CV-03 | **closed** (decision) | Export OUT · cấm invent |
| GAP-F-CV-04 | **open → enqueue** | Siblings pending_confirm · không gộp |
| GAP-MOB-ACT-07 | ok | list RO + filter only |

## 9. Handoff Design

- Dual kit: LargeTitle · LinmSearchField · orgBand · LinmListCard · LinmIconButton · HubRow · bottom sheet · empty/error
- Zones: `GV-W` · `WORK-L` · `filter.sheet` · `row-mnt-hub` · `mnt-search` · `mode=assign` embed
- Prototype: `specs/cong-viec/ui/prototype/{ios,android}/index.html` (Design)
- **Cấm** invent export toolbar · typed form trên list · raw alert · demo rows

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T04:15:00.000Z |
| versionGate | ok |
| contentHash | sha256:cong-viec-control-hint-20261120 |
| taskId | `task_d402cb21` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
