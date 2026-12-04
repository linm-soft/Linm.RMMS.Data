# TL — Tasks — cuc-tuan-tuan-kiem (Cục tuần · Tuần kiểm · list RO)

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-kiem` |
| title | [Mobile] [Cục tuần] -> Tuần kiểm (list) |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | **confirmed** |
| changeScope | `new_page` · packKind=`list` · RO session picker + search + findings + journal + pager |
| packKind | **`list`** (PO + Design + SA confirm · twin + detail closed) |
| stack | `native_dual` |
| thisAction | **1** — owner list `#sc-cuc-tuan-tuan-kiem` · DES-MOB-CTTK · PH-00..05 only · **cấm** gộp twin/detail/CRUD |
| route_confirm | **route_a** (autoApprove=ON) · entry cuc-tuan tile → push list · back hub · finding row → sibling `cuc-tuan-tuan-kiem-detail` nav-only · **không** URL HTTP / `mfeStdUrl` mới |
| ios_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · **reuse** · **không** scaffold |
| android_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · **reuse** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all · **giữ** `patrol/*` · **cấm** invent `api/v1/cuc-tuan-tuan-kiem` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Patrol · **cấm ERP.*** · Step 4b **N/A** |
| twin | `hoat-dong-tuan-tuan-kiem` = **shared_action reuse** · **cấm** fork / re-enqueue twin |
| detail | finding tap nav-only → `cuc-tuan-tuan-kiem-detail` · journal **static** · **không** embed / start sibling trong pack list |
| session gate | **HARD** — **cấm** findings GET without `sessionId` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `task_d6559b25` · solution_confirm=approve |
| prior · design | **confirmed** · `ui/design.md` · dual proto · `handoff/design-compact.md` · `task_8e3dd5cf` · design_confirm=approve |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_d85dab9f` · AC-CTTK-01..11 |
| prior · data_analy | **confirmed** · `_data-analy/cuc-tuan-tuan-kiem-*.md` · `handoff/data_analy-compact.md` · `task_5c7886be` |
| autoApprove | **ON** |
| e2eQa | ON queued QA · **cấm** e2e / `yarn start:std` / `mfeStdUrl` / yarn build ở role TL |
| taskId | `task_f289f175` |
| updatedAt | `2026-11-19T09:20:00.000Z` |

**Cấm:** invent API path · ERP.* · mfeStdUrl · findings-without-session · embed detail · typed CRUD / export / FAB · mock rows (GAP-MOB-REAL-02) · fork twin · gộp iOS+Android 1 task id · Step 4b / migration / e2e / implement native ở role TL · LinErpListFilterBar.

---

## AskQuestion gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · reuse |
| `android_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · reuse |
| `route_confirm` | **route_a** — native push từ cuc-tuan tile → `#sc-cuc-tuan-tuan-kiem` · back hub · finding → detail sibling · **không** URL HTTP mới · tabs: none |
| `kit_skip` | **yes** — BackButton / NavTitle / Select / SearchField / TextButton / List / Chip / EmptyState / SecondaryButton / IconButton / Text **đã map** · **cấm** `T-KIT-*` |
| `T-BE-*` | **n/a** — GET `patrol/sessions` + `patrol/findings` + `reviewed-journal-lines` live · Step 4b **N/A** · **cấm** TL chạy |
| `T-BFF-*` | **n/a** — Mobile.Bff catch-all proxy đủ |

AskQuestion: `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `kit_skip=yes` · `T-BE=n/a` · `2026-11-19T09:20:00.000Z`.

---

## Tasks (1 action = 1 feature · pack list)

| id | platform | deps | skills / `devSlash` | summary |
|----|----------|------|---------------------|---------|
| `T-IOS-CTTK` | iOS | SA `task_d6559b25` · Design dual · route_a | `/agent-dev-ios` · `/dev-ios-swiftui` | List RO PH-00..05 · session gate · GET sessions+findings+journal · twin reuse · empty/error+retry · pager 20 · nav detail sibling |
| `T-AND-CTTK` | Android | SA · Design · serial after iOS preferred | `/agent-dev-android` · `/dev-android-compose` | parity dual list · same API · same zones · session gate |
| `T-BE-*` / `T-BFF-*` / `T-KIT-*` | — | — | — | **N/A** · Step 4b **N/A** |
| `T-QA-CTTK` | QA | T-IOS · T-AND PASS | `/agent-qa-mobile` | AC-CTTK-01..11 · Maestro slug · dual · **chỉ** `/agent-qa*` · **cấm** e2e ở TL |
| `T-QA-TAB-01` | QA cite | — | `/agent-qa-mobile` | tabs: none · shell giữ · **cấm** invent tab |

**Serial Dev:** `/agent-dev-ios` (`T-IOS-CTTK`) → `/agent-dev-android` (`T-AND-CTTK`) · **cấm** gộp dual 1 task · **cấm** TL build/e2e/Step 4b.

---

## route_confirm

**route_a** — native push, không deep link / URL HTTP mới.

| From | To | How |
|------|----|-----|
| cuc-tuan hub tile **Tuần kiểm** | `#sc-cuc-tuan-tuan-kiem` | iOS/Android navigation push list owner |
| Back | cuc-tuan hub | BackButton / onBack |
| finding row tap | `cuc-tuan-tuan-kiem-detail` + finding/session id | nav-only · **cấm** embed · **cấm** implement detail trong pack |
| twin `hoat-dong-tuan-tuan-kiem` | same list surface | **shared_action reuse** · **cấm** fork |

**Cấm** `mfeStdUrl` · **cấm** invent web route owner trên native · **cấm** findings GET without sessionId.

---

## Zones / kit (cite Design · html-to-native-map)

| Zone | controlHint | notes |
|------|-------------|-------|
| PH-00 navBack/title | BackButton / NavTitle | hub / **Tuần kiểm** |
| PH-01 sessionPicker | Select | GET sessions `patrolType=Tuần kiểm` · **session gate** |
| PH-02 searchInput/Btn + listHost | SearchField / TextButton / List / Text / Chip | client haystack · page=1 · code·hangMuc·kind·status·km·due · §B |
| PH-03 journalHost + rows | List / Text / Chip | kind·narrative·review·at·km · **static** RO |
| PH-04 need/empty/error/retry | EmptyState / SecondaryButton | needSession · empty · fail→retry · **cấm** mock |
| PH-05 pager* | IconButton / Text | Trang {page}/{total} · pageSize **20** |

Screen id: `DES-MOB-CTTK` · `data-testid=cuc-tuan-tuan-kiem` · `#sc-cuc-tuan-tuan-kiem`.

reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/ui/prototype/ios/index.html#sc-cuc-tuan-tuan-kiem`  
reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/ui/prototype/android/index.html#sc-cuc-tuan-tuan-kiem`  
States: `?needSession=1` · `?empty=1` · `?fail=1` · `?loading=1` · peerStdUrl=—

---

## API contract (SA · cite only · unchanged)

| Action | App path | Notes |
|--------|----------|-------|
| Sessions | `GET patrol/sessions?patrolType=Tuần kiểm&page=&pageSize=50` | BFF `mobile-bff/api/v1` proxy · RO · picker |
| Findings | `GET patrol/findings?sessionId=&page=&pageSize=20` | **sessionId required** · **cấm** without session |
| Journal | `GET patrol/sessions/{sessionId}/reviewed-journal-lines` | static list · RO |
| Search | client haystack | submit → page=1 · không invent search API |
| Refresh | same GETs | §E · no write queue |
| OUT | POST/PUT/DELETE · invent feature path · export · findings-without-session · GET `{id}` embed | **cấm** |

**Cấm** invent `api/v1/cuc-tuan-tuan-kiem` · **cấm** ERP.*.

---

## Source map

### T-IOS-CTTK

| Area | Path / note |
|------|-------------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| Screen | new list feature under Presentation (owner slug) · View + ViewModel |
| Nav | wire cuc-tuan tile → list · back · finding → detail sibling (nav stub OK nếu detail chưa ship) |
| Twin | reuse same list action/surface với `hoat-dong-tuan-tuan-kiem` · **cấm** duplicate fork |
| API | GET sessions (`Tuần kiểm`) → gate → findings(`sessionId`) + reviewed-journal-lines · pageSize findings **20** |
| States | needSession · loading · empty · error+retry · **cấm** mock rows |
| ssot.zones | DES-MOB-CTTK · PH-00..05 · `#sc-cuc-tuan-tuan-kiem` |
| Build (Dev) | `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** · **cấm** TL chạy |

### T-AND-CTTK

| Area | Path / note |
|------|-------------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| Screen | Compose list owner · ViewModel parity iOS |
| Nav / Twin / API / States | same as T-IOS-CTTK · dual chrome |
| ssot.zones | same DES-MOB-CTTK · PH-00..05 |
| Build (Dev) | Gradle assembleDebug emulator · **cấm** TL chạy |

### T-BE / T-BFF / T-KIT

**N/A** — SA Step 4b N/A · BFF catch-all · kit_skip=yes · **cấm** TL chạy migration / new-endpoint / e2e.

---

## Acceptance (cite PO AC-CTTK-01..11)

| AC | Check |
|----|-------|
| AC-CTTK-01 | dual iOS+Android list lands `#sc-cuc-tuan-tuan-kiem` |
| AC-CTTK-02 | session picker loads `patrolType=Tuần kiểm` |
| AC-CTTK-03 | **session gate** — no findings GET without sessionId · needSession empty |
| AC-CTTK-04 | findings bind §B · pageSize 20 |
| AC-CTTK-05 | client haystack search → page=1 |
| AC-CTTK-06 | journal reviewed-journal-lines static RO |
| AC-CTTK-07 | pager Trang {page}/{total} |
| AC-CTTK-08 | empty + error+retry · **cấm** mock |
| AC-CTTK-09 | twin `hoat-dong-tuan-tuan-kiem` shared_action · no fork |
| AC-CTTK-10 | finding tap → detail sibling nav-only · no embed |
| AC-CTTK-11 | **cấm** export / CRUD / ERP / invent path / mfeStdUrl |

---

## Handoff

| Next | Slash | Artifact |
|------|-------|----------|
| Dev iOS | `/agent-dev-ios` | `implement/ios.md` · `T-IOS-CTTK` |
| Dev Android | `/agent-dev-android` | `implement/android.md` · `T-AND-CTTK` |
| QA (queued) | `/agent-qa-mobile` | `qa/scenarios.md` · CAPTURE · **chỉ** QA chạy e2e |

**Must:** dual · session gate · GET §B · twin reuse · pager 20 · empty+retry · journal static · nav detail sibling only.  
**Must not:** invent API · ERP · mfeStdUrl · findings-without-session · embed detail · CRUD/export · mock · Step 4b · e2e/build ở TL.
