# PO — Requirement — giam-sat-tk-gs-td

> Status: **confirmed** · task `task_c032ebd8` · roleOnly `po` · `/agent-po-mobile`  
> Prior: data_analy `confirmed` · compact `handoff/data_analy-compact.md` · hash skip (cấm re-scan demo)  
> autoApprove=ON · e2eQa=ON (queued `/agent-qa*` only)

| | |
|--|--|
| Feature | `giam-sat-tk-gs-td` |
| Title | [Mobile] Giám sát tuần đường (journal TK/GS TD) |
| Role | `po` · `/agent-po-mobile` |
| packKind | **list** |
| changeScope | `new_page` |
| lane | mobile (iOS + Android) · **cấm** mfeStdUrl · **cấm** ERP.* |
| BY-URL | `/giam-sat/tk-gs-td` → `SuperviseRoadJournalPage` |
| Parent | Home SuperviseHomeCard (road) / Field / Cuc / roleEntry back |
| Peer | ≠ `giam-sat-tuan-duong` (list+map) · ≠ root `giam-sat` · ≠ `giam-sat-tuan-kiem` · ≠ `nhat-ky` · enqueue `giam-sat-tk-gs-td-detail` |
| Demo | **N/A** · zones web SUP-JRN-01…09 |
| BE | `Linm.RMMS.WebService` · DOMAIN-MAP Patrol · BFF `GET patrol/check-ins?patrolType=Tuần đường` pageSize 500 |
| CTX | `docs/context/features/giam-sat-tk-gs-td.md` |
| filterScope | `supervise-road` · journal from/to (±group) · **không** search/route trên web journal |

## 1. Goal / DoD

Người giám sát (hạt trưởng / quản lý ca) mở native `/giam-sat/tk-gs-td` → **journal** check-in tuần đường **Live** từ multi-page `GET patrol/check-ins` **với** `patrolType=Tuần đường` (pageSize **500** · ≤3 pages · sort=asc · ±from/to/group), view chat↔card, group theo nhân sự (client), summary Khu/VP/Phòng, nhận xét/ký receiver trên sheet, row → `/giam-sat/tk-gs-td/:lineId`. Guest/empty/error+Retry đúng AC.

**DoD P1:** appear = multi-page bulk + Summary Live · `patrolType` locked · filter sheet live scope `supervise-road` · chat/card + group person · review/sign sheet · row → detail sibling · **không** map seg · **không** POST check-in mới · **không** fake rows · **không** omit patrolType · **không** primary `journal-lines` / `attendance-logs` · **không** pageSize 20 như road list.

## 2. Out of scope (HARD)

| OUT | Lý do |
|-----|-------|
| Invent `api/v1/giam-sat-tk-gs-td` | BY-URL owner · Patrol check-ins + type |
| Omit / đổi `patrolType=Tuần đường` | lẫn root / inspect / nhat-ky |
| pageSize 20 + load-more như `giam-sat-tuan-duong` | journal = bulk 500 · multi-page |
| Primary `journal-lines` / `attendance-logs` | khác SSOT |
| Segment bản đồ / embed map | ≠ `giam-sat-tuan-duong` · map none trên slug |
| POST check-in mới trên slug | write check-in = ca / tuần đường owner |
| FilterBar export / Excel | pack list · web không · **cấm invent** |
| Typed CRUD / invent popup | list RO + sign sheet only |
| ERP.* / Domains/Master | DOMAIN-MAP Patrol |
| mfeStdUrl / WebView | native only |
| Hardcode / demoItems khi BFF OK | GAP-MOB-REAL-02 |
| Gộp road list+map / inspect / nhat-ky vào slug | GAP-MOB-ACT-01 |
| Overwrite peer packs | unique packs |
| Re-scan demo / crawl CTX | hash skip · GAP-PO-DEMO-RESCAN-01 |
| Invent alternate sign path | web `receiver-sign` · SA verify BE |

## 3. Actors & entry

| Actor | Entry |
|-------|-------|
| Hạt trưởng giám sát / quản lý ca (auth) | Home SuperviseHomeCard (road) / Field / Cuc → journal · deep link `/giam-sat/tk-gs-td?from&to&grouped` |
| Reviewer (sign) | Sheet SUP-JRN-09 · note + pad · save |
| ADMIN (clear sign) | Sheet clear API · package ADMIN only |
| Guest | Empty + CTA **Đăng nhập** → `/dang-nhap` |
| Back | pop → roleEntry / home / Field |

## 4. Screens / zones (SUP-JRN-*)

| Zone | Label | controlHint | Notes |
|------|-------|-------------|-------|
| SUP-JRN-01 | TopBar | NavTitle «Giám sát tuần đường» + Back + Filter | lookup `supervise.title.road` |
| SUP-JRN-02 | Filter sheet | From/To · Apply/Today | scope `supervise-road` · live · **không** search/route (web journal) |
| SUP-JRN-03 | View seg | «Dòng thời gian» (chat) · «Danh sách» (card) | **≠** list↔map |
| SUP-JRN-04 | Group person | Checkbox «Group theo nhân sự» | client sort name+time |
| SUP-JRN-05 | Chip row | from–to · optional group name | display applied filter |
| SUP-JRN-06 | Summary | Khu · VP · Phòng + group drill | `Summary.*` · toggle `group=` |
| SUP-JRN-07 | Rows | Thread bubbles / road cards · review CTA | bind §B · tap → detail |
| SUP-JRN-08 | Empty / Error / Cap | EmptyState · Error+Retry · cap hint | live · total > loaded |
| SUP-JRN-09 | Sign sheet | note + pad · Save / Clear pad / Clear API | POST receiver-sign · ADMIN clear |
| — | Guest | Empty + Primary «Đăng nhập» | → `/dang-nhap` |
| — | Loading | Progress | appear / filter / retry / sign |
| — | patrolType | Hidden lock | always `Tuần đường` · pageSize 500 |

`reviewUrl` = Design next (`ui/prototype/ios|android`).

## 5. Action tree (1 action = 1 feature)

| feature | action | enqueue |
|---------|--------|---------|
| **`giam-sat-tk-gs-td`** | Journal Giám sát tuần đường (owner · type road · bulk 500) | **this** |
| `giam-sat-tk-gs-td-detail` | Row → `/giam-sat/tk-gs-td/:lineId` | **pending_confirm** · **cấm** auto start PO |
| `giam-sat-tuan-duong` | Peer list+map | **cite** · ≠ journal |
| `giam-sat` | Peer root | **cite** |
| `giam-sat-tuan-kiem` | Peer inspect | **cite** |
| `nhat-ky` | Peer journal-lines | **cite** · ≠ this |
| `dang-nhap` | Guest CTA | không |
| `giam-sat-ban-do` / `giam-sat-detail` | map / root detail | **cấm** enqueue từ journal |

Chrome same-slug (title, filter, chips, view seg, group, summary, rows, cap, sign sheet, loading, empty, error, retry, patrolType lock) = **không** enqueue (GAP-MOB-ACT-07).

## 6. Data bind (cite analy §A+§B)

| uiField | Source | Notes |
|---------|--------|-------|
| query.patrolType | lock `Tuần đường` | * · always |
| query.from/to | DateField → ICT | filter sheet |
| query.group | groups[].Key | summary drill |
| items[].id / sessionId | `Items[].CheckIn.Id` / `SessionId` | nav detail |
| personHead / cardTitle | UserDisplayName \|\| UserName | * · khi grouped |
| khu / vanPhong / phong | KhuName · VanPhongName · PhongName | fallback «—» |
| plannedRoute | SessionRouteName / SessionRoute | |
| actualChainage | RouteName+chainage / Route | |
| weather / issue / handling | derived Content/flags | web helpers |
| content | CheckIn.Content | |
| checkInAt | CheckIn.CreatedAt | ICT |
| photoLocalIds | CheckIn.PhotoLocalIds | FileService thumb RO |
| receiverNote / Sign* | CheckIn.Receiver* | RO trên row · write sheet |
| summary.* | Summary.Khu\|VanPhong\|Phong | groupCount |
| totalCount / loaded | TotalCount vs items.length | cap hint |
| viewMode / grouped | local | Segment / Checkbox |
| filter* | query · scope `supervise-road` | **no write entity** |
| signSheet | POST receiver-sign / clear | note · signImage · ids |
| guest* | local auth / token | Keychain / Encrypted |

Prefix: `mobile-bff/api/v1` · sameMobile yes · pageSize **500** · sort=asc · multi-page ≤3 · **cấm** invent · **cấm** primary journal-lines · **cấm** omit patrolType.

## 7. Device AC (list · filter · dual · sign)

| ID | AC |
|----|-----|
| AC-AUTH | Guest → Empty + Đăng nhập · auth → multi-page GET + `patrolType=Tuần đường` · pageSize 500 |
| AC-LOAD | Appear → Progress → bind Summary + rows Live (type locked · sort asc) |
| AC-TYPE | Mọi GET check-ins **phải** kèm `patrolType=Tuần đường` · **cấm** omit / UI đổi |
| AC-BULK | pageSize=500 · ≤3 pages merge · **≠** pageSize 20 load-more road list |
| AC-SEED | URL `?from&to&grouped` → seed `supervise-road` · reload |
| AC-FILTER | Sheet from/to · Apply/Today · live GET · chip · **không** search/route · **cấm** toast giả |
| AC-VIEW | Seg chat ↔ card · dual parity · **≠** list↔map |
| AC-GROUP | Checkbox group person → client sort · không enqueue |
| AC-SUM | Summary 3 cols · tap → `group=` toggle · refresh |
| AC-ROW | Rows = Items Live · fields §B · dual Thread/Card |
| AC-CAP | total > loaded → cap hint · **cấm** fake fill |
| AC-SIGN | Review → sheet · note+pad required save · POST receiver-sign · fail → toast · **cấm** fake signed |
| AC-SIGN-CLR | Clear pad local · Clear API ADMIN only · SA GAP handoff |
| AC-NAV-DTL | Tap row → `/giam-sat/tk-gs-td/:lineId` · **≠** `/giam-sat/:id` |
| AC-EMPTY | 0 items → EmptyState · list mở · **cấm** fake |
| AC-ERR | GET fail → error + Retry · **cấm** fake rows |
| AC-OFFLINE | Offline = same AC-ERR |
| AC-DUAL | iOS/Android chrome khớp SuperviseRoadJournalPage (TopBar road · Filter · chat/card · Summary · rows · sign) |
| AC-PEER | **không** map · **không** POST check-in mới · **không** export · **không** overwrite peers · **không** journal-lines primary |
| AC-LEAVE | dirty N/A RO list · sign sheet dismiss = cancel local · **cấm** leave alert list |

## 8. PO decisions (open Q từ analy · autoApprove)

| GAP / Q | Decision |
|---------|----------|
| **GAP-MOB-GSTJ-NAV-01** | Dual route `/giam-sat/tk-gs-td` · STD VN · confirmed |
| **GAP-MOB-GSTJ-SCR-01** | Dual Design pack + reviewUrl next · confirmed |
| **GAP-MOB-GSTJ-API-01** | BFF multi-page `GET patrol/check-ins` + type road · pageSize 500 · ≠ attendance · ≠ journal-lines · ≠ pageSize 20 |
| **GAP-MOB-GSTJ-FLT-01** | Filter from/to live · scope `supervise-road` · ICT · **cấm** toast · **không** search/route trên journal |
| **GAP-MOB-GSTJ-VIEW-01** | chat ↔ card · group person · **≠** list↔map · confirmed |
| **GAP-MOB-GSTJ-SUM-01** | Summary + group drill in-slug · confirmed |
| **GAP-MOB-GSTJ-SIGN-01** | Sheet receiver-sign theo web path · **handoff SA** verify/add BE (`PatrolCheckInsController` GET-only) · **không** invent path · **không** block PO DoR list GET |
| **GAP-MOB-GSTJ-DTL-01** | Row → `giam-sat-tk-gs-td-detail` **pending_confirm** · **cấm** auto start · **≠** `giam-sat-detail` |
| **GAP-MOB-GSTJ-PEER-01** | Reuse API type road · **không** overwrite peer packs |
| UNCLEAR | **none** for PO list DoR — hash skip · không AskQuestion · không re-scan · SIGN → SA |

## 9. Handoff → Design

| Field | Value |
|-------|-------|
| DoD | SUP-JRN-01…09 dual chrome · title road · Live journal bulk · chat/card · group · filter `supervise-road` · sign sheet · guest/empty/error/cap |
| controlHint | SUP-JRN-* từ `_data-analy/giam-sat-tk-gs-td-control-hint.md` |
| Prototype | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · zone ids only |
| Filter | sheet from/to · scope `supervise-road` · export **none** · map **none** |
| Sign | SUP-JRN-09 · note+pad · cite GAP-MOB-GSTJ-SIGN-01 cho SA |
| OUT | invent API · omit patrolType · POST check-in · ERP · mfeStdUrl · map seg · fake rows · pageSize 20 · overwrite peers |
| Next | `/agent-design-mobile` · **cấm** start Dev/QA trong task PO |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T08:43:17.000Z |
| versionGate | ok |
| contentHash | sha256:giam-sat-tk-gs-td-po-requirement-20261120 |
| taskId | `task_c032ebd8` |
| status | confirmed |
| priorAnalyHash | sha256:giam-sat-tk-gs-td-control-hint-20261120 · sha256:giam-sat-tk-gs-td-real-data-20261120 |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
