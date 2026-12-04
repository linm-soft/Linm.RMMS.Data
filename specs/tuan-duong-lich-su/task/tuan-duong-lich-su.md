# Team lead — Task — tuan-duong-lich-su (mobile list · HistoryPage nhật ký)

| Field | Value |
|-------|-------|
| feature | `tuan-duong-lich-su` |
| title | [Mobile] Nhật ký tuần đường — HistoryPage list |
| this role | `team_lead` · `/agent-tl-mobile` |
| requestSource | run packet `task_1c631a26` · `/agent-qldb-workflow-mobile` · roleOnly=`team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`list`** |
| stack | `native_dual` |
| Feature Kind | **list** `#sc-patrol-history` / DES-MOB-TDLS-LIST · HistoryPage SSOT · FormMode=**none** · **cấm** Kind A–G web · **cấm** typed CRUD · **cấm** Excel |
| formPattern | GET `patrol/check-ins` · **`patrolType=Tuần đường` lock** · filterScope `patrol-journal` · search/status/from/to · sort=asc · page/pageSize · journal day→ca→points · print official road **local** · row→`tuan-duong-detail` · **không** POST |
| route_confirm | **route_a** (autoApprove=ON) — BY-URL `/tuan-duong/lich-su` → HistoryPage `#sc-patrol-history` / DES-MOB-TDLS-LIST · entry từ hub `tuan-duong` · filter sheet · ca row → `tuan-duong-detail` · **cấm** `mfeStdUrl` · **cấm** sessions-as-primary · **cấm** invent tab |
| autoApprove | **ON** · `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `2026-11-20T11:00:00.000Z` |
| e2eQa | ON · queued `/agent-qa*` · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/store/tuan-duong-lich-su` · **cấm** `yarn start:std` / `mfeStdUrl` · **cấm** TL/Dev e2e |
| prior · data_analy | **confirmed** · `handoff/data_analy-compact.md` · `task_48f831aa` · analyHash `sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_998be2c5` |
| prior · design | **confirmed** · `ui/design.md` · dual prototype · `handoff/design-compact.md` · design_confirm=approve · real_view_parity=v1 · hashSkip · `task_7df12a9f` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · solution_confirm=approve · Step 4b **N/A** · contentHash `sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06` · `task_fd2574b6` |
| taskId | `task_1c631a26` |
| updatedAt | `2026-11-20T11:00:00.000Z` |
| thisAction | List journal only · GET check-ins + **patrolType=Tuần đường** · filterScope patrol-journal · print official road local · row→detail · cite peer `patrol-history` · **cấm** overwrite peer · **không** POST · **cấm** ERP.* |

**Cấm:** invent `TuanDuongLichSuController` · sessions-as-primary · Excel export · ERP.* · `mfeStdUrl` · fake/demo rows · raw `UIAlert`/`AlertDialog` · start sibling `tuan-duong-detail` (pending_confirm) · Step 4b / migration / e2e ở TL · implement code (trừ task MD) · gộp peer `patrol-history` overwrite.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · proxy catch-all |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN **Patrol** · `be_repo_confirm` · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix · App→Bff only |
| kit | reuse list kit dual — `LinmLargeTitle` · `LinmSearchField` · IconButton Print/Filter · Chip · Section+Row+Rail journal · Badge · Sheet filter · Empty/Toast · cite `ui/html-to-native-map.md` · `kit_missing_confirm` **N/A** · **không** `T-KIT-*` |
| scaffold | repos **đã có** — **không** `scaffold_new` · **không** `/mobile-app-architecture` |
| Step 4b | **N/A / SKIP** — reuse Live `GET patrol/check-ins` · T-BE **n/a** · **không** `/new-endpoint` / `/database-migration` / `/create-bff-api-feature` |
| peer | cite `patrol-history` · **cấm** overwrite peer analy/task · peerStdUrl=— |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/ui/prototype/ios/index.html#sc-patrol-history` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/ui/prototype/android/index.html#sc-patrol-history` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Deep link `/tuan-duong/lich-su` → HistoryPage `#sc-patrol-history` / DES-MOB-TDLS-LIST. Entry từ hub `tuan-duong` (Lịch sử). Appear → GET `patrol/check-ins?patrolType=Tuần đường` (+ search/status/from/to · sort=asc · page/pageSize) · groupJournal day→ca→points. NavFilter → sheet `sheet-history-filter` (status enum · from/to ≤62d · Today/Apply · scope `patrol-journal`). Search debounce 300 · max 80. NavPrint → official print road **local** · disable khi empty. Ca row (`row-history-*` / caHead) → push `tuan-duong-detail` (pending_confirm stub OK). Empty `history-list-empty` / filter-empty · Toast live · **cấm** fake · **cấm** sessions primary · **cấm** Excel · **cấm** `mfeStdUrl`. |
| route_b / route_c | không dùng |

IA: `(auth) → Tab Field · tuan-duong hub → /tuan-duong/lich-su = this pack · ca row → tuan-duong-detail sibling`.

AskQuestion (autoApprove=ON): `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `2026-11-20T11:00:00.000Z`.

---

## Live gap → TL assign

| Surface | Gap | TL task |
|---------|-----|---------|
| iOS `#sc-patrol-history` / DES-MOB-TDLS-LIST | new_page list journal · zones · live bind | **T-TDLS-IOS-01..04** pending |
| Android same | dual parity | **T-TDLS-AND-01..04** pending |
| GET check-ins + patrolType=Tuần đường | BFF+BE live · reuse | **T-BE** **n/a** |
| New BE / migration | **không** | Step 4b **SKIP** |
| Sibling `tuan-duong-detail` | `pending_confirm` | **cấm** auto start · stub OK |
| Peer `patrol-history` | cite only | **cấm** overwrite |

Gaps (carry Design/SA): **GAP-MOB-TDLS-*** → Dev · **GAP-MOB-TDLS-MAP-01** docs later (không block).

---

## Tasks

| id | layer | deps | status | skills / `devSlash` | DoD |
|----|-------|------|--------|---------------------|-----|
| T-KIT-TDLS | kit | design | **n/a** | — | list kit mapped · `kit_missing_confirm` **N/A** |
| **T-TDLS-IOS-01** | ios | SA · route_a | pending | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` | Shell `#sc-patrol-history` · LargeTitle «Nhật ký tuần đường» · search · nav Print/Filter · zones scaffold · route_a wire |
| **T-TDLS-IOS-02** | ios | T-TDLS-IOS-01 | pending | `/agent-dev-ios` | GET `patrol/check-ins` + **patrolType=Tuần đường** · bind journal day→ca→points · empty/toast live · **cấm** fake · **cấm** sessions primary · loading/error |
| **T-TDLS-IOS-03** | ios | T-TDLS-IOS-02 | pending | `/agent-dev-ios` | Search debounce 300 · max 80 · filter sheet patrol-journal (status · ≤62d · Today/Apply) · chip when filterOn · print official road local · disable empty · last-good cache + Toast offline · **cấm** invent queue / Excel |
| **T-TDLS-IOS-04** | ios | T-TDLS-IOS-03 | pending | `/agent-dev-ios` | Ca row → `tuan-duong-detail` stub · dual toast · XCO forward-only · TZ display-local · `implement/ios.md` · xcodegen + xcodebuild dest **iPhone 17 Pro Max** PASS |
| **T-TDLS-AND-01** | android | SA · route_a | pending | `/agent-dev-android` · `/android-new-screen` · `/dev-android-compose` | Same shell · MainTab/field route · dual kit |
| **T-TDLS-AND-02** | android | T-TDLS-AND-01 | pending | `/agent-dev-android` | Same GET + journal bind · UiState · **cấm** fake |
| **T-TDLS-AND-03** | android | T-TDLS-AND-02 | pending | `/agent-dev-android` | Same search/filter/print/offline |
| **T-TDLS-AND-04** | android | T-TDLS-AND-03 | pending | `/agent-dev-android` | Same nav · `implement/android.md` · `./gradlew :app:assembleDebug` PASS |
| **T-BE-API** | be | — | **n/a** | — | Step 4b **SKIP** · reuse Live GET check-ins |
| **T-BE-MIG** | be | — | **n/a** | — | **không** migration |
| **T-TDLS-QA-01** | qa | T-TDLS-IOS-04 · T-TDLS-AND-04 | pending | `/agent-qa-mobile` | Maestro · store PNG · scenarios · `yarn e2e-qa-mobile` **ok:true** · **chỉ** QA role |

**1 action = 1 feature.** Gaps → Dev: **GAP-MOB-TDLS-***. MAP-01 docs later.

---

## T-TDLS-IOS-* — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `#sc-patrol-history` · `DES-MOB-TDLS-LIST` · `history-search` · `history-filter-chip` · `row-history-*` · `sheet-history-filter` · `history-list-empty` · `history-filter-empty` |
| Pattern | List journal · FormMode=none · filter sheet ≠ dirty form |
| Inventory | pageTitle · navPrint · navFilter · search · filter* · filterChip · journal · caHead · empty/error · **OUT** Excel |
| API | API-01 GET `patrol/check-ins` (`patrolType=Tuần đường` · search/status/from/to · sort=asc · page/pageSize) · App→Bff · Bearer · `X-Company-Id` · `X-Timezone` |
| Envelope | `ApiResponse<>` · DTO PatrolCheckInSearchResult/Item · **cấm** invent fields · groupJournal client |
| OUT | **không** sessions primary · **không** Excel · **cấm** invent controller · print = official local only |

### Client contract

| Step | Spec |
|------|------|
| Appear | GET check-ins + patrolType lock · show loading |
| Journal | group day→ca→points · Section+Row+Rail |
| Search | debounce 300 · max 80 · server q |
| Filter | sheet status · from/to ≤62d · Today/Apply · chip when on |
| Print | official road local · disable empty · ≠ Excel |
| Empty/fail | Empty zones · Toast · **cấm** demo rows |
| Offline | last-good cache + Toast · **cấm** invent queue API |
| Row | caHead → `tuan-duong-detail` stub OK |
| Headers | Bearer · XCO forward-only · TZ display-local / write-UTC-ISO |

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max' build
```

Fail → `build_fail_confirm` · **cấm** mark Dev done.

---

## T-TDLS-AND-* — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | cùng DES / `#sc-patrol-history` |
| Pattern | List journal · **không** `AlertDialog` system |
| Likely | `presentation/feature/patrol/history` · route `/tuan-duong/lich-su` |

Cùng T-TDLS-IOS-01..04 DoD · dual parity · Toast dual.

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android && ./gradlew :app:assembleDebug
```

---

## T-BE-* (Step 4b — SKIP)

| | |
|--|--|
| Scope | Reuse Live GET `api/v1/patrol/check-ins` via BFF catch-all · **cấm** invent controller · **cấm** sessions-as-primary |
| Skill | **không** `/new-endpoint` · **không** `/database-migration` · **không** `/create-bff-api-feature` |
| DoD | **n/a** this pack (no BE delta) |

---

## Navigation / toast matrix (P1)

| Control | Behavior |
|---------|----------|
| Route `/tuan-duong/lich-su` | show `#sc-patrol-history` · boot GET |
| navFilter | open `sheet-history-filter` · Apply → reload |
| navPrint | official print road local · disable empty |
| search | debounce 300 · max 80 · reload |
| filterChip | visible when filterOn · clear → reload |
| caHead / row-history-* | push `tuan-duong-detail` stub |
| empty / filter-empty | live Empty · **cấm** fake |
| error / offline | Toast · last-good · **cấm** invent queue |
| Excel / sessions primary | **OUT** |

---

## Device AC map (PO → Dev)

| AC | Cover |
|----|-------|
| AC-NAV | T-TDLS-*-01 · route_a shell |
| AC-API | T-TDLS-*-02 · GET check-ins + type lock |
| AC-FLT | T-TDLS-*-03 · sheet + search + chip |
| AC-JRN | T-TDLS-*-02 · day→ca→points |
| AC-ROW | T-TDLS-*-04 · → detail stub |
| AC-PRT | T-TDLS-*-03 · print official local |
| AC-ERR | T-TDLS-*-02/03 · empty/toast/offline |
| AC-KIT | kit reuse dual |
| AC-OFF | last-good + toast · **cấm** fake |
| E2E dual | T-TDLS-QA-01 only |

---

## Out of scope

- Sibling `tuan-duong-detail` implement (pending_confirm · **cấm** start)
- Peer `patrol-history` overwrite
- Excel export · sessions-as-primary · invent BE · ERP.* · `mfeStdUrl`
- Step 4b / migration / e2e ở TL · implement code

---

## Handoff next

| Role | Do |
|------|-----|
| Dev | `/agent-dev-ios` + `/agent-dev-android` · T-TDLS-IOS/AND-01..04 · **cấm** e2e |
| QA | After Dev · `/agent-qa-mobile` · `yarn e2e-qa-mobile` |
| Review | After QA |

**GAP-PKT-ROLE-01:** stop sau role này — **cấm** start Dev/QA trong cùng task.
