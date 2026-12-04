# PO — Requirement — giam-sat-tuan-duong

> Status: **confirmed** · task `task_aa2ac322` · roleOnly `po` · `/agent-po-mobile`  
> Prior: data_analy `confirmed` · compact `handoff/data_analy-compact.md` · hash skip (cấm re-scan demo)  
> autoApprove=ON · e2eQa=ON (queued `/agent-qa*` only)

| | |
|--|--|
| Feature | `giam-sat-tuan-duong` |
| Title | [Mobile] Giám sát tuần đường |
| Role | `po` · `/agent-po-mobile` |
| packKind | **list** |
| changeScope | `new_page` |
| lane | mobile (iOS + Android) · **cấm** mfeStdUrl · **cấm** ERP.* |
| BY-URL | `/giam-sat/tuan-duong` → `SuperviseRoadPage` / `SuperviseListPage` |
| Parent | Home tile `superviseRoad` / Field / Cuc / roleEntry back |
| Peer | ≠ root `giam-sat` (empty type) · ≠ `giam-sat-tuan-kiem` · ≠ journal `giam-sat-tk-gs-td` · cite `giam-sat-ban-do` · enqueue `giam-sat-detail` |
| Demo | **N/A** · zones web SUP-01…10 |
| BE | `Linm.RMMS.WebService` · DOMAIN-MAP Patrol · BFF `GET patrol/check-ins?patrolType=Tuần đường` |
| CTX | `docs/context/features/giam-sat-tuan-duong.md` |
| filterScope | `supervise-road` · **≠** root `supervise` session |

## 1. Goal / DoD

Người giám sát mở native `/giam-sat/tuan-duong` → list check-in **Live** từ `GET patrol/check-ins` **với** `patrolType=Tuần đường` (±search/route/from/to/group + paging), summary Khu/VP/Phòng, rich cards dual chrome khớp web `SuperviseRoadPage`, guest/empty/error+Retry đúng AC.

**DoD P1:** appear = page 1 + Summary Live · `patrolType` locked · filter sheet live scope `supervise-road` · load-more · segMap → `/giam-sat/ban-do` · card → `/giam-sat/:id` · **không** POST · **không** fake cards · **không** omit patrolType · **không** primary attendance-logs · **không** reuse root filter session.

## 2. Out of scope (HARD)

| OUT | Lý do |
|-----|-------|
| Invent `api/v1/giam-sat-tuan-duong` | BY-URL owner · Patrol check-ins + type |
| Omit / đổi `patrolType=Tuần đường` | lẫn root / inspect |
| Primary `attendance-logs` / legacy `supervise` | khác SSOT |
| Reuse filterScope `supervise` (root) | phải `supervise-road` |
| POST / PUT check-ins trên slug | write = tuần đường / ca owner |
| Typed CRUD / invent popup | list RO + nav only |
| FilterBar export / Excel | pack list · web không · **cấm invent** |
| ERP.* / Domains/Master | DOMAIN-MAP Patrol |
| mfeStdUrl / WebView | native only |
| Embed map / camera / journal trên list | sibling only |
| Hardcode / demoItems cards khi BFF OK | GAP-MOB-REAL-02 |
| Gộp map/detail/hub/journal vào slug | GAP-MOB-ACT-01 / action-tree |
| Overwrite peer `giam-sat` / `giam-sat-tuan-kiem` / `giam-sat-tk-gs-td` | unique packs |
| Re-scan demo / crawl CTX | hash skip · GAP-PO-DEMO-RESCAN-01 |

## 3. Actors & entry

| Actor | Entry |
|-------|-------|
| Giám sát / điều hành (auth) | Home / Field / Cuc → tile **Giám sát tuần đường** · deep link `/giam-sat/tuan-duong?group&from&to` |
| Guest | Empty + CTA **Đăng nhập** → `/dang-nhap` |
| Back | pop → roleEntry / home / Field |

## 4. Screens / zones (SUP-*)

| Zone | Label | controlHint | Notes |
|------|-------|-------------|-------|
| SUP-01 | TopBar | NavTitle «Giám sát tuần đường» + Back + Filter | lookup `supervise.title.road` |
| SUP-02 | Filter sheet | Search · Route · From/To · Apply/Today/Clear | `DES-MOB-SUP-FILTER` · scope `supervise-road` · live · chip khi applied |
| SUP-03 | Segment list | Danh sách điểm tuần | **on** this screen |
| SUP-04 | Rich cards | `LinmRichCheckinCard` rows | bind §B · load-more · type locked |
| SUP-07 | Empty / Error | EmptyState · Error + Retry | **cấm** fake |
| SUP-08 | Segment map | Bản đồ | push `/giam-sat/ban-do` · reset seg 0 |
| SUP-09 / SUP-10 | Summary | Khu · VP · Phòng + group names | toggle `group=` |
| — | Guest | Empty + Primary «Đăng nhập» | → `/dang-nhap` |
| — | Loading | Progress | appear / filter / retry |
| — | patrolType | Hidden lock | always `Tuần đường` · **cấm** UI đổi |

`reviewUrl` = Design next (`ui/prototype/ios|android`).

## 5. Action tree (1 action = 1 feature)

| feature | action | enqueue |
|---------|--------|---------|
| **`giam-sat-tuan-duong`** | List Giám sát tuần đường (owner · type road) | **this** |
| `giam-sat-ban-do` | Segment Bản đồ | **cite** · **cấm** re-run |
| `giam-sat-detail` | Card → `/giam-sat/:id` | **pending_confirm** · **cấm** auto start PO |
| `giam-sat` | Peer root list (empty type) | **cite** · không overwrite |
| `giam-sat-tuan-kiem` | Peer inspect split | **cite** |
| `giam-sat-tk-gs-td` | Journal road peer | **cite** · ≠ this list |
| `dang-nhap` | Guest CTA | không |
| legacy `supervise` | attendance | **cấm** |

Chrome same-slug (title, filter sheet, chips, summary, cards, load-more, loading, empty, error, retry, segList on, patrolType lock) = **không** enqueue (GAP-MOB-ACT-07).

## 6. Data bind (cite analy §A+§B)

| uiField | Source | Notes |
|---------|--------|-------|
| query.patrolType | lock `Tuần đường` | * · always |
| items[].id / sessionId | `Items[].CheckIn.Id` / `SessionId` | nav detail |
| cardTitle | UserDisplayName \|\| UserName | * |
| khu / vanPhong / phong | KhuName · VanPhongName · PhongName | fallback «—» |
| plannedRoute | SessionRouteName / SessionRoute | |
| actualChainage | RouteName+chainage / Route | * |
| weather / issue / handling | derived Content/flags | web helpers |
| content | CheckIn.Content | 1-line + xem thêm → detail |
| checkInAt | CheckIn.CreatedAt | ICT |
| photoLocalIds | CheckIn.PhotoLocalIds | FileService thumb RO |
| summary.* | Summary.Khu\|VanPhong\|Phong | groupCount + names |
| group.key | groups[].Key → query `group` | toggle |
| hasMore / page | HasMore · Page | load-more append |
| filter* | query · scope `supervise-road` | **no write entity** |
| guest* | local auth / token | Keychain / Encrypted |

Prefix: `mobile-bff/api/v1` · sameMobile yes · **cấm** invent resource · **cấm** primary attendance-logs · **cấm** omit patrolType.

## 7. Device AC (list · filter · dual)

| ID | AC |
|----|-----|
| AC-AUTH | Guest → Empty + Đăng nhập · auth → GET page 1 + `patrolType=Tuần đường` |
| AC-LOAD | Appear → Progress → bind Summary + cards Live (type locked) |
| AC-TYPE | Mọi GET check-ins **phải** kèm `patrolType=Tuần đường` · **cấm** omit / UI đổi |
| AC-SEED | URL `?group&from&to` → seed `supervise-road` session · reload |
| AC-FILTER | Sheet search/route/from/to · Apply/Today/Clear · live GET · chip · scope ≠ root · **cấm** toast giả |
| AC-SUM | Summary 3 cols · expand names · tap → `group=` toggle · refresh |
| AC-CARD | Cards = Items Live · fields §B · dual RichCard |
| AC-MORE | HasMore → «Tải thêm» append · không duplicate |
| AC-NAV-MAP | segMap → `/giam-sat/ban-do` · reset seg list · **cấm** toast |
| AC-NAV-DTL | Tap card → `/giam-sat/:id` (+ sessionId) |
| AC-EMPTY | 0 items → EmptyState · list mở · **cấm** fake |
| AC-ERR | GET fail → error + Retry · **cấm** fake cards |
| AC-OFFLINE | Offline = same AC-ERR |
| AC-DUAL | iOS/Android chrome khớp SuperviseRoadPage (TopBar road · Filter · Segment · Summary · Cards) |
| AC-PEER | **không** attendance-logs · **không** POST · **không** export · **không** overwrite peer packs |
| AC-LEAVE | dirty N/A RO · **cấm** leave alert |

## 8. PO decisions (open Q từ analy · autoApprove)

| GAP / Q | Decision |
|---------|----------|
| **GAP-MOB-GSTD-NAV-01** | Dual route `/giam-sat/tuan-duong` · STD VN · confirmed |
| **GAP-MOB-GSTD-SCR-01** | Dual Design pack + reviewUrl next · confirmed |
| **GAP-MOB-GSTD-API-01** | BFF `GET patrol/check-ins` + `patrolType=Tuần đường` · ≠ attendance · ≠ root empty type |
| **GAP-MOB-GSTD-FLT-01** | Filter sheet live · scope `supervise-road` · ICT yyyy-MM-dd · **cấm** toast · **cấm** reuse root session |
| **GAP-MOB-GSTD-SUM-01** | Summary + group drill in-slug · confirmed |
| **GAP-MOB-GSTD-MAP-01** | Seg → `giam-sat-ban-do` cite · **cấm** embed / toast |
| **GAP-MOB-GSTD-DTL-01** | Card → `giam-sat-detail` **pending_confirm** · **cấm** auto start trong task PO |
| **GAP-MOB-GSTD-PEER-01** | Reuse chrome+API pattern · **không** overwrite peer packs |
| UNCLEAR | **none** — hash skip · không AskQuestion · không re-scan |

## 9. Handoff → Design

| Field | Value |
|-------|-------|
| DoD | SUP-01…10 dual chrome · title road · Live list+summary · type locked · filter `supervise-road` · guest/empty/error |
| controlHint | SUP-* từ `_data-analy/giam-sat-tuan-duong-control-hint.md` |
| Prototype | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · zone ids only |
| Filter | sheet `DES-MOB-SUP-FILTER` · scope `supervise-road` · export **none** |
| OUT | invent API · omit patrolType · POST · ERP · mfeStdUrl · attendance primary · fake cards · embed map · overwrite peers |
| Next | `/agent-design-mobile` · **cấm** start Dev/QA trong task PO |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T05:20:00.000Z |
| versionGate | ok |
| contentHash | sha256:giam-sat-tuan-duong-po-requirement-20261120 |
| taskId | `task_aa2ac322` |
| status | confirmed |
| priorAnalyHash | sha256:giam-sat-tuan-duong-control-hint-20261120 · sha256:giam-sat-tuan-duong-real-data-20261120 |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
