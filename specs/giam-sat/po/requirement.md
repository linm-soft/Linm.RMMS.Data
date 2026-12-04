# PO — Requirement — giam-sat

> Status: **confirmed** · task `task_418697fa` · roleOnly `po` · `/agent-po-mobile`  
> Prior: data_analy `confirmed` · compact `handoff/data_analy-compact.md` · hash skip (cấm re-scan demo)  
> autoApprove=ON · e2eQa=ON (queued `/agent-qa*` only)

| | |
|--|--|
| Feature | `giam-sat` |
| Title | [Mobile] Giám sát tuần đường |
| Role | `po` · `/agent-po-mobile` |
| packKind | **list** |
| changeScope | `new_page` |
| lane | mobile (iOS + Android) · **cấm** mfeStdUrl · **cấm** ERP.* |
| BY-URL | `/giam-sat` → `SuperviseListPage` |
| Parent | Home / Field / Cuc (`?group&from&to`) |
| Peer | ≠ legacy `supervise` attendance-logs · cite `giam-sat-ban-do` · enqueue `giam-sat-detail` |
| Demo | **N/A** |
| BE | `Linm.RMMS.WebService` · DOMAIN-MAP Patrol · BFF `GET patrol/check-ins` |
| CTX | `docs/context/features/giam-sat.md` (PO tạo · GAP-MOB-GS-CTX-01 closed) |

## 1. Goal / DoD

Người giám sát mở native `/giam-sat` → list check-in **Live** từ `GET patrol/check-ins` (filter search/route/from/to/group + paging), summary Khu/VP/Phòng, rich cards dual chrome khớp web `SuperviseListPage`, guest/empty/error+Retry đúng AC.

**DoD P1:** appear = page 1 + Summary Live · filter sheet live · load-more · segMap → `/giam-sat/ban-do` · card → `/giam-sat/:id` · **không** POST · **không** fake cards · **không** primary attendance-logs.

## 2. Out of scope (HARD)

| OUT | Lý do |
|-----|-------|
| Invent `api/v1/giam-sat` | BY-URL owner · Patrol check-ins live |
| Primary `attendance-logs` / legacy `supervise` | khác SSOT · English slug |
| POST / PUT check-ins trên slug | write = tuần đường / ca owner |
| Typed CRUD / invent popup | list RO + nav only |
| FilterBar export / Excel | pack list · web không · **cấm invent** |
| ERP.* / Domains/Master | DOMAIN-MAP Patrol |
| mfeStdUrl / WebView | native only |
| Embed map / camera trên list | sibling `giam-sat-ban-do` only |
| Hardcode / demoItems cards khi BFF OK | GAP-MOB-REAL-02 |
| Gộp map/detail/hub vào slug list | GAP-MOB-ACT-01 / action-tree |
| Re-scan demo / crawl CTX | hash skip · GAP-PO-DEMO-RESCAN-01 |

## 3. Actors & entry

| Actor | Entry |
|-------|-------|
| Giám sát / điều hành (auth) | Home / Field / Cuc → tile **Giám sát** · deep link `/giam-sat?group&from&to` |
| Guest | Empty + CTA **Đăng nhập** → `/dang-nhap` |
| Back | pop → home / Field |

## 4. Screens / zones (SUP-*)

| Zone | Label | controlHint | Notes |
|------|-------|-------------|-------|
| SUP-01 | TopBar | NavTitle «Giám sát tuần đường» + Back + Filter | `#sc-giam-sat` · lookup `supervise.title` |
| SUP-02 | Filter sheet | Search · Route · From/To · Apply/Today/Clear | `DES-MOB-SUP-FILTER` · live · chip khi applied |
| SUP-03 | Segment list | Danh sách điểm tuần | **on** this screen |
| SUP-04 | Rich cards | `LinmRichCheckinCard` rows | bind §B · load-more footer |
| SUP-07 | Empty / Error | EmptyState · Error + Retry | **cấm** fake |
| SUP-08 | Segment map | Bản đồ | push `/giam-sat/ban-do` · reset seg 0 |
| SUP-09 / SUP-10 | Summary | Khu · VP · Phòng + group names | toggle `group=` |
| — | Guest | Empty + Primary «Đăng nhập» | → `/dang-nhap` |
| — | Loading | Progress | appear / filter / retry |

`reviewUrl` = Design next (`ui/prototype/ios|android`).

## 5. Action tree (1 action = 1 feature)

| feature | action | enqueue |
|---------|--------|---------|
| **`giam-sat`** | List Giám sát tuần đường (owner list) | **this** |
| `giam-sat-ban-do` | Segment Bản đồ | **cite** (analy done) · **cấm** re-run |
| `giam-sat-detail` | Card → `/giam-sat/:id` | **pending_confirm** · **cấm** auto start PO |
| `giam-sat-tai-san` / child lists / maps / hub | Home tiles | **cite** · không fork |
| `dang-nhap` | Guest CTA | không |
| legacy `supervise` | attendance | **cấm** |

Chrome same-slug (title, filter sheet, chips, summary, cards, load-more, loading, empty, error, retry, segList on) = **không** enqueue (GAP-MOB-ACT-07).

## 6. Data bind (cite analy §A+§B)

| uiField | Source | Notes |
|---------|--------|-------|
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
| filter* | query params | **no write entity** |
| guest* | local auth / token | Keychain / Encrypted |

Prefix: `mobile-bff/api/v1` · sameMobile yes · **cấm** invent resource · **cấm** primary attendance-logs.

## 7. Device AC (list · filter · dual)

| ID | AC |
|----|-----|
| AC-AUTH | Guest → Empty + Đăng nhập · auth → GET page 1 |
| AC-LOAD | Appear → Progress → bind Summary + cards Live |
| AC-SEED | URL `?group&from&to` → seed filter session · reload |
| AC-FILTER | Sheet search/route/from/to · Apply/Today/Clear · live GET · chip · **cấm** toast giả |
| AC-SUM | Summary 3 cols · expand names · tap → `group=` toggle · refresh |
| AC-CARD | Cards = Items Live · fields §B · dual RichCard |
| AC-MORE | HasMore → «Tải thêm» append · không duplicate |
| AC-NAV-MAP | segMap → `/giam-sat/ban-do` · reset seg list · **cấm** toast |
| AC-NAV-DTL | Tap card → `/giam-sat/:id` (+ sessionId) |
| AC-EMPTY | 0 items → EmptyState · list mở · **cấm** fake |
| AC-ERR | GET fail → error + Retry · **cấm** fake cards |
| AC-OFFLINE | Offline = same AC-ERR |
| AC-DUAL | iOS/Android chrome khớp SuperviseListPage (TopBar · Filter · Segment · Summary · Cards) |
| AC-PEER | **không** attendance-logs primary · **không** POST · **không** export |
| AC-LEAVE | dirty N/A RO · **cấm** leave alert |

## 8. PO decisions (open Q từ analy · autoApprove)

| GAP / Q | Decision |
|---------|----------|
| **GAP-MOB-GS-CTX-01** | CTX `docs/context/features/giam-sat.md` **created** từ peer `web-rmms-supervise` + analy · closed |
| **GAP-MOB-GS-NAV-01** | Route native `/giam-sat` · owner this pack · confirmed |
| **GAP-MOB-GS-API-01** | BFF `GET patrol/check-ins` only · **≠** attendance-logs |
| **GAP-MOB-GS-FLT-01** | Filter sheet live server query · ICT yyyy-MM-dd · **cấm** toast giả |
| **GAP-MOB-GS-SUM-01** | Summary + group drill in-slug · confirmed |
| **GAP-MOB-GS-MAP-01** | Seg → `giam-sat-ban-do` cite · **cấm** embed |
| **GAP-MOB-GS-DTL-01** | Card → `giam-sat-detail` **pending_confirm** · Design/TL cite · **cấm** auto start trong task PO |
| UNCLEAR | **none** — hash skip · không AskQuestion · không re-scan |

## 9. Handoff → Design

| Field | Value |
|-------|-------|
| DoD | SUP-01…10 dual chrome · Live list+summary · filter sheet · guest/empty/error |
| controlHint | SUP-* từ `_data-analy/giam-sat-control-hint.md` |
| Prototype | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · zone ids only |
| Filter | sheet `DES-MOB-SUP-FILTER` · export **none** |
| OUT | invent API · POST · ERP · mfeStdUrl · attendance primary · fake cards · embed map |
| Next | `/agent-design-mobile` · **cấm** start Dev/QA trong task PO |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T03:35:00.000Z |
| versionGate | ok |
| priorAnalyHash | sha256:giam-sat-control-hint-20261120 |
| status | confirmed |
| taskId | `task_418697fa` |
| changeScope | new_page |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
