# TL — Tasks — cuc-tuan (Cục tuần · hub static)

| Field | Value |
|-------|-------|
| feature | `cuc-tuan` |
| title | [Mobile] [Cục tuần] -> Hoạt động Tuần đường và Tuần kiểm đường bộ (hub) |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | **confirmed** |
| changeScope | `new_page` · packKind=`hub` · static · **cấm** typed CRUD |
| packKind | **`hub`** (PO + Design + SA confirm · twin pending_confirm) |
| stack | `native_dual` |
| thisAction | **1** — owner hub `#sc-cuc-tuan` · DES-MOB-CUC-TUAN · LAY-PAT · PH-HUB · TILE-ROAD · TILE-INSPECT only · **cấm** invent tile 3+ · **cấm** gộp list/detail |
| route_confirm | **route_a** (autoApprove=ON) · entry từ cuc-dbvn / twin → push hub · back parent · tile → sibling list · **không** URL HTTP / `mfeStdUrl` mới |
| ios_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · **reuse** · **không** scaffold |
| android_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · **reuse** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · **none** trên hub · **cấm** invent `api/v1/cuc/tuan/*` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · URL-MAP `/cuc/tuan` **api: —** · Step 4b **N/A** · **cấm ERP.*** |
| twin | `hoat-dong-tuan` = **pending_confirm** · **cấm** auto start / fork |
| sibling | `cuc-tuan-tuan-duong`=done · `cuc-tuan-tuan-kiem`=done · tile nav-only |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `task_40ffc571` · solution_confirm=approve |
| prior · design | **confirmed** · `ui/design.md` · dual proto · `handoff/design-compact.md` · `task_9b671d64` · design_confirm=approve |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_087b1ef3` · AC-HUB-01..07 |
| prior · data_analy | **confirmed** · `_data-analy/cuc-tuan-*.md` · `handoff/data_analy-compact.md` · `task_0e59f289` · hash `sha256:9bf5f868…da414fa` |
| autoApprove | **ON** |
| e2eQa | ON queued QA · **cấm** e2e / `yarn start:std` / `mfeStdUrl` / yarn build ở role TL |
| taskId | `task_da92a5dd` |
| updatedAt | `2026-11-19T10:25:00.000Z` |

**Cấm:** invent hub API · invent tile 3+ · FAB · filter · export · typed CRUD · ERP.* · mfeStdUrl · gộp list/detail · mock content ngoài LOOKUP · fork twin · gộp iOS+Android 1 task id · Step 4b / migration / e2e / implement native ở role TL.

---

## AskQuestion gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · reuse |
| `android_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · reuse |
| `route_confirm` | **route_a** — native push hub `#sc-cuc-tuan` · back parent · tiles → sibling list · **không** URL HTTP mới · tabs: none |
| `kit_skip` | **yes** — BackButton / NavTitle / HubTile / Text **đã map** · **cấm** `T-KIT-*` |
| `T-BE-*` | **n/a** — api: — · Step 4b **N/A** · **cấm** TL chạy |
| `T-BFF-*` | **n/a** — BFF none trên hub |

AskQuestion: `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `kit_skip=yes` · `T-BE=n/a` · `2026-11-19T10:25:00.000Z`.

---

## Tasks (1 action = 1 feature · pack hub)

| id | platform | deps | skills / `devSlash` | summary |
|----|----------|------|---------------------|---------|
| `T-IOS-CTHUB` | iOS | SA `task_40ffc571` · Design dual · route_a | `/agent-dev-ios` · `/dev-ios-swiftui` | Hub static LAY-PAT · PH-HUB · LOOKUP title/subs · đúng 2 live tiles · nav sibling · offline OK sau auth |
| `T-AND-CTHUB` | Android | SA · Design · serial after iOS preferred | `/agent-dev-android` · `/dev-android-compose` | parity dual hub · same zones · same nav |
| `T-BE-*` / `T-BFF-*` / `T-KIT-*` | — | — | — | **N/A** · Step 4b **N/A** |
| `T-QA-CTHUB` | QA | T-IOS · T-AND PASS | `/agent-qa-mobile` | AC-HUB-01..07 · Maestro slug · dual · **chỉ** `/agent-qa*` · **cấm** e2e ở TL |
| `T-QA-TAB-01` | QA cite | — | `/agent-qa-mobile` | tabs: none · shell giữ · **cấm** invent tab |

**Serial Dev:** `/agent-dev-ios` (`T-IOS-CTHUB`) → `/agent-dev-android` (`T-AND-CTHUB`) · **cấm** gộp dual 1 task · **cấm** TL build/e2e/Step 4b.

---

## route_confirm

**route_a** — native push, không deep link / URL HTTP mới.

| From | To | How |
|------|----|-----|
| cuc-dbvn / twin entry | `#sc-cuc-tuan` | iOS/Android navigation push hub owner |
| Back | cuc-dbvn / twin parent | BackButton / onBack · useActivityBase |
| tileRoad **Tuần đường** | `cuc-tuan-tuan-duong` | HubTile push list sibling (done) |
| tileInspect **Tuần kiểm** | `cuc-tuan-tuan-kiem` | HubTile push list sibling (done) |
| twin `hoat-dong-tuan` | pending_confirm | **cấm** auto start / fork |

**Cấm** `mfeStdUrl` · **cấm** invent web route owner trên native · **cấm** invent tile 3+.

---

## Zones / kit (cite Design · html-to-native-map)

| Zone / id | controlHint | notes |
|-----------|-------------|-------|
| pageTitle | Text / NavTitle | LOOKUP `patrolTitle` ≥16 · «Hoạt động Tuần đường và Tuần kiểm đường bộ» |
| navBack | BackButton | → cuc-dbvn / twin · PH-HUB |
| tileRoad | HubTile | label «Tuần đường» · pic a · → `cuc-tuan-tuan-duong` |
| tileRoadSub | Text | LOOKUP `patrolRoadSub` |
| tileInspect | HubTile | label «Tuần kiểm» · pic b · → `cuc-tuan-tuan-kiem` |
| tileInspectSub | Text | LOOKUP `patrolInspectSub` |

Screen id: `DES-MOB-CUC-TUAN` · `DES-MOB-CUC-TUAN-HUB` · `LAY-PAT` · `PH-HUB` · `data-testid=cuc-tuan` · `#sc-cuc-tuan` · TILE-ROAD · TILE-INSPECT.

reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/ui/prototype/ios/index.html#sc-cuc-tuan`  
reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/ui/prototype/android/index.html#sc-cuc-tuan`  
peerStdUrl=— · tabs: none.

---

## API contract (SA · cite only · unchanged)

| Action | App path | Notes |
|--------|----------|-------|
| Hub | — | static · LOOKUP bind only · **không** GET/POST hub |
| OUT | invent `api/v1/cuc/tuan/*` · CRUD · BFF feature path | **cấm** |

**Cấm** invent hub API · **cấm** ERP.*.

---

## Source map

### T-IOS-CTHUB

| Area | Path / note |
|------|-------------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| Screen | new hub feature under Presentation (owner slug) · View + ViewModel |
| Nav | wire entry → hub · back parent · tileRoad/tileInspect → sibling lists |
| Twin | `hoat-dong-tuan` pending_confirm · **cấm** fork / auto start |
| Data | LOOKUP `patrolTitle` · `patrolRoadSub` · `patrolInspectSub` · **cấm** mock ngoài LOOKUP |
| States | auth gate · offline OK sau auth · GPS/camera/push n/a |
| ssot.zones | DES-MOB-CUC-TUAN · LAY-PAT · PH-HUB · TILE-ROAD · TILE-INSPECT · `#sc-cuc-tuan` |
| Build (Dev) | `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** · **cấm** TL chạy |

### T-AND-CTHUB

| Area | Path / note |
|------|-------------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| Screen | Compose hub parity · same zones · same LOOKUP · same nav |
| Nav | same route_a matrix |
| Data | same LOOKUP keys · **cấm** invent API |
| ssot.zones | same as iOS |
| Build (Dev) | emulator · **cấm** TL chạy |

### T-BE / T-BFF / T-KIT

**N/A** — api: — · BFF none · kit_skip=yes · Step 4b **N/A**.

---

## Acceptance (cite PO AC-HUB-01..07)

1. Auth required · hub mở sau login.
2. Title LOOKUP `patrolTitle` đúng copy web ≥16.
3. Đúng **2** live tiles · **cấm** tile 3+.
4. tileRoad → `cuc-tuan-tuan-duong` · tileInspect → `cuc-tuan-tuan-kiem`.
5. Subtitle LOOKUP `patrolRoadSub` / `patrolInspectSub`.
6. Back → parent (cuc-dbvn / twin) · tabs: none.
7. Offline: hub vẫn mở sau auth · **không** queue write.

---

## DoR checklist (TL)

- [x] prior data_analy / po / design / sa = confirmed · compact read
- [x] task MD T-IOS / T-AND / T-BE(n/a) assigned
- [x] route_confirm=route_a · ios/android repo reuse · kit_skip=yes
- [x] team_lead-compact.md ≤5KB
- [x] STATUS patch · phase team_lead → confirmed · Dev pending
- [x] **cấm** implement / e2e / Step 4b / yarn build ở TL

## Handoff → Dev

1. `/agent-dev-ios` · `T-IOS-CTHUB` · write `implement/ios.md`
2. `/agent-dev-android` · `T-AND-CTHUB` · write `implement/android.md`
3. Must: dual hub · LOOKUP · 2 tiles · nav sibling · offline OK
4. Must not: invent API · ERP · mfeStdUrl · tile 3+ · CRUD · twin auto start · Step 4b · e2e ở TL
