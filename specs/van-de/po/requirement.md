# PO — Requirement — van-de

| | |
|--|--|
| Feature | `van-de` |
| Title | Quản lý vấn đề |
| Alias | VN · peer EN/legacy `incident-list` · web `web-rmms-incident` |
| Lane | `mobile` · packKind=`list` |
| changeScope | `new_page` (list INC-L · filter · cards · FAB nav · **cấm** typed CRUD / Kind A–G / erp-form-context) |
| Role | `po` · `/agent-po-mobile` |
| Status | **confirmed** |
| Task | `task_23829505` |
| Prior | data_analy `confirmed` · hash skip `sha256:van-de-analy-20261119` · **cấm** re-scan demo |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*` only · **cấm** e2e / start:std ở role này) |
| demo | **N/A** · zone web `INC-L` |
| peerStdUrl / mfeStdUrl | — · **cấm** |
| CTX | `docs/context/features/van-de.md` (**created** · GAP-F-VD-01 closed) |
| Sibling | `van-de-moi` · `van-de-detail` · `van-de-checklist` · `van-de-trao-doi` (`pending_confirm` · **cấm** start / gộp) |
| Out of scope | invent `api/v1/van-de` · ERP.* · Excel/export · POST create/close/assign trên slug · overwrite peers · mock list SSOT |

## 1. Goal / DoD

Persona hiện trường / Manager: mở list native dual (iOS + Android) **Quản lý vấn đề** — GET incidents thật, lọc sheet+chips, card press / FAB nav siblings. **1 action = 1 feature** — slug `van-de` = list `INC-L` only (`GAP-MOB-ACT-07` RO + filter). App chỉ `{BffBase}/mobile-bff/api/v1/…`. **Cấm** ERP.* · WebView · `mfeStdUrl`.

| DoD | Pass when |
|-----|-----------|
| Dual list | iOS SwiftUI + Android Compose · zone `INC-L` · LargeTitle «Quản lý vấn đề» · segment · orgBand · chips · cards · FAB |
| Appear live | GET `incident/incidents?page=1&pageSize=50` (+ filters) · empty/error copy live · **cấm** mock SSOT |
| Filter | sheet Apply/Today + status/severity chips + orgBand · persist sessionStorage key `rmms.incident.listFilter` · refetch |
| Map segment | embed peer Gis (`ban-do` / GisMapPage incidentOnly) · **cấm** invent Incident GeoJSON |
| Write-nav | FAB/banner → `van-de-moi` · checklist → `van-de-checklist` · card → `van-de-detail` · chat → `van-de-trao-doi` · assign → `cong-viec?mode=assign` · **không** POST list |
| Kit reuse | LargeTitle · Segment · chips · org band · list card · FAB · bottom sheet · toast/error banner |
| BE | Step 4b **N/A** · reuse Incident GET (+ road-routes · optional patrol) · DOMAIN Incident |
| QA (queued) | Maestro slug `van-de` · sim 6.9" + emulator · **cấm** `yarn e2e-qa` web / `start:std` |

## 2. Screens / zones (1 surface)

| Screen id | Zone | Route | Chrome | Notes |
|-----------|------|-------|--------|-------|
| `INC-L` | `data-zone=INC-L` · web `IncidentListPage` | `/van-de` | LargeTitle + segment + orgBand + chips + cards + FAB | list owner |

- tabs: **none** (segment ≠ tabs) · filter: **sheet+chips+orgBand** · export: **none** · toolbar: filter (+ checklist if write)
- reviewUrl: (Design next) · peerStdUrl: —
- Entry: Home «Vấn đề» / shell Incident tab → this screen · back → `trang-chu`

## 3. Action tree (1 action = 1 feature)

```
trang-chu / shell tab
└── van-de                     ← THIS · list · INC-L · /van-de
    ├── back → shell/home      ← nav parent · không enqueue
    ├── filter sheet/chips     ← GET incidents · in-page
    ├── segment map            ← embed ban-do · peer · không overwrite
    ├── FAB / banner → moi     ← enqueue van-de-moi
    ├── checklist header       ← enqueue van-de-checklist
    ├── card / detail icon     ← enqueue van-de-detail
    ├── chat icon              ← enqueue van-de-trao-doi
    ├── assign icon            ← cong-viec?mode=assign · peer
    └── sessionId row          ← phat-hien · peer
```

| feature | action | kind | enqueue |
|---------|--------|------|---------|
| `van-de` | List + filter + cards | list | **this** `task_23829505` |
| `van-de-moi` | Ghi sự cố | sheet | pending_confirm · **cấm** start |
| `van-de-detail` | Chi tiết | sheet | pending_confirm |
| `van-de-checklist` | Mẫu kiểm tra | sheet | pending_confirm |
| `van-de-trao-doi` | Trao đổi | sheet | pending_confirm |
| `ban-do` / `cong-viec` | map embed / assign | peer | cite · **không** overwrite |

## 4. Inventory (controlHint · copy analy)

| id | Label VN | controlHint | Required | Bind |
|----|----------|-------------|----------|------|
| pageTitle | Quản lý vấn đề | LargeTitle | * | lookup static |
| btnFilter | Lọc | Toolbar | * | open filter.sheet |
| btnChecklist | Mẫu kiểm tra | Toolbar | | write · → van-de-checklist |
| seg.list / seg.map | Danh sách / Bản đồ sự cố | Segment | * | local · map embed |
| orgBand | summary/group | Band | | GET page.summary · group |
| chip.status | Tất cả TT / Mới | Chip | * | '' / open |
| chip.severity | Cao / Trung bình | Chip toggle | * | high / medium |
| banner.vis | Nhận diện sự cố | Banner CTA | | write · → van-de-moi |
| listLoading | Đang tải… | Loading | * | GET in-flight |
| listError / offline | Không tải… / Mất sóng… | Banner+toast | * | fail / !online · clear items |
| listEmpty | Chưa có vấn đề | Empty | * | GET `[]` |
| card.* | title/type/place/… | Card press | * | GET IncidentDto → detail |
| card.phone | tel | Tel link | | reporterPhone · stopPropagation |
| fabCreate | Tạo | FAB | | write · → van-de-moi |
| filter.sheet | search/route/kind/status/from/to | Bottom sheet | * | GET query · Today/Apply |
| export / CRUD / close | — | **OUT** | | **cấm invent** |

## 5. API (sameMobile · DOMAIN Incident · cấm invent)

| Method | Path | Role |
|--------|------|------|
| GET | `incident/incidents` | list · page=1 pageSize=50 · search/status/severity/incidentType/routeName/fromDate/toDate/group/km* |
| GET | `integration/road-routes/search` | filter route select |
| GET | `patrol/sessions/{id}` · `patrol/findings` | optional `?sessionId=` · row → phat-hien |

Prefix: `mobile-bff/api/v1`. **Cấm** invent `api/v1/van-de` · ERP.* · App→RMMS host · POST create/close/assign · Excel/export trên slug.

## 6. Device AC (iOS + Android)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-VD-01 | Appear | Open `/van-de` | GET incidents · spinner → cards / empty |
| AC-VD-02 | GET `[]` | Appear / filter | empty «Chưa có vấn đề» / filter empty · **cấm** mock |
| AC-VD-03 | GET fail | Appear | banner «Không tải danh sách. Thử lại.» + toast · retry via filter |
| AC-VD-04 | Offline | Appear / refetch | «Mất sóng — không giả dữ liệu.» · clear items |
| AC-VD-05 | Filter Apply / Today / chips / group | Change filter | write sessionStorage · refetch |
| AC-VD-06 | Default dates | Open sheet | from/to = today ICT |
| AC-VD-07 | Segment map | Tap Bản đồ sự cố | embed Gis peer · filter props · **cấm** invent map API |
| AC-VD-08 | Write role | FAB / banner / checklist visible | tap → push siblings · **không** POST list |
| AC-VD-09 | No write | roleCaps false | hide FAB/banner/checklist |
| AC-VD-10 | Card press | Tap card / detail | push `van-de-detail` (or phat-hien if sessionId) |
| AC-VD-11 | Phone | Tap phone | tel: · stopPropagation · no nav |
| AC-VD-12 | Assign icon | Tap | nav `cong-viec?mode=assign` · no POST |
| AC-VD-13 | Dual parity | iOS + Android | cùng zones · copy · BFF bind §B |
| AC-VD-14 | Token | Any API | Bearer Keychain / Encrypted · chỉ BffPrefix |
| AC-VD-15 | Alert | Any error | **cấm** UIAlert / AlertDialog · toast / in-app banner |
| AC-VD-16 | Safe area | Layout | title + segment + list + FAB không đè notch / home |

## 7. Tech factors

| Factor | Value |
|--------|-------|
| Auth | JWT · `camIncidentAccess` write → FAB/banner/checklist · `camIncidentCanAssign` → assign icon |
| Page | `page=1` · `pageSize=50` |
| Filter persist | `sessionStorage` / native equiv key `rmms.incident.listFilter` |
| Datetime | ICT `formatIctDisplay` · empty `—` |
| Map | embed peer · GAP-F-VD-02 closed (cite) |
| Export | none · GAP-F-VD-03 closed (OUT) |
| Dual | iOS SwiftUI + Android Compose · same BFF |
| DOMAIN | Incident (+ Patrol · Integration cite) · **cấm** ERP.* / Domains/Master |
| Step 4b | **N/A** (reuse GET) |

## 8. Gaps / open questions

| Id | Status | Note |
|----|--------|------|
| GAP-F-VD-01 | **closed** | CTX `van-de.md` created |
| GAP-F-VD-02 | **closed** (decision) | Map = embed `ban-do` · không invent |
| GAP-F-VD-03 | **closed** (decision) | Export OUT · cấm invent |
| GAP-F-VD-04 | **open → enqueue** | Siblings pending_confirm · không gộp |
| GAP-MOB-ACT-07 | ok | list RO + filter only |

## 9. Handoff Design

- Dual kit: LargeTitle · Segment · chips · orgBand · LinmListCard · FAB · bottom sheet · empty/error
- Zones: `INC-L` · `segment` · `filter.sheet` · `chips` · `fabCreate` · `banner.vis` · `incident.map`
- Prototype: `specs/van-de/ui/prototype/{ios,android}/index.html` (Design)
- **Cấm** invent export toolbar · typed form trên list · raw alert

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T00:27:00.000Z |
| versionGate | ok |
| contentHash | sha256:van-de-analy-20261119 |
| taskId | `task_23829505` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
