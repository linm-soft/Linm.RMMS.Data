# Team lead — Task — giam-sat-tuan-kiem (mobile list · Giám sát tuần kiểm)

| Field | Value |
|-------|-------|
| feature | `giam-sat-tuan-kiem` |
| title | [Mobile] Giám sát tuần kiểm (list · patrolType lock) |
| this role | `team_lead` · `/agent-tl-mobile` |
| requestSource | run packet `task_2dca63d2` · `/agent-qldb-workflow-mobile` · roleOnly=`team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`list`** |
| stack | `native_dual` |
| Feature Kind | **list** `#sc-giam-sat-tuan-kiem` / SUP-01 · SuperviseInspectPage SSOT · **cấm** Kind A–G web · **cấm** typed CRUD · **cấm** gộp map-detail-hub-journal |
| formPattern | GET `patrol/check-ins` · **`patrolType=Tuần kiểm` lock** · scope `supervise-inspect` · (±search/route/from/to/group/page/pageSize) · summary Khu/VP/Phòng · rich cards · filter sheet live · seg→ban-do · card→detail · **không** POST |
| route_confirm | **route_a** (autoApprove=ON) — entry `/giam-sat/tuan-kiem` → push `#sc-giam-sat-tuan-kiem` / `DES-MOB-SUP` · home/Field/Cục `?group&from&to` · guest→login · seg Bản đồ → `/giam-sat/ban-do` · card → `/giam-sat/:id` · **cấm** mfeStdUrl / invent tab / omit patrolType / attendance-logs primary |
| autoApprove | **ON** · `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `2026-11-20T14:20:00.000Z` |
| e2eQa | ON · queued `/agent-qa*` · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/giam-sat-tuan-kiem` · **cấm** `yarn start:std` / `mfeStdUrl` · **cấm** TL chạy e2e |
| prior · data_analy | **confirmed** · `handoff/data_analy-compact.md` · `_data-analy/giam-sat-tuan-kiem-*.md` · `task_0485df8a` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · CTX `docs/context/features/giam-sat-tuan-kiem.md` · `task_0b35b1fc` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual `#sc-giam-sat-tuan-kiem` · `handoff/design-compact.md` · `design_confirm=approve` · contentHash `sha256:giam-sat-tuan-kiem-design-20261120` · `task_3b2fa813` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `solution_confirm=approve` · migration=none · Step4b=N/A · contentHash `sha256:giam-sat-tuan-kiem-solution-20261120` · `task_67e10947` |
| taskId | `task_2dca63d2` |
| updatedAt | `2026-11-20T14:20:00.000Z` |
| thisAction | List only · GET check-ins + **patrolType=Tuần kiểm** · summary + rich cards + filter sheet · nav cite MAP/DTL · **không** POST · **cấm** ERP.* |

**Cấm:** invent `giam-sat-tuan-kiem` / SuperviseInspectController · omit `patrolType` · POST check-ins · ERP.* · export · attendance-logs primary · embed map trên slug · WebView HTML · `mfeStdUrl` · raw `UIAlert`/`AlertDialog` · fake empty · gộp `giam-sat-ban-do` / `giam-sat-detail` / `giam-sat-tuan-duong` / `giam-sat-tk-gs-td` / `tuan-kiem` implement · Step 4b / migration / e2e ở TL · implement code (trừ task MD).

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` · DOMAIN **Patrol** · PatrolCheckInsController · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| kit | `implement_kit` — `LinmTopBar` · `LinmSegment` · `LinmRichCheckinCard` · SummaryCell · filter sheet · Empty/Error · load-more · Toast dual · map `ui/html-to-native-map.md` |
| scaffold | repos **đã có** · **không** `scaffold_new` |
| Step 4b | **N/A** — reuse live `GET patrol/check-ins` · **không** `/new-endpoint` / `/database-migration` / `/create-bff-api-feature` |
| peer ctx | `docs/context/features/giam-sat-tuan-kiem.md` · cite peers `giam-sat` · `giam-sat-tuan-duong` · `giam-sat-ban-do` · `tuan-kiem` · `giam-sat-tk-gs-td` |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/ui/prototype/ios/index.html#sc-giam-sat-tuan-kiem` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/ui/prototype/android/index.html#sc-giam-sat-tuan-kiem` |
| query | `?empty=1` · `?error=1` · `?guest=1` · `?filter=1` · `?offline=1` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Owner slug `/giam-sat/tuan-kiem` → push `#sc-giam-sat-tuan-kiem` / `DES-MOB-SUP` (SUP-01…04 · SUP-07…10 · DES-MOB-SUP-FILTER). Entry home/Field/Cục với `?group&from&to` seed filter. Guest → login. Appear → `GET patrol/check-ins?patrolType=Tuần kiểm` live · summary Khu/VP/Phòng · rich cards · HasMore load-more. NavFilter → sheet SUP-02 (search·route·from/to · scope `supervise-inspect`) live query · **type lock hidden**. Seg Bản đồ → push `/giam-sat/ban-do` (cite). Card tap → `/giam-sat/:id` (pending_confirm stub OK). Empty/Error/Retry · **cấm** fake · **cấm** POST · **cấm** omit patrolType · **cấm** mfeStdUrl · **cấm** attendance primary. |
| route_b | — không dùng (không deep-link web / mfeStdUrl) |
| route_c | — không dùng (không invent tab / gộp journal) |

IA lock: `(auth) Login → entry `/giam-sat/tuan-kiem` → `#sc-giam-sat-tuan-kiem` · patrolType=Tuần kiểm · seg map cite ban-do · card cite detail`. Peer `giam-sat-ban-do` = cite only · `giam-sat-detail` = pending_confirm · `giam-sat-tuan-duong` / `tuan-kiem` / `giam-sat-tk-gs-td` = cite · no merge. **Cấm** invent API · **cấm** POST check-in · **cấm** omit type.

AskQuestion (autoApprove=ON): `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `2026-11-20T14:20:00.000Z`.

---

## Live gap (TL audit)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-giam-sat-tuan-kiem` | **DELTA** — Design dual prototype · native list **chưa** ship owner slug | **T-GSTK-IOS-LIST** |
| Android `#sc-giam-sat-tuan-kiem` | **DELTA** — same | **T-GSTK-AND-LIST** |
| Filter sheet SUP-02 · scope supervise-inspect | Design AC · live query · type lock | **T-GSTK-FILTER** (embedded DoD IOS/AND) |
| Seg map / card detail | cite / pending_confirm | **T-GSTK-NAV** (embedded DoD) |
| `GET patrol/check-ins?patrolType=Tuần kiểm` | BE + Mobile.Bff proxy **live** | **reuse** · §B bind · type required |
| New BE endpoint / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |

Gaps (carry → Dev): GSTK-NAV · SCR · API · FLT · SUM · MAP · DTL · PEER · CARD · MORE · EMPTY · ERR · OFFLINE · DUAL.

---

## Tasks

| id | layer | deps | status | skills | DoD |
|----|-------|------|--------|--------|-----|
| T-KIT-GSTK | kit | design | **n/a** | — | kit map dual · `kit_missing_confirm=implement_kit` |
| **T-GSTK-IOS-LIST** | ios | SA · route_a | pending | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` | New `#sc-giam-sat-tuan-kiem` · SUP-01…04 · SUP-07…10 · TopBar+Seg+Summary+RichCard+loadMore · GET live §B + **patrolType=Tuần kiểm** · empty/error/retry/guest · **cấm** fake/POST/omit type · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · ghi `implement/ios.md` |
| **T-GSTK-AND-LIST** | android | SA · route_a | pending | `/agent-dev-android` · `/dev-android-compose` | Same zones dual · Compose UiState · type lock · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` |
| **T-GSTK-FILTER** | dual | T-GSTK-*-LIST shell | pending | same Dev | Sheet SUP-02 search·route·from/to (+group seed) · scope `supervise-inspect` · live reload GET · type lock hidden · DES-MOB-SUP-FILTER · query `?filter=1` |
| **T-GSTK-NAV** | dual | T-GSTK-*-LIST | pending | same Dev | Seg Bản đồ → `/giam-sat/ban-do` cite · card → `/giam-sat/:id` stub OK · entry query seed · guest→login |
| **T-BE-API** | be | — | **n/a** | — | **không** `/new-endpoint` — Patrol check-ins **live** · Step 4b **N/A** |
| **T-BE-MIG** | be | — | **n/a** | — | **không** `/database-migration` · migration=none |
| **T-GSTK-QA** | qa | T-GSTK-IOS-LIST · T-GSTK-AND-LIST · T-GSTK-FILTER · T-GSTK-NAV | pending | `/agent-qa-mobile` | AC slug `giam-sat-tuan-kiem` · `yarn e2e-qa-mobile` **ok:true** · store PNG `qa/store/giam-sat-tuan-kiem` · **cấm** `yarn e2e-qa` web · **cấm** mfeStdUrl |

**1 action = 1 feature.** **Cấm** gộp sibling ban-do / detail / tuan-duong / tuan-kiem / tk-gs-td / invent path vào task file này như in-scope implement.

---

## T-GSTK-IOS-LIST — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `DES-MOB-SUP` · `DES-MOB-SUP-FILTER` · SUP-01…04 · SUP-07…10 · `#sc-giam-sat-tuan-kiem` |
| Pattern | List + filter sheet · frame proto 390×844 |
| Feature path | `Presentation/Features/GiamSatTuanKiem/*` (or SuperviseInspect) |
| Inventory | pageTitle · navFilter · segList/segMap · filterSearch/Route/From/To · summaryKhu/Vp/Phong · card* · loadMore · empty/error/retry/guest · patrolType lock |

### UI (kit cite — `ui/html-to-native-map.md`)

| Field | Zone | Kit | Notes |
|-------|------|-----|-------|
| pageTitle | SUP-01 | `LinmTopBar` | NavTitle Giám sát tuần kiểm · `supervise.title.inspect` |
| navFilter | SUP-02 | Text+icon | open filter sheet |
| segList / segMap | SUP-03 | `LinmSegment` | list owner · map → ban-do |
| summaryKhu/Vp/Phong | SUP-04 | SummaryCell | totals + group drill |
| card* | SUP-07… | `LinmRichCheckinCard` | planned/actual/weather/… §B inspect bind |
| loadMore | SUP-08 | Ghost | HasMore |
| empty/error/retry/guest | SUP-09/10 | Empty/Error | **cấm** fake · Toast dual |
| patrolType | hidden | lock | always `Tuần kiểm` on every GET |

### API / store

| Step | Spec |
|------|------|
| Appear | `GET patrol/check-ins?patrolType=Tuần kiểm` Bearer · bind CheckIn.* · Summary.* · HasMore · PhotoLocalIds |
| Query | `patrolType` **required** · `search` · `route` · `from`/`to` · `group` · `page`/`pageSize` · filterScope `supervise-inspect` |
| Filter | sheet live → reload · seed từ entry query · **cấm** clear type |
| OUT | POST check-ins · invent giam-sat-tuan-kiem · ERP.* · export · attendance primary · omit patrolType · app→:5101 · embed map |

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build
```

---

## T-GSTK-AND-LIST — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | same dual |
| Feature path | `presentation/feature/giamsattuankiem/*` (or supervise inspect) |
| UI notes | dual parity iOS · Compose · Toast dual · type lock · **cấm** raw AlertDialog |

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android && ./gradlew :app:assembleDebug
```

---

## T-GSTK-FILTER / T-GSTK-NAV (embedded)

| id | Behavior |
|----|----------|
| T-GSTK-FILTER | Sheet SUP-02 · search · route · from/to · group seed · scope `supervise-inspect` · live GET · type lock · clear/apply · `?filter=1` |
| T-GSTK-NAV | Seg map → `/giam-sat/ban-do` · card → `/giam-sat/:id` · guest→login · back pop |

---

## T-BE-* (Step 4b — N/A)

Reuse live `GET api/v1/patrol/check-ins` via BFF with **`patrolType=Tuần kiểm`**. **Cấm** invent SuperviseInspectController / giam-sat-tuan-kiem controller · POST trên slug · omit type · ERP.*.

---

## Device AC map (PO → Dev)

| AC | Cover |
|----|-------|
| AUTH/LOAD/TYPE/SEED | appear live · type lock · entry query · guest→login |
| FILTER/SUM/CARD/MORE | sheet supervise-inspect · summary · RichCard §B · HasMore |
| NAV-MAP/NAV-DTL | seg ban-do cite · card detail stub |
| EMPTY/ERR/OFFLINE | states · Retry · **cấm** fake |
| DUAL/PEER/LEAVE | iOS+Android parity · ≠ attendance · ≠ root giam-sat session merge · ≠ tuan-duong |

---

## Out of scope

- Sibling `giam-sat-ban-do` (cite) · `giam-sat-detail` (pending_confirm · **cấm** full implement) · `giam-sat-tuan-duong` / `tuan-kiem` / `giam-sat-tk-gs-td` (cite · no merge)
- Invent API · POST check-ins · omit patrolType · export · embed map
- `mfeStdUrl` · ERP.* · attendance-logs primary · Step 4b / migration / e2e ở TL

---

## Handoff → Dev / QA

| Field | Value |
|-------|-------|
| route_confirm | **route_a** |
| Tasks | `T-GSTK-IOS-LIST` · `T-GSTK-AND-LIST` · `T-GSTK-FILTER` · `T-GSTK-NAV` · `T-BE` **n/a** · `T-GSTK-QA` queued |
| reviewUrl | dual prototype ios/android · `#sc-giam-sat-tuan-kiem` |
| Next | `/agent-dev-ios` + `/agent-dev-android` parallel · then `/agent-qa-mobile` |
| e2eQa | ON · **cấm** mfeStdUrl · **cấm** TL chạy e2e |
| implement paths | `specs/giam-sat-tuan-kiem/implement/ios.md` · `android.md` |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-tl-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T14:20:00.000Z |
| versionGate | rechecked · align prior compact skillVersion |
| contentHash | sha256:giam-sat-tuan-kiem-tl-task-20261120 |
| priorDesignHash | sha256:giam-sat-tuan-kiem-design-20261120 |
| priorSaHash | sha256:giam-sat-tuan-kiem-solution-20261120 |
| realDataHash | sha256:giam-sat-tuan-kiem-real-data-20261120 |

---
<!-- Version meta: skillId=agent-tl-mobile skillVersion=2026.11.18.1 schemaVersion=1 versionGate=rechecked -->
