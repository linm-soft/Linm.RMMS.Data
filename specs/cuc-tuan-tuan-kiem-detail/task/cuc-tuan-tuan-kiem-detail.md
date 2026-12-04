# TL — Tasks — cuc-tuan-tuan-kiem-detail (Cục tuần · Tuần kiểm · detail RO)

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-kiem-detail` |
| title | [Mobile] [Cục tuần] -> Tuần kiểm (detail RO) |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | **confirmed** |
| changeScope | `new_page` · packKind=`sheet` · RO detail hide-null · **cấm** typed CRUD |
| packKind | **`sheet`** (PO + Design + SA confirm · twin share pending_confirm) |
| stack | `native_dual` |
| thisAction | **1** — owner sheet `#sc-cuc-tuan-tuan-kiem-detail` · DES-MOB-PATROL-INSPECT-DETAIL · PH-10 · **cấm** gộp list/CRUD/recheck |
| route_confirm | **route_a** (autoApprove=ON) · list `cuc-tuan-tuan-kiem` finding row → push detail + `findingId` · back pop list · **không** URL HTTP / `mfeStdUrl` mới |
| ios_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · **reuse** · **không** scaffold |
| android_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · **reuse** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all · **giữ** `patrol/findings/{id}` · **cấm** invent `api/v1/cuc-tuan-tuan-kiem-detail` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Patrol · **cấm ERP.*** · Step 4b **N/A** |
| twin | `hoat-dong-tuan-tuan-kiem-detail` = **shared_action reuse** · pending_confirm · **cấm** fork / auto-start twin |
| parent | `cuc-tuan-tuan-kiem` list row → detail · back pop list |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `task_b0d2b6f3` · solution_confirm=approve |
| prior · design | **confirmed** · `ui/design.md` · dual proto · `handoff/design-compact.md` · `task_8b7188a3` · design_confirm=approve |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_1de4bf04` · AC-CTTKD-01..10 |
| prior · data_analy | **confirmed** · `_data-analy/cuc-tuan-tuan-kiem-detail-*.md` · `handoff/data_analy-compact.md` · `task_654f9f30` |
| autoApprove | **ON** |
| e2eQa | ON queued QA · **cấm** e2e / `yarn start:std` / `mfeStdUrl` / yarn build ở role TL |
| taskId | `task_2746c64c` |
| updatedAt | `2026-11-19T02:53:30.000Z` |

**Cấm:** invent API path · ERP.* · mfeStdUrl · typed CRUD / recheck / export / pinMap · mock detail (GAP-MOB-REAL-02) · fork twin · gộp iOS+Android 1 task id · Step 4b / migration / e2e / implement native ở role TL · embed list.

---

## AskQuestion gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · reuse |
| `android_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · reuse |
| `route_confirm` | **route_a** — native push từ list finding row → `#sc-cuc-tuan-tuan-kiem-detail` + Guid id · back list · twin share surface · **không** URL HTTP mới · tabs: none |
| `kit_skip` | **yes** — BackButton / NavTitle / DetailField / DateText / EmptyState / SecondaryButton / Progress **đã map** · **cấm** `T-KIT-*` |
| `T-BE-*` | **n/a** — GET `patrol/findings/{id}` live · Step 4b **N/A** · **cấm** TL chạy |
| `T-BFF-*` | **n/a** — Mobile.Bff catch-all proxy đủ |

AskQuestion: `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `kit_skip=yes` · `T-BE=n/a` · `2026-11-19T02:53:30.000Z`.

---

## Tasks (1 action = 1 feature · pack sheet)

| id | platform | deps | skills / `devSlash` | summary |
|----|----------|------|---------------------|---------|
| `T-IOS-CTTKD-01` | iOS | SA `task_b0d2b6f3` · Design dual · route_a | `/agent-dev-ios` · `/dev-ios-swiftui` | Sheet RO PH-10 · GET finding by id · hide-null 11 fields · empty/error+retry · auth · back list · twin reuse |
| `T-AND-CTTKD-01` | Android | SA · Design · serial after iOS preferred | `/agent-dev-android` · `/dev-android-compose` | parity dual sheet · same API · same zones · hide-null |
| `T-SHARED-CTTKD-01` | shared cite | T-IOS · T-AND | Dev dual | DTO/bind map GET `patrol/findings/{id}` · km derived · dueAt ICT · **cấm** invent fields |
| `T-BE-*` / `T-BFF-*` / `T-KIT-*` | — | — | — | **N/A** · Step 4b **N/A** |
| `T-QA-CTTKD` | QA | T-IOS · T-AND PASS | `/agent-qa-mobile` | AC-CTTKD-01..10 · Maestro slug · dual · **chỉ** `/agent-qa*` · **cấm** e2e ở TL |
| `T-QA-TAB-01` | QA cite | — | `/agent-qa-mobile` | tabs: none · shell giữ · **cấm** invent tab |

**Serial Dev:** `/agent-dev-ios` (`T-IOS-CTTKD-01`) → `/agent-dev-android` (`T-AND-CTTKD-01`) · **cấm** gộp dual 1 task · **cấm** TL build/e2e/Step 4b.

---

## route_confirm

**route_a** — native push, không deep link / URL HTTP mới.

| From | To | How |
|------|----|-----|
| `cuc-tuan-tuan-kiem` finding row | `#sc-cuc-tuan-tuan-kiem-detail` + `findingId` (Guid) | iOS/Android navigation push detail owner |
| Back | `cuc-tuan-tuan-kiem` list | BackButton / onBack pop |
| thiếu / invalid id | EmptyChrome miss · **cấm** GET | no invent mock |
| twin `hoat-dong-tuan-tuan-kiem-detail` | same detail surface | **shared_action reuse** · pending_confirm · **cấm** fork / auto-start |

**Cấm** `mfeStdUrl` · **cấm** invent web route owner trên native · **cấm** write/recheck/export/pinMap.

---

## Zones / kit (cite Design · html-to-native-map)

| Zone | controlHint | notes |
|------|-------------|-------|
| NAV pageTitle/navBack | NavTitle / BackButton | Chi tiết phát hiện · list pop · `#i-chevron-left` |
| FIELDS code/findingKind/status/hangMuc | DetailField RO | hide-null |
| FIELDS km/side/scope/source/sessionRoute | DetailField RO | km = kmFrom–kmTo + sessionRoute derived |
| FIELDS dueAt/description | DateText / Text RO | ICT · hide-null |
| EMPTY / LOADING | EmptyState / Progress / SecondaryButton | emptyMiss · errorToast · btnRetry · loading |

Screen id: `DES-MOB-PATROL-INSPECT-DETAIL` · `data-testid=cuc-tuan-tuan-kiem-detail` · `#sc-cuc-tuan-tuan-kiem-detail` · PH-10.

reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/ui/prototype/ios/index.html#sc-cuc-tuan-tuan-kiem-detail`  
reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/ui/prototype/android/index.html#sc-cuc-tuan-tuan-kiem-detail`  
States: loading · emptyMiss · error+retry · hide-null · peerStdUrl=— · tabs: none · map: none

---

## API contract (SA · cite only · unchanged)

| Action | App path | Notes |
|--------|----------|-------|
| GetById | `GET patrol/findings/{id}` | BFF `mobile-bff/api/v1` proxy · PathParam Guid · RO |
| Bind | 11 fields hide-null | code · findingKind · status · hangMuc · km · side · scope · source · sessionRoute · dueAt · description |
| Refresh / Retry | same GET | fail/404/null → EmptyChrome+retry · **cấm** mock |
| OUT | POST/PUT/DELETE · invent feature path · list embed · recheck · export · pinMap · ERP | **cấm** |

**Cấm** invent `api/v1/cuc-tuan-tuan-kiem-detail` · **cấm** ERP.*.

---

## Source map

### T-IOS-CTTKD-01

| Area | Path / note |
|------|-------------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| Screen | new sheet detail under Presentation (owner slug) · View + ViewModel |
| Nav | wire list finding tap → detail + id · back pop list · auth gate reuse |
| Twin | reuse same detail action/surface với `hoat-dong-tuan-tuan-kiem-detail` · **cấm** duplicate fork |
| API | GET `patrol/findings/{id}` · thiếu id → no GET · hide-null · km derived · dueAt ICT |
| States | loading · emptyMiss · error+retry · **cấm** mock |
| ssot.zones | DES-MOB-PATROL-INSPECT-DETAIL · PH-10 · NAV·FIELDS·EMPTY·LOADING · `#sc-cuc-tuan-tuan-kiem-detail` |
| Build (Dev) | `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** · **cấm** TL chạy |

### T-AND-CTTKD-01

| Area | Path / note |
|------|-------------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| Screen | Compose sheet detail owner · ViewModel parity iOS |
| Nav / Twin / API / States | same as T-IOS-CTTKD-01 · dual chrome |
| ssot.zones | same DES-MOB-PATROL-INSPECT-DETAIL · PH-10 |
| Build (Dev) | Gradle assembleDebug emulator · **cấm** TL chạy |

### T-SHARED-CTTKD-01

DTO/bind cite SA+analy · GET GetById fields · hide-null HARD · §E display-only status/dueAt · **cấm** invent.

### T-BE / T-BFF / T-KIT

**N/A** — SA Step 4b N/A · BFF catch-all · kit_skip=yes · **cấm** TL chạy migration / new-endpoint / e2e.

---

## Acceptance (cite PO AC-CTTKD-01..10)

| AC | Check |
|----|-------|
| AC-CTTKD-01 | dual iOS+Android detail lands `#sc-cuc-tuan-tuan-kiem-detail` |
| AC-CTTKD-02 | auth required · unauth → login reuse · **cấm** enqueue auth |
| AC-CTTKD-03 | GET `patrol/findings/{id}` bind 11 fields hide-null |
| AC-CTTKD-04 | km derived (kmFrom–kmTo + sessionRoute) |
| AC-CTTKD-05 | dueAt ICT DateText · status display-only |
| AC-CTTKD-06 | emptyMiss 404/null · error+retry · **cấm** mock |
| AC-CTTKD-07 | back → parent list `cuc-tuan-tuan-kiem` |
| AC-CTTKD-08 | twin `hoat-dong-tuan-tuan-kiem-detail` shared_action · no fork |
| AC-CTTKD-09 | **cấm** write / recheck / export / pinMap / ERP / invent path |
| AC-CTTKD-10 | **cấm** mfeStdUrl · tabs none · map none |

---

## Handoff

| Next | Slash | Artifact |
|------|-------|----------|
| Dev iOS | `/agent-dev-ios` | `implement/ios.md` · `T-IOS-CTTKD-01` |
| Dev Android | `/agent-dev-android` | `implement/android.md` · `T-AND-CTTKD-01` |
| QA (queued) | `/agent-qa-mobile` | `qa/scenarios.md` · CAPTURE · **chỉ** QA chạy e2e |

**Must:** dual · GET GetById · hide-null 11 · twin reuse · empty+retry · back list · auth.  
**Must not:** invent API · ERP · mfeStdUrl · write/recheck/export/pinMap · mock · embed list · Step 4b · e2e/build ở TL.
