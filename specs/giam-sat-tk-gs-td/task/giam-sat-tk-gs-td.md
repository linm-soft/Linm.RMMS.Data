# Team lead — Task — giam-sat-tk-gs-td (mobile list · Giám sát tuần đường journal)

| Field | Value |
|-------|-------|
| feature | `giam-sat-tk-gs-td` |
| title | [Mobile] Giám sát tuần đường (journal · chat/card · receiver-sign) |
| this role | `team_lead` · `/agent-tl-mobile` |
| requestSource | run packet `task_1539f431` · `/agent-qldb-workflow-mobile` · roleOnly=`team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`list`** |
| stack | `native_dual` |
| Feature Kind | **list** `#sc-giam-sat-tk-gs-td` / SUP-JRN · SuperviseRoadJournalPage SSOT · **cấm** Kind A–G web · **cấm** typed CRUD · **cấm** gộp list+map / inspect / nhat-ky |
| formPattern | RO bulk GET `patrol/check-ins` · **`patrolType=Tuần đường` lock** · `pageSize=500` · ≤3 pages · `sort=asc` · scope `supervise-road` · chat↔card · group person · summary · filter sheet · **receiver-sign sheet** · **không** POST check-in mới · **không** map |
| route_confirm | **route_a** (autoApprove=ON) — entry `/giam-sat/tk-gs-td` → push `#sc-giam-sat-tk-gs-td` / `DES-MOB-JRN` · home/Field/Cục `?group&from&to` · guest→login · row → `/giam-sat/tk-gs-td/:id` (pending_confirm stub OK) · **cấm** mfeStdUrl / invent tab / omit patrolType / map seg / journal-lines primary |
| autoApprove | **ON** · `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `2026-11-20T08:56:00.000Z` |
| e2eQa | ON · queued `/agent-qa*` · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/giam-sat-tk-gs-td` · **cấm** `yarn start:std` / `mfeStdUrl` · **cấm** TL chạy e2e |
| prior · data_analy | **confirmed** · `handoff/data_analy-compact.md` · `_data-analy/giam-sat-tk-gs-td-*.md` · `task_d04d1100` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · CTX `docs/context/features/giam-sat-tk-gs-td.md` · `task_c032ebd8` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual `#sc-giam-sat-tk-gs-td` · `handoff/design-compact.md` · `design_confirm=approve` · contentHash `sha256:giam-sat-tk-gs-td-design-20261120` · `task_9005489a` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `solution_confirm=approve` · **ADD** receiver-sign+clear · migration Receiver* · Step 4b **REQUIRED** Dev/BE · contentHash `sha256:giam-sat-tk-gs-td-solution-20261120` · `task_bca9a5e4` |
| taskId | `task_1539f431` |
| updatedAt | `2026-11-20T08:56:00.000Z` |
| thisAction | Journal list only · dual native · bulk GET + type road · chat/card · sign sheet · BE ADD sign · cite peers · **cấm** ERP.* |

**Cấm:** invent API slug · omit `patrolType` · POST check-in mới · ERP.* · export · map · journal-lines primary · WebView HTML · `mfeStdUrl` · raw `UIAlert`/`AlertDialog` · fake empty · gộp `giam-sat-tuan-duong` / `giam-sat` / `giam-sat-tuan-kiem` / `nhat-ky` / `giam-sat-ban-do` implement · Step 4b / migration / e2e **ở TL** · implement code (trừ task MD).

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` · DOMAIN **Patrol** · PatrolCheckInsController · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| kit | `implement_kit` — `LinmTopBar` · `LinmSegment` · `LinmThreadBubble` · `LinmRichCheckinCard` · SummaryCell · filter/sign sheets · Empty/Error · CapHint · Toast dual · map `ui/html-to-native-map.md` |
| scaffold | repos **đã có** · **không** `scaffold_new` |
| Step 4b | **REQUIRED** — ADD `POST patrol/check-ins/receiver-sign` · `POST …/clear` · Receiver* entity+DTO+GET map · migration yes · Dev/BE owns (`/new-endpoint` + `/database-migration`) · **cấm** TL chạy |
| peer ctx | `docs/context/features/giam-sat-tk-gs-td.md` · cite `giam-sat-tuan-duong` · `giam-sat` · `giam-sat-tuan-kiem` · `nhat-ky` · sibling `giam-sat-tk-gs-td-detail` pending_confirm |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/ui/prototype/ios/index.html#sc-giam-sat-tk-gs-td` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/ui/prototype/android/index.html#sc-giam-sat-tk-gs-td` |
| query | `?empty=1` · `?error=1` · `?guest=1` · `?filter=1` · `?offline=1` · `?sign=1` · `?chat=1` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Owner slug `/giam-sat/tk-gs-td` → push `#sc-giam-sat-tk-gs-td` / `DES-MOB-JRN` (SUP-JRN-01…09 · FILTER · SIGN). Entry home/Field/Cục với `?group&from&to` seed filter. Guest → login. Appear → bulk `GET patrol/check-ins?patrolType=Tuần đường&pageSize=500&sort=asc` live · chat/card · group · summary · CapHint ≤3 pages. NavFilter → sheet SUP-JRN-02 (from/to · scope `supervise-road`) live · **type lock hidden**. Review → sign sheet SUP-JRN-SIGN · POST receiver-sign / clear (sau T-GSTJ-BE-SIGN). Row tap → `/giam-sat/tk-gs-td/:id` (pending_confirm stub OK). Empty/Error/Retry · **cấm** fake · **cấm** POST check-in mới · **cấm** map · **cấm** omit patrolType · **cấm** mfeStdUrl. |
| route_b | — không dùng (không deep-link web / mfeStdUrl) |
| route_c | — không dùng (không invent tab / gộp list+map) |

IA lock: `(auth) Login → entry `/giam-sat/tk-gs-td` → `#sc-giam-sat-tk-gs-td` · patrolType=Tuần đường · chat↔card · sign sheet · row cite detail`. Peer `giam-sat-tk-gs-td-detail` = pending_confirm · `giam-sat-tuan-duong` / `giam-sat` / `giam-sat-tuan-kiem` / `nhat-ky` = cite · no merge · **cấm** enqueue ban-do / map seg.

AskQuestion (autoApprove=ON): `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `2026-11-20T08:56:00.000Z`.

---

## Live gap (TL audit)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-giam-sat-tk-gs-td` | **DELTA** — Design dual prototype · native journal **chưa** ship owner slug | **T-GSTJ-IOS-LIST** |
| Android `#sc-giam-sat-tk-gs-td` | **DELTA** — same | **T-GSTJ-AND-LIST** |
| Filter sheet SUP-JRN-02 · scope supervise-road | Design AC · live query · type lock | **T-GSTJ-FILTER** (embedded DoD IOS/AND) |
| Sign sheet · receiver-sign/clear | Design PASS · BE **ADD** (GAP-MOB-GSTJ-SIGN-01) | **T-GSTJ-BE-SIGN** → **T-GSTJ-SIGN-UI** |
| Row → detail | pending_confirm stub | **T-GSTJ-NAV** (embedded DoD) |
| `GET patrol/check-ins?patrolType=Tuần đường` | BE + Mobile.Bff proxy **live** | **reuse** · §B bind · pageSize 500 |
| New BE endpoint / Schema_* | **yes** — Receiver* + POST sign/clear | **T-GSTJ-BE-SIGN** · Step 4b Dev/BE |

Gaps (carry → Dev): GSTJ-SCR · API · FLT · VIEW · GRP · SUM · SIGN · BE-SIGN · NAV-DTL · CAP · EMPTY · ERR · OFFLINE · DUAL · PEER.

---

## Tasks

| id | layer | deps | status | skills | DoD |
|----|-------|------|--------|--------|-----|
| T-KIT-GSTJ | kit | design | **n/a** | — | kit map dual · `kit_missing_confirm=implement_kit` |
| **T-GSTJ-BE-SIGN** | be | SA · route_a | pending | `/agent-dev` · `/new-endpoint` · `/database-migration` · BFF proxy | ADD `POST patrol/check-ins/receiver-sign` body `{ note, signImage, ids, from, to, grouped }` · `POST …/clear` `{ ids }` ADMIN · Receiver* entity+DTO+GET map · migration · BFF proxy `mobile-bff/api/v1` · **cấm** invent slug · Step 4b Dev/BE only · ghi BE notes in `implement/*` hoặc solution follow-up |
| **T-GSTJ-IOS-LIST** | ios | SA · route_a | pending | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` | New `#sc-giam-sat-tk-gs-td` · SUP-JRN-01…09 · TopBar+Seg chat/card+group+Summary+Thread/Card+CapHint · GET live §B + **patrolType=Tuần đường** · pageSize 500 · ≤3 pages · empty/error/retry/guest · **cấm** fake/POST check-in/map/omit type · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · ghi `implement/ios.md` |
| **T-GSTJ-AND-LIST** | android | SA · route_a | pending | `/agent-dev-android` · `/dev-android-compose` | Same zones dual · Compose UiState · type lock · pageSize 500 · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` |
| **T-GSTJ-FILTER** | dual | T-GSTJ-*-LIST shell | pending | same Dev | Sheet SUP-JRN-02 from/to (+group seed) · scope `supervise-road` · live reload GET · type lock hidden · DES-MOB-JRN-FILTER · query `?filter=1` |
| **T-GSTJ-SIGN-UI** | dual | T-GSTJ-BE-SIGN · T-GSTJ-*-LIST | pending | same Dev | Sheet SIGN · note + signImage · POST receiver-sign · clear (ADMIN) · Toast · `?sign=1` · **sau** BE live |
| **T-GSTJ-NAV** | dual | T-GSTJ-*-LIST | pending | same Dev | Row → `/giam-sat/tk-gs-td/:id` stub OK · entry query seed · guest→login · back pop |
| **T-GSTJ-QA** | qa | T-GSTJ-IOS-LIST · T-GSTJ-AND-LIST · T-GSTJ-FILTER · T-GSTJ-SIGN-UI · T-GSTJ-NAV · T-GSTJ-BE-SIGN | pending | `/agent-qa-mobile` | AC slug `giam-sat-tk-gs-td` · `yarn e2e-qa-mobile` **ok:true** · store PNG `qa/store/giam-sat-tk-gs-td` · **cấm** `yarn e2e-qa` web · **cấm** mfeStdUrl |

**1 action = 1 feature.** **Cấm** gộp sibling tuan-duong / inspect / nhat-ky / ban-do / invent path vào task file này như in-scope implement.

**Order hint:** T-GSTJ-BE-SIGN trước hoặc song song early với LIST shell · **T-GSTJ-SIGN-UI** sau BE live · FILTER/NAV với LIST.

---

## T-GSTJ-IOS-LIST — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `DES-MOB-JRN` · FILTER · SIGN · SUP-JRN-01…09 · `#sc-giam-sat-tk-gs-td` |
| Pattern | Journal list + chat/card + sign sheet · frame proto 390×844 |
| Feature path | `Presentation/Features/GiamSatTkGsTd/*` (or SuperviseRoadJournal) |
| Inventory | pageTitle · navFilter · viewChat/viewCard · groupPerson · summary* · rowChat/rowCard · reviewBtn/signSheet · empty/error/retry/cap · patrolType lock |

### UI (kit cite — `ui/html-to-native-map.md`)

| Field | Zone | Kit | Notes |
|-------|------|-----|-------|
| pageTitle | SUP-JRN-01 | `LinmTopBar` | NavTitle Giám sát tuần đường · `supervise.title.road` |
| navFilter | SUP-JRN-02 | Text+icon | open filter sheet from/to |
| viewChat / viewCard | SUP-JRN-03 | `LinmSegment` | Dòng thời gian / Danh sách · **≠** list↔map |
| groupPerson | SUP-JRN-04 | Checkbox | client sort group |
| summary* | SUP-JRN-05 | SummaryCell | totals + group |
| rowChat / rowCard | SUP-JRN-06/07 | ThreadBubble / RichCheckinCard | §B road bulk |
| reviewBtn / signSheet | SUP-JRN-08 | Button+Sheet | POST receiver-sign |
| empty/error/retry/cap | SUP-JRN-09 | Empty/Error/CapHint | **cấm** fake · Toast dual |
| patrolType | hidden | lock | always `Tuần đường` · pageSize 500 |

### API / store

| Step | Spec |
|------|------|
| Appear | `GET patrol/check-ins?patrolType=Tuần đường&pageSize=500&sort=asc` Bearer · bind CheckIn.* · Summary.* · Receiver* · CapHint ≤3 pages |
| Query | `patrolType` **required** · `from`/`to` · `group` · `page`/`pageSize=500` · `sort=asc` · filterScope `supervise-road` |
| Sign | `POST patrol/check-ins/receiver-sign` `{ note, signImage, ids, from, to, grouped }` · `POST …/clear` `{ ids }` ADMIN |
| Filter | sheet live → reload · seed từ entry query · **cấm** clear type |
| OUT | POST check-in mới · invent API · ERP.* · export · map · journal-lines primary · omit patrolType · pageSize 20 · app→:5101 |

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build
```

---

## T-GSTJ-AND-LIST — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | same dual |
| Feature path | `presentation/feature/giamsattkgstd/*` (or supervise road journal) |
| UI notes | dual parity iOS · Compose · Toast dual · type lock · pageSize 500 · **cấm** raw AlertDialog |

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android && ./gradlew :app:assembleDebug
```

---

## T-GSTJ-FILTER / T-GSTJ-SIGN-UI / T-GSTJ-NAV (embedded)

| id | Behavior |
|----|----------|
| T-GSTJ-FILTER | Sheet SUP-JRN-02 · from/to · group seed · scope `supervise-road` · live GET · type lock · clear/apply · `?filter=1` |
| T-GSTJ-SIGN-UI | Sheet SIGN · note+signImage · POST receiver-sign · clear ADMIN · deps BE · `?sign=1` |
| T-GSTJ-NAV | Row → `/giam-sat/tk-gs-td/:id` stub · guest→login · back pop |

---

## T-GSTJ-BE-SIGN (Step 4b — REQUIRED)

| | |
|--|--|
| GAP | GAP-MOB-GSTJ-SIGN-01 — BE GET-only vs web POST receiver-sign |
| ADD | `POST api/v1/patrol/check-ins/receiver-sign` · `POST …/clear` · Receiver* columns on entity+DTO+GET response map |
| body SSOT | sign `{ note, signImage, ids, from, to, grouped }` · clear `{ ids }` ADMIN |
| migration | **yes** — Dev/BE `/database-migration` |
| BFF | proxy under `mobile-bff/api/v1` · **không** invent BFF-only contract |
| OUT | invent controller slug · ERP.* · SA/TL chạy Step 4b |

---

## Device AC map (PO → Dev)

| AC | Cover |
|----|-------|
| AUTH/LOAD/TYPE/BULK/SEED | appear live · type lock · pageSize 500 · entry query · guest→login |
| FILTER/VIEW/GROUP/SUM/ROW/CAP | sheet supervise-road · chat/card · group · summary · §B · CapHint |
| SIGN/SIGN-CLR | sheet · POST receiver-sign · clear · sau BE |
| NAV-DTL | row detail stub pending_confirm |
| EMPTY/ERR/OFFLINE | states · Retry · **cấm** fake |
| DUAL/PEER/LEAVE | iOS+Android parity · ≠ tuan-duong list+map · ≠ inspect · ≠ nhat-ky hub |

---

## Out of scope

- Sibling `giam-sat-tk-gs-td-detail` (pending_confirm · **cấm** full implement) · `giam-sat-tuan-duong` / `giam-sat` / `giam-sat-tuan-kiem` / `nhat-ky` (cite · no merge) · `giam-sat-ban-do` (**cấm** enqueue)
- Invent API · POST check-in mới · omit patrolType · export · map · journal-lines primary · pageSize 20
- `mfeStdUrl` · ERP.* · Step 4b / migration / e2e **ở TL**

---

## Handoff → Dev / QA

| Field | Value |
|-------|-------|
| route_confirm | **route_a** |
| Tasks | `T-GSTJ-BE-SIGN` · `T-GSTJ-IOS-LIST` · `T-GSTJ-AND-LIST` · `T-GSTJ-FILTER` · `T-GSTJ-SIGN-UI` · `T-GSTJ-NAV` · `T-GSTJ-QA` queued |
| reviewUrl | dual prototype ios/android · `#sc-giam-sat-tk-gs-td` |
| Next | `/agent-dev-ios` + `/agent-dev-android` (+ BE Step 4b) · then `/agent-qa-mobile` |
| e2eQa | ON · **cấm** mfeStdUrl · **cấm** TL chạy e2e |
| implement paths | `specs/giam-sat-tk-gs-td/implement/ios.md` · `android.md` |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-tl-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T08:56:00.000Z |
| versionGate | rechecked · align prior compact skillVersion |
| contentHash | sha256:giam-sat-tk-gs-td-tl-task-20261120 |
| priorDesignHash | sha256:giam-sat-tk-gs-td-design-20261120 |
| priorSaHash | sha256:giam-sat-tk-gs-td-solution-20261120 |
| realDataHash | sha256:giam-sat-tk-gs-td-real-data-20261120 |

---
<!-- Version meta: skillId=agent-tl-mobile skillVersion=2026.11.18.1 schemaVersion=1 versionGate=rechecked -->
