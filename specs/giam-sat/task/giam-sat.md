# Team lead — Task — giam-sat (mobile list · Giám sát tuần đường)

| Field | Value |
|-------|-------|
| feature | `giam-sat` |
| title | [Mobile] Giám sát tuần đường (list) |
| this role | `team_lead` · `/agent-tl-mobile` |
| requestSource | run packet `task_f0cfc154` · `/agent-qldb-workflow-mobile` · roleOnly=`team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`list`** |
| stack | `native_dual` |
| Feature Kind | **list** `#sc-giam-sat` / SUP-01 · SuperviseListPage SSOT · **cấm** Kind A–G web · **cấm** typed CRUD · **cấm** gộp map-detail |
| formPattern | GET `patrol/check-ins` (±search/route/from/to/group/page/pageSize) · summary Khu/VP/Phòng · rich cards · filter sheet live · seg→ban-do · card→detail · **không** POST |
| route_confirm | **route_a** (autoApprove=ON) — entry `/giam-sat` → push `#sc-giam-sat` / `DES-MOB-SUP` · home/Field/Cục `?group&from&to` · guest→login · seg Bản đồ → `/giam-sat/ban-do` · card → `/giam-sat/:id` · **cấm** mfeStdUrl / invent tab / attendance-logs primary |
| autoApprove | **ON** · `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `2026-11-20T03:50:00.000Z` |
| e2eQa | ON · queued `/agent-qa*` · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/giam-sat` · **cấm** `yarn start:std` / `mfeStdUrl` · **cấm** TL chạy e2e |
| prior · data_analy | **confirmed** · `handoff/data_analy-compact.md` · `_data-analy/giam-sat-*.md` · `task_88dfa348` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · CTX `docs/context/features/giam-sat.md` · `task_418697fa` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual `#sc-giam-sat` · `handoff/design-compact.md` · `design_confirm=approve` · contentHash `sha256:giam-sat-design-20261120` · `task_cae8d166` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `solution_confirm=approve` · migration=none · Step4b=N/A · contentHash `sha256:giam-sat-solution-20261120` · `task_9319b9a3` |
| taskId | `task_f0cfc154` |
| updatedAt | `2026-11-20T03:50:00.000Z` |
| thisAction | List only · GET `patrol/check-ins` · summary + rich cards + filter sheet · nav cite MAP/DTL · **không** POST · **cấm** ERP.* |

**Cấm:** invent `giam-sat` controller · POST check-ins · ERP.* · export · attendance-logs primary · embed map trên slug · WebView HTML · `mfeStdUrl` · raw `UIAlert`/`AlertDialog` · fake empty · gộp `giam-sat-ban-do` / `giam-sat-detail` implement · Step 4b / migration / e2e ở TL · implement code (trừ task MD).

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
| peer ctx | `docs/context/features/giam-sat.md` · peer `web-rmms-supervise.md` |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/ui/prototype/ios/index.html#sc-giam-sat` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/ui/prototype/android/index.html#sc-giam-sat` |
| query | `?empty=1` · `?error=1` · `?guest=1` · `?filter=1` · `?offline=1` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Owner slug `/giam-sat` → push `#sc-giam-sat` / `DES-MOB-SUP` (SUP-01…10). Entry home/Field/Cục với `?group&from&to` seed filter. Guest → login. Appear → `GET patrol/check-ins` live · summary Khu/VP/Phòng · rich cards · HasMore load-more. NavFilter → sheet SUP-02 (search·route·from/to) live query. Seg Bản đồ → push `/giam-sat/ban-do` (cite). Card tap → `/giam-sat/:id` (pending_confirm stub OK). Empty/Error/Retry · **cấm** fake · **cấm** POST · **cấm** mfeStdUrl · **cấm** attendance primary. |
| route_b | — không dùng (không deep-link web / mfeStdUrl) |
| route_c | — không dùng (không invent tab) |

IA lock: `(auth) Login → entry `/giam-sat` → `#sc-giam-sat` · seg map cite ban-do · card cite detail`. Peer `giam-sat-ban-do` = cite only · `giam-sat-detail` = pending_confirm. **Cấm** invent API · **cấm** POST check-in.

AskQuestion (autoApprove=ON): `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `2026-11-20T03:50:00.000Z`.

---

## Live gap (TL audit)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-giam-sat` | **DELTA** — Design dual prototype · native list **chưa** ship owner slug | **T-GS-IOS-LIST** |
| Android `#sc-giam-sat` | **DELTA** — same | **T-GS-AND-LIST** |
| Filter sheet SUP-02 | Design AC · live query | **T-GS-FILTER** (embedded DoD IOS/AND) |
| Seg map / card detail | cite / pending_confirm | **T-GS-NAV** (embedded DoD) |
| `GET patrol/check-ins` | BE + Mobile.Bff proxy **live** | **reuse** · §B bind |
| New BE endpoint / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |

Gaps (carry → Dev): NAV · SCR · API · FLT · SUM · CARD · MORE · EMPTY · ERR · OFFLINE · DUAL · PEER.

---

## Tasks

| id | layer | deps | status | skills | DoD |
|----|-------|------|--------|--------|-----|
| T-KIT-GS | kit | design | **n/a** | — | kit map dual · `kit_missing_confirm=implement_kit` |
| **T-GS-IOS-LIST** | ios | SA · route_a | pending | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` | New `#sc-giam-sat` · SUP-01…10 · TopBar+Seg+Summary+RichCard+loadMore · GET live §B · empty/error/retry/guest · **cấm** fake/POST · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · ghi `implement/ios.md` |
| **T-GS-AND-LIST** | android | SA · route_a | pending | `/agent-dev-android` · `/dev-android-compose` | Same zones dual · Compose UiState · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` |
| **T-GS-FILTER** | dual | T-GS-*-LIST shell | pending | same Dev | Sheet SUP-02 search·route·from/to (+group seed) · live reload GET · DES-MOB-SUP-FILTER · query `?filter=1` |
| **T-GS-NAV** | dual | T-GS-*-LIST | pending | same Dev | Seg Bản đồ → `/giam-sat/ban-do` cite · card → `/giam-sat/:id` stub OK · entry query seed · guest→login |
| **T-BE-API** | be | — | **n/a** | — | **không** `/new-endpoint` — Patrol check-ins **live** · Step 4b **N/A** |
| **T-BE-MIG** | be | — | **n/a** | — | **không** `/database-migration` · migration=none |
| **T-GS-QA** | qa | T-GS-IOS-LIST · T-GS-AND-LIST · T-GS-FILTER · T-GS-NAV | pending | `/agent-qa-mobile` | AC slug `giam-sat` · `yarn e2e-qa-mobile` **ok:true** · store PNG `qa/store/giam-sat` · **cấm** `yarn e2e-qa` web · **cấm** mfeStdUrl |

**1 action = 1 feature.** **Cấm** gộp sibling ban-do / detail / invent giam-sat path vào task file này như in-scope implement.

---

## T-GS-IOS-LIST — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `DES-MOB-SUP` · `DES-MOB-SUP-FILTER` · SUP-01…10 · `#sc-giam-sat` |
| Pattern | List + filter sheet · frame proto 390×844 |
| Feature path | `Presentation/Features/GiamSat/*` (or Supervise list) |
| Inventory | pageTitle · navFilter · segList/segMap · filterSearch/Route/From/To · summaryKhu/Vp/Phong · card* · loadMore · empty/error/retry/guest |

### UI (kit cite — `ui/html-to-native-map.md`)

| Field | Zone | Kit | Notes |
|-------|------|-----|-------|
| pageTitle | SUP-01 | `LinmTopBar` | NavTitle Giám sát tuần đường |
| navFilter | SUP-02 | Text+icon | open filter sheet |
| segList / segMap | SUP-03 | `LinmSegment` | list owner · map → ban-do |
| summaryKhu/Vp/Phong | SUP-04 | SummaryCell | totals + group drill |
| card* | SUP-05… | `LinmRichCheckinCard` | planned/actual/weather/… §B bind |
| loadMore | SUP-08 | Ghost | HasMore |
| empty/error/retry/guest | SUP-09/10 | Empty/Error | **cấm** fake · Toast dual |

### API / store

| Step | Spec |
|------|------|
| Appear | `GET patrol/check-ins` Bearer · bind CheckIn.* · Summary.* · HasMore · PhotoLocalIds |
| Query | `search` · `route` · `from`/`to` · `group` · `page`/`pageSize` · (±day/audience/status/patrolType per SA) |
| Filter | sheet live → reload · seed từ entry query |
| OUT | POST check-ins · invent giam-sat · ERP.* · export · attendance primary · app→:5101 |

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build
```

---

## T-GS-AND-LIST — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | same dual |
| Feature path | `presentation/feature/giamsat/*` (or supervise list) |
| UI notes | dual parity iOS · Compose · Toast dual · **cấm** raw AlertDialog |

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android && ./gradlew :app:assembleDebug
```

---

## T-GS-FILTER / T-GS-NAV (embedded)

| id | Behavior |
|----|----------|
| T-GS-FILTER | Sheet SUP-02 · search · route · from/to · group seed · live GET · clear/apply · `?filter=1` |
| T-GS-NAV | Seg map → `/giam-sat/ban-do` · card → `/giam-sat/:id` · guest→login · back pop |

---

## T-BE-* (Step 4b — N/A)

Reuse live `GET api/v1/patrol/check-ins` via BFF. **Cấm** invent giam-sat controller · POST trên slug · ERP.*.

---

## Device AC map (PO → Dev)

| AC | Cover |
|----|-------|
| AUTH/LOAD/SEED | appear live · entry query · guest→login |
| FILTER/SUM/CARD/MORE | sheet · summary · RichCard §B · HasMore |
| NAV-MAP/NAV-DTL | seg ban-do cite · card detail stub |
| EMPTY/ERR/OFFLINE | states · Retry · **cấm** fake |
| DUAL/PEER | iOS+Android parity · ≠ attendance primary |

---

## Out of scope

- Sibling `giam-sat-ban-do` (cite) · `giam-sat-detail` (pending_confirm · **cấm** full implement)
- Invent giam-sat API · POST check-ins · export · embed map
- `mfeStdUrl` · ERP.* · attendance-logs primary · Step 4b / migration / e2e ở TL

---

## Handoff → Dev / QA

| Field | Value |
|-------|-------|
| route_confirm | **route_a** |
| Tasks | `T-GS-IOS-LIST` · `T-GS-AND-LIST` · `T-GS-FILTER` · `T-GS-NAV` · `T-BE` **n/a** · `T-GS-QA` queued |
| reviewUrl | dual prototype ios/android · `#sc-giam-sat` |
| Next | `/agent-dev-ios` + `/agent-dev-android` parallel · then `/agent-qa-mobile` |
| e2eQa | ON · **cấm** mfeStdUrl · **cấm** TL chạy e2e |
| implement paths | `specs/giam-sat/implement/ios.md` · `android.md` |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-tl-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T03:50:00.000Z |
| versionGate | rechecked · align prior compact skillVersion |
| contentHash | sha256:giam-sat-tl-task-20261120 |
| priorDesignHash | sha256:giam-sat-design-20261120 |
| priorSaHash | sha256:giam-sat-solution-20261120 |
| realDataHash | sha256:giam-sat-real-data-20261120 |

---
<!-- Version meta: skillId=agent-tl-mobile skillVersion=2026.11.18.1 schemaVersion=1 versionGate=rechecked -->
