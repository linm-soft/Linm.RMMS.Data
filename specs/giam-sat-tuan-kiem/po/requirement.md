# PO — Requirement — giam-sat-tuan-kiem

> Status: **confirmed** · task `task_0b35b1fc` · roleOnly `po` · `/agent-po-mobile`  
> Prior: data_analy `confirmed` · compact `handoff/data_analy-compact.md` · hash skip (cấm re-scan demo)  
> autoApprove=ON · e2eQa=ON (queued `/agent-qa*` only)

| | |
|--|--|
| Feature | `giam-sat-tuan-kiem` |
| Title | [Mobile] Giám sát tuần kiểm |
| Role | `po` · `/agent-po-mobile` |
| packKind | **list** |
| changeScope | `new_page` |
| lane | mobile (iOS + Android) · **cấm** mfeStdUrl · **cấm** ERP.* |
| BY-URL | `/giam-sat/tuan-kiem` → `SuperviseInspectPage` / `SuperviseListPage` |
| Parent | Home tile `superviseInspect` / Field / Cuc / roleEntry back |
| Peer | ≠ root `giam-sat` (empty type) · ≠ `giam-sat-tuan-duong` · ≠ hub `tuan-kiem` · ≠ journal `giam-sat-tk-gs-td` · cite `giam-sat-ban-do` · enqueue `giam-sat-detail` |
| Demo | **N/A** · zones web SUP-01…10 |
| BE | `Linm.RMMS.WebService` · DOMAIN-MAP Patrol · BFF `GET patrol/check-ins?patrolType=Tuần kiểm` |
| CTX | `docs/context/features/giam-sat-tuan-kiem.md` |
| filterScope | `supervise-inspect` · **≠** root `supervise` · **≠** `supervise-road` |

## 1. Goal / DoD

Người giám sát mở native `/giam-sat/tuan-kiem` → list check-in **Live** từ `GET patrol/check-ins` **với** `patrolType=Tuần kiểm` (±search/route/from/to/group + paging), summary Khu/VP/Phòng, rich cards dual chrome khớp web `SuperviseInspectPage`, guest/empty/error+Retry đúng AC.

**DoD P1:** appear = page 1 + Summary Live · `patrolType` locked · filter sheet live scope `supervise-inspect` · load-more · segMap → `/giam-sat/ban-do` · card → `/giam-sat/:id` · **không** POST · **không** fake cards · **không** omit patrolType · **không** primary attendance-logs · **không** reuse root/`supervise-road` filter session.

## 2. Out of scope (HARD)

| OUT | Lý do |
|-----|-------|
| Invent `api/v1/giam-sat-tuan-kiem` | BY-URL owner · Patrol check-ins + type |
| Omit / đổi `patrolType=Tuần kiểm` | lẫn root / road |
| Primary `attendance-logs` / legacy `supervise` | khác SSOT |
| Reuse filterScope `supervise` (root) hoặc `supervise-road` | phải `supervise-inspect` |
| POST / PUT check-ins trên slug | write = tuần kiểm / ca owner |
| Typed CRUD / invent popup | list RO + nav only |
| FilterBar export / Excel | pack list · web không · **cấm invent** |
| ERP.* / Domains/Master | DOMAIN-MAP Patrol |
| mfeStdUrl / WebView | native only |
| Embed map / camera / journal trên list | sibling only |
| Hardcode / demoItems cards khi BFF OK | GAP-MOB-REAL-02 |
| Gộp map/detail/hub/journal vào slug | GAP-MOB-ACT-01 / action-tree |
| Overwrite peer `giam-sat` / `giam-sat-tuan-duong` / hub `tuan-kiem` / `giam-sat-tk-gs-td` | unique packs |
| Re-scan demo / crawl CTX | hash skip · GAP-PO-DEMO-RESCAN-01 |

## 3. Actors & entry

| Actor | Entry |
|-------|-------|
| Giám sát / điều hành (auth) | Home / Field / Cuc → tile **Giám sát tuần kiểm** · deep link `/giam-sat/tuan-kiem?group&from&to` |
| Guest | Empty + CTA **Đăng nhập** → `/dang-nhap` |
| Back | pop → roleEntry / home / Field |

## 4. Screens / zones (SUP-*)

| Zone | Label | controlHint | Notes |
|------|-------|-------------|-------|
| SUP-01 | TopBar | NavTitle «Giám sát tuần kiểm» + Back + Filter | lookup `supervise.title.inspect` |
| SUP-02 | Filter sheet | Search · Route · From/To · Apply/Today/Clear | `DES-MOB-SUP-FILTER` · scope `supervise-inspect` · live · chip khi applied |
| SUP-03 | Segment list | Danh sách điểm tuần | **on** this screen |
| SUP-04 | Rich cards | `LinmRichCheckinCard` rows | bind §B · load-more · type locked |
| SUP-07 | Empty / Error | EmptyState · Error + Retry | **cấm** fake |
| SUP-08 | Segment map | Bản đồ | push `/giam-sat/ban-do` · reset seg 0 |
| SUP-09 / SUP-10 | Summary | Khu · VP · Phòng + group names | toggle `group=` |
| — | Guest | Empty + Primary «Đăng nhập» | → `/dang-nhap` |
| — | Loading | Progress | appear / filter / retry |
| — | patrolType | Hidden lock | always `Tuần kiểm` · **cấm** UI đổi |

`reviewUrl` = Design next (`ui/prototype/ios|android`).

## 5. Action tree (1 action = 1 feature)

| feature | action | enqueue |
|---------|--------|---------|
| **`giam-sat-tuan-kiem`** | List Giám sát tuần kiểm (owner · type inspect) | **this** |
| `giam-sat-ban-do` | Segment Bản đồ | **cite** · **cấm** re-run |
| `giam-sat-detail` | Card → `/giam-sat/:id` | **pending_confirm** · **cấm** auto start PO |
| `giam-sat` | Peer root list (empty type) | **cite** · không overwrite |
| `giam-sat-tuan-duong` | Peer road split | **cite** |
| `tuan-kiem` | Hub field peer | **cite** · ≠ this list |
| `giam-sat-tk-gs-td` | Journal peer | **cite** · ≠ this list |
| `dang-nhap` | Guest CTA | không |
| legacy `supervise` | attendance | **cấm** |

Chrome same-slug (title, filter sheet, chips, summary, cards, load-more, loading, empty, error, retry, segList on, patrolType lock) = **không** enqueue (GAP-MOB-ACT-07).

## 6. Data bind (cite analy §A+§B)

| uiField | Source | Notes |
|---------|--------|-------|
| query.patrolType | lock `Tuần kiểm` | * · always |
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
| filter* | query · scope `supervise-inspect` | **no write entity** |
| guest* | local auth / token | Keychain / Encrypted |

Prefix: `mobile-bff/api/v1` · sameMobile yes · **cấm** invent resource · **cấm** primary attendance-logs · **cấm** omit patrolType.

## 7. Device AC (list · filter · dual)

| ID | AC |
|----|-----|
| AC-AUTH | Guest → Empty + Đăng nhập · auth → GET page 1 + `patrolType=Tuần kiểm` |
| AC-LOAD | Appear → Progress → bind Summary + cards Live (type locked) |
| AC-TYPE | Mọi GET check-ins **phải** kèm `patrolType=Tuần kiểm` · **cấm** omit / UI đổi |
| AC-SEED | URL `?group&from&to` → seed `supervise-inspect` session · reload |
| AC-FILTER | Sheet search/route/from/to · Apply/Today/Clear · live GET · chip · scope ≠ root/road · **cấm** toast giả |
| AC-SUM | Summary 3 cols · expand names · tap → `group=` toggle · refresh |
| AC-CARD | Cards = Items Live · fields §B · dual RichCard |
| AC-MORE | HasMore → «Tải thêm» append · không duplicate |
| AC-NAV-MAP | segMap → `/giam-sat/ban-do` · reset seg list · **cấm** toast |
| AC-NAV-DTL | Tap card → `/giam-sat/:id` (+ sessionId) |
| AC-EMPTY | 0 items → EmptyState · list mở · **cấm** fake |
| AC-ERR | GET fail → error + Retry · **cấm** fake cards |
| AC-OFFLINE | Offline = same AC-ERR |
| AC-DUAL | iOS/Android chrome khớp SuperviseInspectPage (TopBar inspect · Filter · Segment · Summary · Cards) |
| AC-PEER | **không** attendance-logs · **không** POST · **không** export · **không** overwrite peer packs |
| AC-LEAVE | dirty N/A RO · **cấm** leave alert |

## 8. PO decisions (open Q từ analy · autoApprove)

| GAP / Q | Decision |
|---------|----------|
| **GAP-MOB-GSTK-NAV-01** | Dual route `/giam-sat/tuan-kiem` · STD VN · confirmed |
| **GAP-MOB-GSTK-SCR-01** | Dual Design pack + reviewUrl next · confirmed |
| **GAP-MOB-GSTK-API-01** | BFF `GET patrol/check-ins` + `patrolType=Tuần kiểm` · ≠ attendance · ≠ root empty · ≠ road |
| **GAP-MOB-GSTK-FLT-01** | Filter sheet live · scope `supervise-inspect` · ICT yyyy-MM-dd · **cấm** toast · **cấm** reuse root/road session |
| **GAP-MOB-GSTK-SUM-01** | Summary + group drill in-slug · confirmed |
| **GAP-MOB-GSTK-MAP-01** | Seg → `giam-sat-ban-do` cite · **cấm** embed / toast |
| **GAP-MOB-GSTK-DTL-01** | Card → `giam-sat-detail` **pending_confirm** · **cấm** auto start trong task PO |
| **GAP-MOB-GSTK-PEER-01** | Reuse chrome+API pattern · **không** overwrite peer packs |
| UNCLEAR | **none** — hash skip · không AskQuestion · không re-scan |

## 9. Handoff → Design

| Field | Value |
|-------|-------|
| DoD | SUP-01…10 dual chrome · title inspect · Live list+summary · type locked · filter `supervise-inspect` · guest/empty/error |
| controlHint | SUP-* từ `_data-analy/giam-sat-tuan-kiem-control-hint.md` |
| Prototype | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · zone ids only |
| Filter | sheet `DES-MOB-SUP-FILTER` · scope `supervise-inspect` · export **none** |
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
| generatedAt | 2026-11-20T07:12:00.000Z |
| versionGate | ok |
| contentHash | sha256:giam-sat-tuan-kiem-po-requirement-20261120 |
| taskId | `task_0b35b1fc` |
| status | confirmed |
| priorAnalyHash | sha256:giam-sat-tuan-kiem-control-hint-20261120 · sha256:giam-sat-tuan-kiem-real-data-20261120 |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
