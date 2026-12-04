# TL — Tasks — hoat-dong-tuan (Hoạt động tuần · hub static)

| Field | Value |
|-------|-------|
| feature | `hoat-dong-tuan` |
| title | [Mobile] [Hoạt động tuần] -> Hoạt động Tuần đường và Tuần kiểm đường bộ (hub) |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | **confirmed** |
| changeScope | `new_page` · packKind=`hub` · static · **cấm** typed CRUD |
| packKind | **`hub`** (PO + Design + SA confirm · twin `cuc-tuan` done share) |
| stack | `native_dual` |
| thisAction | **1** — owner hub `#sc-hoat-dong-tuan` · DES-MOB-HDTU · LAY-PAT · PH-HUB · TILE-ROAD · TILE-INSPECT only · **cấm** invent tile 3+ · **cấm** gộp list/detail |
| route_confirm | **route_a** (autoApprove=ON) · entry từ hoat-dong → push hub · back parent · tile → sibling list · **không** URL HTTP / `mfeStdUrl` mới |
| ios_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · **reuse** · **không** scaffold |
| android_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · **reuse** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · **none** trên hub · **cấm** invent `api/v1/hoat-dong/tuan/*` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · URL-MAP `/hoat-dong/tuan` **api: —** · Step 4b **N/A** · **cấm ERP.*** |
| twinCite | `cuc-tuan` = **done** · **share** `PatrolActivityPage` · **cấm** overwrite twin owner / fork |
| sibling | `hoat-dong-tuan-tuan-duong` · `hoat-dong-tuan-tuan-kiem` = **pending_confirm** · tile nav-only · **cấm** auto start |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `task_803bafd8` · solution_confirm=approve |
| prior · design | **confirmed** · `ui/design.md` · dual proto · `handoff/design-compact.md` · `task_d31c1140` · design_confirm=approve |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_7590680a` · AC-HUB-01..07 |
| prior · data_analy | **confirmed** · `_data-analy/hoat-dong-tuan-*.md` · `handoff/data_analy-compact.md` · `task_83f4328a` · hash `sha256:cb1dd7e0…3873c4` |
| autoApprove | **ON** |
| e2eQa | ON queued QA · **cấm** e2e / `yarn start:std` / `mfeStdUrl` / yarn build ở role TL |
| taskId | `task_b95b6c9b` |
| updatedAt | `2026-11-20T17:15:00.000Z` |

**Cấm:** invent hub API · invent tile 3+ · FAB · filter · export · typed CRUD · ERP.* · mfeStdUrl · gộp list/detail · mock content ngoài LOOKUP · overwrite twin · auto start sibling · gộp iOS+Android 1 task id · Step 4b / migration / e2e / implement native ở role TL.

---

## AskQuestion gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · reuse |
| `android_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · reuse |
| `route_confirm` | **route_a** — native push hub `#sc-hoat-dong-tuan` · back `hoat-dong` · tiles → sibling list · **không** URL HTTP mới · tabs: none |
| `kit_skip` | **yes** — BackButton / NavTitle / HubTile / Text **đã map** · **cấm** `T-KIT-*` |
| `T-BE-*` | **n/a** — api: — · Step 4b **N/A** · **cấm** TL chạy |
| `T-BFF-*` | **n/a** — BFF none trên hub |
| `twin_share` | **reuse** `PatrolActivityPage` · **cấm** overwrite `cuc-tuan` owner |

AskQuestion: `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `kit_skip=yes` · `T-BE=n/a` · `twin_share=reuse` · `2026-11-20T17:15:00.000Z`.

---

## Tasks (1 action = 1 feature · pack hub)

| id | platform | deps | skills / `devSlash` | summary |
|----|----------|------|---------------------|---------|
| `T-IOS-HDTUHUB` | iOS | SA `task_803bafd8` · Design dual · route_a | `/agent-dev-ios` · `/dev-ios-swiftui` | Hub static LAY-PAT · PH-HUB · LOOKUP title/subs · đúng 2 live tiles · nav sibling · share PatrolActivityPage · offline OK sau auth |
| `T-AND-HDTUHUB` | Android | SA · Design · serial after iOS preferred | `/agent-dev-android` · `/dev-android-compose` | parity dual hub · same zones · same nav · share page |
| `T-BE-*` / `T-BFF-*` / `T-KIT-*` | — | — | — | **N/A** · Step 4b **N/A** |
| `T-QA-HDTUHUB` | QA | T-IOS · T-AND PASS | `/agent-qa-mobile` | AC-HUB-01..07 · Maestro slug · dual · **chỉ** `/agent-qa*` · **cấm** e2e ở TL |
| `T-QA-TAB-01` | QA cite | — | `/agent-qa-mobile` | tabs: none · shell giữ · **cấm** invent tab |

**Serial Dev:** `/agent-dev-ios` (`T-IOS-HDTUHUB`) → `/agent-dev-android` (`T-AND-HDTUHUB`) · **cấm** gộp dual 1 task · **cấm** TL build/e2e/Step 4b.

---

## route_confirm

**route_a** — native push, không deep link / URL HTTP mới.

| From | To | How |
|------|----|-----|
| `hoat-dong` | `#sc-hoat-dong-tuan` | iOS/Android navigation push hub owner |
| Back | `hoat-dong` | BackButton / onBack · useActivityBase |
| tileRoad **Tuần đường** | `hoat-dong-tuan-tuan-duong` | HubTile push list sibling (**pending_confirm** · nav stub OK · **cấm** auto start feature) |
| tileInspect **Tuần kiểm** | `hoat-dong-tuan-tuan-kiem` | HubTile push list sibling (**pending_confirm** · nav stub OK · **cấm** auto start feature) |
| twin `cuc-tuan` | done share | **reuse** `PatrolActivityPage` · **cấm** overwrite twin |

**Cấm** `mfeStdUrl` · **cấm** invent web route owner trên native · **cấm** invent tile 3+.

---

## Zones / kit (cite Design · html-to-native-map)

| Zone / id | controlHint | notes |
|-----------|-------------|-------|
| pageTitle | Text / NavTitle | LOOKUP `patrolTitle` ≥16 · «Hoạt động Tuần đường và Tuần kiểm đường bộ» |
| navBack | BackButton | → `hoat-dong` · PH-HUB |
| tileRoad | HubTile | label «Tuần đường» · pic a · → `hoat-dong-tuan-tuan-duong` |
| tileRoadSub | Text | LOOKUP `patrolRoadSub` |
| tileInspect | HubTile | label «Tuần kiểm» · pic b · → `hoat-dong-tuan-tuan-kiem` |
| tileInspectSub | Text | LOOKUP `patrolInspectSub` |

Screen id: `DES-MOB-HDTU` · `DES-MOB-HDTU-HUB` · `LAY-PAT` · `PH-HUB` · `data-testid=hoat-dong-tuan` · `#sc-hoat-dong-tuan` · TILE-ROAD · TILE-INSPECT.

reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/ui/prototype/ios/index.html#sc-hoat-dong-tuan`  
reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/ui/prototype/android/index.html#sc-hoat-dong-tuan`  
peerStdUrl=— · tabs: none.

---

## API contract (SA · cite only · unchanged)

| Action | App path | Notes |
|--------|----------|-------|
| Hub | — | static · LOOKUP bind only · **không** GET/POST hub |
| Cite sibling | GET `/patrol/sessions` · GET `/patrol/findings` | **không** bind hub |
| OUT | invent `api/v1/hoat-dong/tuan/*` · CRUD · BFF feature path | **cấm** |

**Cấm** invent hub API · **cấm** ERP.*.

---

## Source map

### T-IOS-HDTUHUB

| Area | Path / note |
|------|-------------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| Screen | **reuse/share** `PatrolActivityPage` (twin `cuc-tuan` done) · wire feature owner slug · **cấm** overwrite twin |
| Nav | wire `hoat-dong` → hub · back parent · tileRoad/tileInspect → sibling routes |
| Twin | `cuc-tuan` done · share page · **cấm** fork / overwrite |
| Sibling | pending_confirm · nav target only · **cấm** auto start |
| Data | LOOKUP `patrolTitle` · `patrolRoadSub` · `patrolInspectSub` · **cấm** mock ngoài LOOKUP |
| States | auth gate · offline OK sau auth · GPS/camera/push n/a |
| ssot.zones | DES-MOB-HDTU · LAY-PAT · PH-HUB · TILE-ROAD · TILE-INSPECT · `#sc-hoat-dong-tuan` |
| Build (Dev) | `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** · **cấm** TL chạy |

### T-AND-HDTUHUB

| Area | Path / note |
|------|-------------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| Screen | Compose hub parity · **share** PatrolActivityPage pattern · same zones · same LOOKUP · same nav |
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
4. tileRoad → `hoat-dong-tuan-tuan-duong` · tileInspect → `hoat-dong-tuan-tuan-kiem` (nav · sibling pending_confirm).
5. Subtitle LOOKUP `patrolRoadSub` / `patrolInspectSub`.
6. Back → `hoat-dong` · tabs: none.
7. Offline: hub vẫn mở sau auth · **không** queue write.

---

## DoR checklist (TL)

- [x] prior data_analy / po / design / sa = confirmed · compact read
- [x] task MD T-IOS / T-AND / T-BE(n/a) assigned
- [x] route_confirm=route_a · ios/android repo reuse · kit_skip=yes · twin_share=reuse
- [x] team_lead-compact.md ≤5KB
- [x] STATUS patch · phase team_lead → confirmed · Dev pending
- [x] **cấm** implement / e2e / Step 4b / yarn build ở TL

## Handoff → Dev

1. `/agent-dev-ios` · `T-IOS-HDTUHUB` · write `implement/ios.md`
2. `/agent-dev-android` · `T-AND-HDTUHUB` · write `implement/android.md`
3. Must: dual hub · LOOKUP · 2 tiles · nav sibling · share PatrolActivityPage · offline OK
4. Must not: invent API · ERP · mfeStdUrl · tile 3+ · CRUD · overwrite twin · auto start sibling · Step 4b · e2e ở TL
