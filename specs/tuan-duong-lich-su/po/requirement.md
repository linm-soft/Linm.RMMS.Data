# PO — Requirement — tuan-duong-lich-su

> Status: **confirmed** · task `task_998be2c5` · roleOnly `po` · `/agent-po-mobile`  
> Prior: data_analy `confirmed` · compact `handoff/data_analy-compact.md` · contentHash `sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06` · **hash skip** (cấm re-scan demo)  
> autoApprove=ON · e2eQa=ON (queued `/agent-qa*` only)

| | |
|--|--|
| Feature | `tuan-duong-lich-su` |
| Title | [Mobile] Nhật ký tuần đường |
| Role | `po` · `/agent-po-mobile` |
| packKind | **list** |
| changeScope | `new_page` (native BY-URL · web `HistoryPage` SSOT · **cấm** typed CRUD new_page) |
| lane | mobile (iOS + Android) · **cấm** mfeStdUrl · **cấm** ERP.* |
| BY-URL | `/tuan-duong/lich-su` → `HistoryPage` · zones `sc-patrol-history` / `history-*` |
| Parent | `tuan-duong` · quick.history |
| Peer | `patrol-history` · `patrol-history-detail` — **cite only · cấm overwrite** |
| Demo | **N/A** · zone ids only |
| BE | `Linm.RMMS.WebService` · DOMAIN-MAP Patrol · BFF `GET patrol/check-ins?patrolType=Tuần đường` |
| CTX | `docs/context/features/tuan-duong-lich-su.md` |
| filterScope | `patrol-journal` · search + status + from/to · ≤62d |
| thisAction | **List nhật ký tuần đường** only · journal day→ca→points · print official road · row → `tuan-duong-detail` · **không** POST |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| updatedAt | `2026-11-20T10:40:17.000Z` |
| taskId | `task_998be2c5` |

**Cấm:** invent `api/v1/tuan-duong-lich-su` · ERP.* · Domains/Master · mfeStdUrl · typed CRUD · Excel Kind A–G · bind primary `GET patrol/sessions` trên slug này · ship mock journal · gộp detail/mo-ca/ket-ca · overwrite peer `patrol-history*` · re-scan demo (`GAP-PO-DEMO-RESCAN-01`) · `yarn e2e` / `start:std` ở role PO.

## 1. Goal / DoD

Người tuần đường (field) mở native `/tuan-duong/lich-su` → **nhật ký check-ins** Live từ `GET patrol/check-ins` **với** `patrolType=Tuần đường` (search/status/from/to · sort=asc · page/pageSize), groupJournal **ngày → ca → điểm**, filter sheet scope `patrol-journal` ≤62 ngày, chip khi filterOn, toolbar **In** official print kind `road`, tap hàng ca → `/tuan-duong/:sessionId` (`tuan-duong-detail`). Empty/error/toast đúng AC · **cấm** fake rows.

**DoD P1 (đo được):**

1. Dual native push `#sc-patrol-history`: LargeTitle **Nhật ký tuần đường** (`history.title.road`) · trailing **In** + **Lọc** · SearchField debounce 300ms max 80 · journal sections live.
2. Appear: boot filter scope `patrol-journal` · GET check-ins road · groupJournal · **cấm** omit `patrolType=Tuần đường`.
3. Filter sheet live: status enum + from/to + Today + Apply · range >62d → toast warning · **không** apply/GET.
4. Chip `history-filter-chip` khi filterOn · tap → mở lại sheet.
5. Empty: `history-list-empty` (!filterOn) / `history-filter-empty` (filterOn) · load fail → toast `Không tải được nhật ký.` · list trống · **cấm** alert.
6. Row ca `row-history-{sessionId}` → enqueue/cite `tuan-duong-detail` · **cấm** gộp detail vào slug.
7. Print official road từ items đã load · disabled khi empty/loading · **≠** Excel export.
8. Kit reuse: `LinmTopBar` · `LinmLargeTitle` · `LinmSearchField` · `LinmListRow` · `LinmBadge` · `LinmToast` · sheet filter · **cấm** raw List/Alert.
9. App chỉ `{BffBase}/mobile-bff/api/v1` · token Keychain/Encrypted · **cấm** biết `:5101` · **cấm** ERP.*.
10. BE align: **không** endpoint mới — proxy check-ins. Step 4b N/A. URL-MAP stale sessions = GAP-MOB-TDLS-MAP-01 (docs · không block).
11. QA (role sau): Maestro slug only · e2e-qa-mobile sim 6.9" + emulator · **cấm** mfeStdUrl / yarn e2e web.

## 2. Out of scope (HARD)

| OUT | Lý do |
|-----|-------|
| Invent `api/v1/tuan-duong-lich-su` / controller | BY-URL owner · Patrol check-ins |
| Primary `GET patrol/sessions` trên slug nhật ký | live = check-ins · GAP-MOB-TDLS-MAP-01 |
| Omit / đổi `patrolType=Tuần đường` | lẫn peer / inspect |
| Excel Kind A–G / FilterBar export | print official ≠ Excel · **cấm invent** |
| Typed CRUD / POST check-in trên slug | RO list journal |
| Map embed | map: none |
| Mock / demoItems khi BFF OK | GAP-MOB-REAL-02 |
| Gộp `tuan-duong-detail` / mo-ca / ket-ca / hub | GAP-MOB-ACT-01 |
| Overwrite peer `patrol-history*` | cite only |
| ERP.* / Domains/Master / mfeStdUrl / WebView | native DOMAIN-MAP |
| Re-scan demo / crawl CTX | hash skip · GAP-PO-DEMO-RESCAN-01 |
| Start sibling `tuan-duong-detail` PO | pending_confirm · GAP-MOB-ACT-06 |

## 3. Actors & entry

| Actor | Entry |
|-------|-------|
| Tuần đường (auth field) | Hub `tuan-duong` · quick.history → `/tuan-duong/lich-su` |
| Guest | Empty + CTA Đăng nhập (nếu shell yêu cầu) → `/dang-nhap` |
| Back | pop → `tuan-duong` hub |

## 4. Screens / zones

| Zone id | Label | controlHint | Notes |
|---------|-------|-------------|-------|
| `sc-patrol-history` | Page | LargeTitle «Nhật ký tuần đường» | owner list |
| `history-search` | Tìm… | SearchField | debounce 300 · max 80 · query `search` |
| toolbar print | In | IconButton | officialPrint road · disable empty/loading |
| toolbar filter | Lọc | IconButton | open `sheet-history-filter` |
| `history-filter-chip` | Chip | Chip | khi filterOn · tap → sheet |
| `sheet-history-filter` | Bộ lọc | Sheet | status · from/to · Today · Apply · scope `patrol-journal` |
| journal day | (ngày ICT) | SectionTitle | groupJournal |
| `row-history-{sessionId}` | Ca + badge | ListRow+Badge | person · route · km · → detail |
| point rail | Điểm tuần | Text rail | time · chainage · content · resolved |
| `history-list-empty` | Empty | EmptyState | 0 · !filterOn |
| `history-filter-empty` | Empty filter | EmptyState | 0 · filterOn |
| loading | Đang tải… | Skeleton/Progress | appear / filter / search |
| toast loadFail / rangeMax | Toast | LinmToast | **cấm** alert |

`reviewUrl` = Design next (`ui/prototype/ios|android`).  
Frame proto: iOS 390×844 · Android 412×915 · dual parity trừ chrome HIG/Material.

## 5. Action tree (1 action = 1 feature)

| feature | action | enqueue |
|---------|--------|---------|
| **`tuan-duong-lich-su`** | Nhật ký / lịch sử tuần đường (list check-ins road) | **this** |
| `tuan-duong-detail` | Row ca → `/tuan-duong/:sessionId` | **pending_confirm** · **cấm** auto start |
| `tuan-duong` | Parent hub / back | **cite** |
| `patrol-history` · `patrol-history-detail` | Peer P1 | **cite** · **cấm** overwrite |

Chrome same-slug (search, filter sheet/chip/Today/Apply, print modal, day headers, point rail, loading, empty, toast) = **không** enqueue (GAP-MOB-ACT-07).

## 6. controlHint (PO chốt)

Nguồn DA control-hint · UNCLEAR = **none**.

| Field | VN | controlHint | Required | Kit | Notes |
|-------|----|-------------|----------|-----|-------|
| pageTitle | Nhật ký tuần đường | LargeTitle | * | `LinmLargeTitle` | `history.title.road` |
| navPrint | In | IconButton | * | toolbar | official road · disable empty |
| navFilter | Lọc | IconButton | * | toolbar | sheet |
| search | Tìm mã ca, tuyến, nội dung… | SearchField | | `LinmSearchField` | debounce 300 · max 80 |
| filterStatus | Trạng thái | Select | | sheet | `` / Đang tuần / Hoàn thành / Bỏ sót / Offline queue |
| filterFrom / filterTo | Từ / Đến | DateField | * | sheet | ICT yyyy-MM-dd · default today · ≤62d |
| filterToday | Hôm nay | TextButton | | sheet | from=to=today |
| filterApply | Áp dụng | PrimaryButton | * | sheet | settleListRange |
| ca.code | Ca %s | Text | * | `LinmListRow` title | sessionCode |
| ca.person / route / km | — | Text | * / * / | subtitle | `—` nếu trống |
| ca.status | Badge | Badge | * | `LinmBadge` | Đang tuần=info · Hoàn thành=success · Bỏ sót=danger · Offline queue=warning («Mất sóng») |
| point.* | Thời gian / lý trình / nội dung / xử lý | Text | * | rail | content trống → `—` |
| empty / toast | — | Empty/Toast | * | kit | live |

## 7. Data bind (cite analy §A+§B)

| uiField | Source | Notes |
|---------|--------|-------|
| query.patrolType | lock `Tuần đường` | * · always |
| query.search | SearchField | debounce reload |
| query.status | STATUS_OPTIONS | enum mandatory |
| query.from / to | DateField ICT | default today · ≤62d |
| query.sort | `asc` | list |
| journalDays / cas / points | GET items → groupJournal | derived |
| caHead.* | sessionCode / userDisplayName / sessionRoute* / sessionStatus / km labels | nav detail |
| point.* | checkIn.createdAt / chainageLabel / content / resolvedOnSite / onSiteResult | rail |
| print payload | derived items | local modal · kind `road` |
| empty/error | — | live · **cấm** fake |

§B path khớp `tuan-duong-lich-su-bff-endpoints.md` · **cấm** primary sessions.

## 8. BFF (PO chốt path — **cấm** invent)

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`.

| Action | Method | Path | In slug? |
|--------|--------|------|----------|
| List nhật ký | GET | `patrol/check-ins` | **yes** · `patrolType=Tuần đường` · search/status/from/to · sort=asc · page/pageSize |
| Detail drill | — | nav `tuan-duong-detail` | **sibling** · không implement P1 |
| Print | local | officialPrintFromCheckIns | **yes** · no write API |
| Filter session | local | phoneListFilterSession `patrol-journal` | **yes** |

**Cấm** invent `tuan-duong-lich-su/*` · bind primary `patrol/sessions` · DbContext trên BFF · app `:5101`.

## 9. Device AC (native dual)

| ID | AC | iOS | Android |
|----|----|-----|---------|
| AC-NAV | Appear → title + In + Lọc + search + list/empty | LargeTitle HIG | TopBar Material |
| AC-API | GET check-ins + patrolType road | ApiClient Bearer | same |
| AC-FLT | Sheet apply ≤62d · >62 toast | sheet | sheet/dialog |
| AC-JRN | groupJournal day→ca→points | Section+Row | LazyColumn |
| AC-ROW | Tap ca → detail route | NavigationStack | NavHost |
| AC-PRT | Print disabled empty · modal official | toolbar | toolbar |
| AC-ERR | Load fail toast · no alert | LinmToast | LinmToast |
| AC-KIT | Reuse mapped kit only | Kit iOS | Kit Android |
| AC-OFF | Offline/empty live · **cấm** demo bind | — | — |

## 10. Delta / GAP (Design · SA · Dev)

| ID | Current | New | Owner |
|----|---------|-----|-------|
| GAP-MOB-TDLS-NAV-01 | peer / hub quick | Dual route `/tuan-duong/lich-su` | Design/Dev |
| GAP-MOB-TDLS-SCR-01 | Web HistoryPage | Dual Design pack + reviewUrl | Design |
| GAP-MOB-TDLS-API-01 | Live GET check-ins | Native BFF proxy same · ≠ sessions-as-primary | SA/Dev |
| GAP-MOB-TDLS-FLT-01 | filterScope patrol-journal | Server search/status/from/to · chip · ≤62d | Dev |
| GAP-MOB-TDLS-JRN-01 | groupJournal | Bind check-in rows · badge | Dev |
| GAP-MOB-TDLS-PRT-01 | Official print road | Toolbar In | Design/Dev |
| GAP-MOB-TDLS-DTL-01 | Row → session detail | enqueue `tuan-duong-detail` | TL/queue |
| GAP-MOB-TDLS-MAP-01 | URL-MAP sessions stale | Correct to check-ins | SA/docs |
| GAP-MOB-TDLS-PEER-01 | peer patrol-history* | cite · cấm overwrite | all |

## 11. Open questions — PO chốt

| ID | Question | Decision (PO) |
|----|----------|---------------|
| Q1 | Primary API sessions vs check-ins? | **check-ins** (+ patrolType road) · sessions = stale MAP only |
| Q2 | Excel export? | **none** · print official only |
| Q3 | Filter sheet in-scope? | **yes** same-slug chrome · scope `patrol-journal` |
| Q4 | Detail in this pack? | **no** · sibling `tuan-duong-detail` pending_confirm |
| Q5 | Peer patrol-history merge? | **no** · cite parity only |
| Q6 | Mock journal fallback? | **cấm** khi BFF OK · empty/error live |

## 12. Handoff Design

- Write dual `ui/design.md` · `ui/ux-analy.md` · `prototype/ios|android` zones §4  
- Badge 4 tone · filter sheet · journal hierarchy · print toolbar  
- reviewUrl sau proto · **cấm** invent Excel / map / typed CRUD  
- Cite peer `patrol-history` parity where shared kit — **cấm** overwrite peer pack  
- autoApprove=ON → Design confirm khi tới lượt

## 13. Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T10:40:17.000Z |
| versionGate | ok |
| priorContentHash | sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06 |
| taskId | `task_998be2c5` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
