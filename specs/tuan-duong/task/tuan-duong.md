# Team lead — Task — tuan-duong (mobile hub · PatrolHubPage)

| Field | Value |
|-------|-------|
| feature | `tuan-duong` |
| title | [Mobile] Tuần đường hub — PatrolHubPage |
| this role | `team_lead` · `/agent-tl-mobile` |
| requestSource | run packet `task_890e01d0` · `/agent-qldb-workflow-mobile` · roleOnly=`team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`hub`** |
| stack | `native_dual` |
| Feature Kind | **hub** `#sc-tuan-duong` / DES-MOB-TD-HUB · FormMode=**none** · **cấm** Kind A–G web · **cấm** typed CRUD / FilterBar/export |
| route_confirm | **route_a** — BY-URL `/tuan-duong` (alias `/field/tuan-duong`) → PatrolHubPage `#sc-tuan-duong` · Tab Field / Home tile → this hub · seg idx **0** owner · seg idx **1** → push `cham-cong` · navSync → push `luu-tru` · btnOpenSession → push `tuan-duong-mo-ca` · startOptions → POST begin-shift · sibling CTAs toast/stub · **cấm** `mfeStdUrl` · **cấm** invent tab |
| autoApprove | **ON** · `route_confirm=route_a` · `2026-11-20T04:00:00.000Z` |
| e2eQa | ON · queued `/agent-qa*` · `yarn e2e-qa-mobile` · **cấm** `mfeStdUrl` · **cấm** TL/Dev e2e · **cấm** `yarn start:std` |
| prior · data_analy | **confirmed** · `handoff/data_analy-compact.md` · `task_c10bacd4` · analyHash `sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68` |
| prior · po | **confirmed** · `handoff/po-compact.md` · `task_204f1345` |
| prior · design | **confirmed** · `handoff/design-compact.md` · `task_ac1dc6bf` · design_confirm=approve · real_view_parity=v1 · hashSkip |
| prior · sa | **confirmed** · `handoff/sa-compact.md` · `task_568c4ead` · solution_confirm=approve · be_repo_confirm=rmms · Step 4b **SKIP** · contentHash `sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68` |
| taskId | `task_890e01d0` |
| updatedAt | `2026-11-20T04:00:00.000Z` |
| thisAction | Hub only · GET×3 + POST begin-shift · **không** POST check-in / PUT ket-ca trên hub · cite peer `patrol-home` · **cấm** overwrite peer |

**Cấm:** gộp sibling screens · invent `TuanDuongController` · ERP.* · `mfeStdUrl` · FilterBar/export · mock/demo hero sample · raw `UIAlert`/`AlertDialog` · start sibling `pending_confirm` · Step 4b / migration · scaffold_new · Activity cuc/hoat-dong.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · proxy catch-all |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN **Patrol** · `be_repo_confirm` · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix · App→Bff only |
| kit | reuse hub kit dual — `LinmTopBar` · `LinmLargeTitle` · `LinmSegment` · `LinmHeroCard` · `LinmProgress` · `LinmPrimaryButton` · `LinmKpiStrip` · `LinmSectionLabel` · `LinmListRow` · `LinmNetSignalMark` · `LinmToast` · cite `ui/html-to-native-map.md` · `kit_missing_confirm` **N/A** · **không** `T-KIT-*` |
| scaffold | repos **đã có** — **không** `scaffold_new` · **không** `/mobile-app-architecture` |
| Step 4b | **SKIP** — reuse Live `patrol/sessions` + `check-ins` + `start-options` · T-BE **n/a** · **không** `/new-endpoint` / `/database-migration` |
| peer | cite `patrol-home` · **cấm** overwrite peer analy/task · **≠** Activity |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/ui/prototype/ios/index.html#sc-tuan-duong` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/ui/prototype/android/index.html#sc-tuan-duong` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Deep link `/tuan-duong` · alias `/field/tuan-duong` → PatrolHubPage `#sc-tuan-duong` / DES-MOB-TD-HUB. Tab Field / Home tile «Tuần đường» → this hub. Segment idx **0** = owner. Seg idx **1** Chấm công → push `#sc-attendance` (`cham-cong`). Nav sync / Lưu trữ → push `luu-tru`. **Mở ca** → push `tuan-duong-mo-ca`. Start-options row → **POST** begin-shift. Pin/CheckIn/Map/quick/today/staff → toast nhãn hoặc stub sibling · **cấm** sheet check-in · **cấm** invent tab / `mfeStdUrl`. |
| route_b / route_c | không dùng |

IA: `(auth) → Tab Field · Tuần đường = this pack · cham-cong / luu-tru / mo-ca = sibling push`.

---

## Live gap → TL assign

| Surface | Gap | TL task |
|---------|-----|---------|
| iOS `#sc-tuan-duong` / DES-MOB-TD-HUB | new_page hub · zones · live bind | **T-TD-IOS-01..04** pending |
| Android same | dual parity | **T-TD-AND-01..04** pending |
| GET sessions + check-ins + start-options · POST begin-shift | BFF+BE live · reuse | **T-BE** **n/a** |
| New BE / migration | **không** | Step 4b **SKIP** |
| Sibling mo-ca / diem-tuan* / detail / lich-su / ket-ca / cham-cong / ban-do / phan-anh / camera / giam-sat / luu-tru / tuan-kiem | `pending_confirm` | **cấm** auto start |

Gaps (carry Design): **GAP-MOB-TD-HUB-01..05** → Dev close.

---

## Tasks

| id | layer | deps | status | skills / `devSlash` | DoD |
|----|-------|------|--------|---------------------|-----|
| T-KIT-TD | kit | design | **n/a** | — | hub kit mapped · `kit_missing_confirm` **N/A** |
| **T-TD-IOS-01** | ios | SA · route_a | pending | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` | Shell `#sc-tuan-duong` · LargeTitle · Segment · zones scaffold · route_a wire |
| **T-TD-IOS-02** | ios | T-TD-IOS-01 | pending | `/agent-dev-ios` | GET `patrol/sessions` (self\|staff) · GET `patrol/check-ins` · GET `patrol/sessions/start-options` · bind hero/kpi/today/startOptions/staff · empty live-only `[]` / «—» · **cấm** sample · loading/error toast |
| **T-TD-IOS-03** | ios | T-TD-IOS-02 | pending | `/agent-dev-ios` | POST begin-shift · refresh GET · offline badge local pendingCount · POST block+toast · GPS pin handoff **không** block load · optional Note encode · **cấm** fake GPS / invent queue API · TZ display-local/write-UTC-ISO · XCO forward-only |
| **T-TD-IOS-04** | ios | T-TD-IOS-03 | pending | `/agent-dev-ios` | Nav matrix · ordinary ẩn staff · sibling toast/stub · dual toast · `implement/ios.md` · xcodegen + xcodebuild dest **iPhone 17 Pro Max** PASS |
| **T-TD-AND-01** | android | SA · route_a | pending | `/agent-dev-android` · `/android-new-screen` · `/dev-android-compose` | Same shell · MainTab/field route · dual kit |
| **T-TD-AND-02** | android | T-TD-AND-01 | pending | `/agent-dev-android` | Same GET×3 + empty live-only · UiState |
| **T-TD-AND-03** | android | T-TD-AND-02 | pending | `/agent-dev-android` | Same POST + offline + GPS pin · **cấm** invent queue |
| **T-TD-AND-04** | android | T-TD-AND-03 | pending | `/agent-dev-android` | Same nav · `implement/android.md` · `./gradlew :app:assembleDebug` PASS |
| **T-BE-API** | be | — | **n/a** | — | Step 4b **SKIP** · reuse Live patrol APIs |
| **T-BE-MIG** | be | — | **n/a** | — | **không** migration |
| **T-TD-QA-01** | qa | T-TD-IOS-04 · T-TD-AND-04 | pending | `/agent-qa-mobile` | Maestro · store PNG · scenarios · `yarn e2e-qa-mobile` **ok:true** · **chỉ** QA role |

**1 action = 1 feature.** Gaps → Dev: **GAP-MOB-TD-HUB-01..05**.

---

## T-TD-IOS-* — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `#sc-tuan-duong` · `DES-MOB-TD-HUB` · `patrol-hero*` · `patrol-kpi` · `patrol-today*` · `patrol-quick` · `patrol-staff*` · `patrol-segment` |
| Pattern | Hub · FormMode=none · **không** Modal/Sheet check-in child |
| Inventory | pageTitle · navSync · segPatrol/Attendance · hero.* · startOptions · btnOpenSession · btnPinHere/CheckIn/Map · kpi.* · today.* · quick.* · staff.* · toast.* |
| API | API-01 GET `patrol/sessions` · API-02 GET `patrol/check-ins` · API-03 GET `patrol/sessions/start-options` · API-04 POST `patrol/sessions` (begin-shift) · App→Bff · Bearer · `X-Company-Id` · `X-Timezone` |
| Envelope | `ApiResponse<>` · map → hero/KPI/today/startOptions/staff · empty=`—` |
| OUT hub | **không** POST check-in · **không** PUT ket-ca · **cấm** invent TuanDuongController |

### Client contract

| Step | Spec |
|------|------|
| Appear | GET sessions + check-ins + start-options parallel · hub vẫn mở khi fail |
| Begin | POST sessions body per SA · success → refresh GET · bind hero |
| Empty/fail | hero/KPI fields = **`—`** · list `[]` · toast lỗi · **cấm** demo sample |
| Offline | badge local pendingCount · POST block + toast · **cấm** invent queue API |
| GPS | pin handoff · không block load · optional Note encode · **cấm** fake |
| Headers | Bearer · XCO forward-only · TZ display-local / write-UTC-ISO |

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max' build
```

Fail → `build_fail_confirm` · **cấm** mark Dev done.

---

## T-TD-AND-* — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | cùng DES / `#sc-tuan-duong` |
| Pattern | Hub · **không** `AlertDialog` system |
| Likely | `presentation/feature/patrol` / tuan-duong · MainTab field route |

Cùng T-TD-IOS-01..04 DoD · dual parity · Toast dual.

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android && ./gradlew :app:assembleDebug
```

---

## T-BE-* (Step 4b — SKIP)

| | |
|--|--|
| Scope | Reuse Live GET/POST `api/v1/patrol/sessions` · GET `check-ins` · GET `start-options` via BFF catch-all · **cấm** invent `TuanDuongController` |
| Skill | **không** `/new-endpoint` · **không** `/database-migration` · **không** `/create-bff-api-feature` |
| DoD | **n/a** this pack (no BE delta) |

---

## Navigation / toast matrix (P1)

| Control | Behavior |
|---------|----------|
| Route `/tuan-duong` · Tab Tuần đường · Home tile | show `#sc-tuan-duong` |
| Seg idx 0 Tuần đường | owner (this) |
| Seg idx 1 Chấm công | push `cham-cong` / `#sc-attendance` |
| Nav sync / Lưu trữ | push `luu-tru` · badge offline local |
| btnOpenSession **Mở ca** | push `tuan-duong-mo-ca` (sibling stub ok) |
| startOptions row | **POST** begin-shift (không toast giả mở ca) |
| btnPinHere | GPS pin handoff · không block load |
| CheckIn / Map / today row / quick.* / staff.* | toast nhãn hoặc stub sibling · **cấm** sheet · **cấm** start pending_confirm full screen |
| Empty / fail | «—» · toast · hub vẫn mở |

---

## Device AC map (PO → Dev)

| AC area | Cover |
|---------|-------|
| Appear / title / segment | T-TD-*-01 |
| Live GET + empty «—» | T-TD-*-02 · GAP-MOB-TD-HUB empty |
| POST begin-shift · offline · GPS | T-TD-*-03 |
| Nav siblings · ordinary ẩn staff · dual · toast | T-TD-*-04 |
| E2E dual sim+emulator | T-TD-QA-01 only |

---

## Out of scope

- Sibling mo-ca / diem-tuan* / detail / lich-su / ket-ca / ban-do / phan-anh / camera / giam-sat / luu-tru / tuan-kiem (pending_confirm · **cấm** start)
- POST check-in / PUT ket-ca trên hub
- Invent TuanDuongController · ERP.* · `mfeStdUrl` · FilterBar · Activity gộp
- Demo/sample hero · invent offline queue API · Step 4b / migration

---

## Handoff → Dev / QA

| Field | Value |
|-------|-------|
| feature / packKind | `tuan-duong` / **`hub`** |
| route_confirm | **route_a** |
| Tasks | `T-TD-IOS-01..04` · `T-TD-AND-01..04` · `T-BE-*` **n/a** · `T-KIT` **n/a** · `T-TD-QA-01` queued |
| `devSlash` | iOS `/agent-dev-ios` · Android `/agent-dev-android` |
| STATUS | `specs/tuan-duong/STATUS.md` |
| Next slash | `/agent-dev-ios` + `/agent-dev-android` (**không** chain turn này · roleOnly=team_lead · **GAP-PKT-ROLE-01**) |
| e2eQa | ON queued → `/agent-qa*` only |
| implement paths | `specs/tuan-duong/implement/ios.md` · `android.md` |

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-tl-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T04:00:00.000Z |
| versionGate | rechecked |
| contentHash | sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68 |
| bffContentHash | sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68 |
| priorDesignHash | sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68 |
| analyHash | sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68 |
