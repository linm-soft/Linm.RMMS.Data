# Team lead — Task — tuan-kiem (mobile hub · InspectHubPage)

| Field | Value |
|-------|-------|
| feature | `tuan-kiem` |
| title | [Mobile] Tuần kiểm hub — InspectHubPage |
| this role | `team_lead` · `/agent-tl-mobile` |
| requestSource | run packet `task_cac6b771` · `/agent-qldb-workflow-mobile` · roleOnly=`team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`hub`** |
| stack | `native_dual` |
| Feature Kind | **hub** `#sc-tuan-kiem` / DES-MOB-TK-HUB · FormMode=**none** · **cấm** Kind A–G web · **cấm** typed CRUD / FilterBar/export |
| route_confirm | **route_a** — BY-URL `/tuan-kiem` (alias `/field/tuan-kiem`) → InspectHubPage `#sc-tuan-kiem` · Tab Field / Home tile → this hub · btn-open-inspect → push `tuan-kiem-mo-dot` · active card → push detail · work tiles → sibling stub · **cấm** `mfeStdUrl` · **cấm** invent tab · **không** POST trên hub |
| autoApprove | **ON** · `route_confirm=route_a` · `2026-11-20T06:00:00.000Z` |
| e2eQa | ON · queued `/agent-qa*` · `yarn e2e-qa-mobile` · **cấm** `mfeStdUrl` · **cấm** TL/Dev e2e · **cấm** `yarn start:std` |
| prior · data_analy | **confirmed** · `handoff/data_analy-compact.md` · `task_5505f9ea` · analyHash `sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8` |
| prior · po | **confirmed** · `handoff/po-compact.md` · `task_a05ec656` |
| prior · design | **confirmed** · `handoff/design-compact.md` · `task_a10f0837` · design_confirm=approve · real_view_parity=v1 · hashSkip |
| prior · sa | **confirmed** · `handoff/sa-compact.md` · `task_1dae112c` · solution_confirm=approve · be_repo_confirm=rmms · Step 4b **SKIP** · contentHash `sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8` |
| taskId | `task_cac6b771` |
| updatedAt | `2026-11-20T06:00:00.000Z` |
| thisAction | Hub only · GET sessions (active+ended) + start-options · **không** POST/PUT/findings trên hub · cite peer `tuan-duong` · **cấm** overwrite peer · **≠** Activity |

**Cấm:** gộp sibling screens · invent `TuanKiemController` · ERP.* · `mfeStdUrl` · FilterBar/export · mock/demo hero sample · raw `UIAlert`/`AlertDialog` · start sibling `pending_confirm` · Step 4b / migration · scaffold_new · Activity cuc/hoat-dong · KPI check-in (GAP-TK-CTX-05).

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · proxy catch-all |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN **Patrol** · `be_repo_confirm` · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix · App→Bff only |
| kit | reuse hub kit dual — `LinmTopBar` · `LinmLargeTitle` · `LinmHeroCard` · `LinmPrimaryButton` · `LinmSectionLabel` · `LinmListRow` · `LinmQuickGrid` · `LinmToast` · cite `ui/html-to-native-map.md` · `kit_missing_confirm` **N/A** · **không** `T-KIT-*` |
| scaffold | repos **đã có** — **không** `scaffold_new` · **không** `/mobile-app-architecture` |
| Step 4b | **SKIP** — reuse Live `patrol/sessions` + `start-options` · T-BE **n/a** · **không** `/new-endpoint` / `/database-migration` |
| peer | cite `tuan-duong` · **cấm** overwrite peer analy/task · **≠** Activity |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/ui/prototype/ios/index.html#sc-tuan-kiem` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/ui/prototype/android/index.html#sc-tuan-kiem` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Deep link `/tuan-kiem` · alias `/field/tuan-kiem` → InspectHubPage `#sc-tuan-kiem` / DES-MOB-TK-HUB. Tab Field / Home tile «Tuần kiểm» → this hub. **Mở ca / Thêm ca** → push `tuan-kiem-mo-dot`. Active card → push detail (sibling stub ok). Work tiles (×6) · assigned routes · ended row → toast nhãn hoặc stub sibling · **cấm** invent tab / `mfeStdUrl` · **không** POST trên hub. |
| route_b / route_c | không dùng |

IA: `(auth) → Tab Field · Tuần kiểm = this pack · mo-dot / detail / nhom / viec / so / so-line / ket-ca / diem-tuan / tan-suat = sibling push`.

---

## Live gap → TL assign

| Surface | Gap | TL task |
|---------|-----|---------|
| iOS `#sc-tuan-kiem` / DES-MOB-TK-HUB | new_page hub · zones · live bind | **T-TK-IOS-01..04** pending |
| Android same | dual parity | **T-TK-AND-01..04** pending |
| GET sessions (active+ended) + start-options | BFF+BE live · reuse | **T-BE** **n/a** |
| New BE / migration | **không** | Step 4b **SKIP** |
| Sibling mo-dot / detail / nhom / viec / so / so-line / ket-ca / diem-tuan / tan-suat | `pending_confirm` | **cấm** auto start |

Gaps (carry Design/SA): **GAP-MOB-TK-HUB-01..05** → Dev close · **GAP-TK-CTX-05** ẩn checkInCount.

---

## Tasks

| id | layer | deps | status | skills / `devSlash` | DoD |
|----|-------|------|--------|---------------------|-----|
| T-KIT-TK | kit | design | **n/a** | — | hub kit mapped · `kit_missing_confirm` **N/A** |
| **T-TK-IOS-01** | ios | SA · route_a | pending | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` | Shell `#sc-tuan-kiem` · LargeTitle · zones scaffold · route_a wire |
| **T-TK-IOS-02** | ios | T-TK-IOS-01 | pending | `/agent-dev-ios` | GET `patrol/sessions` (active self · ended day self\|staff · patrolType=Tuần kiểm) · GET `patrol/sessions/start-options` · bind hero/assigned/active/ended · **ẩn** checkInCount · empty live-only `[]` / «—» · **cấm** sample · loading/error toast |
| **T-TK-IOS-03** | ios | T-TK-IOS-02 | pending | `/agent-dev-ios` | needSession / pickSession / multi-active gates · work tiles disabled+toast · GET fail → toast · hub vẫn mở · **cấm** invent queue API · TZ display-local/write-UTC-ISO · XCO forward-only · GPS N/A hub |
| **T-TK-IOS-04** | ios | T-TK-IOS-03 | pending | `/agent-dev-ios` | Nav matrix · sibling toast/stub · dual toast · `implement/ios.md` · xcodegen + xcodebuild dest **iPhone 17 Pro Max** PASS |
| **T-TK-AND-01** | android | SA · route_a | pending | `/agent-dev-android` · `/android-new-screen` · `/dev-android-compose` | Same shell · MainTab/field route · dual kit |
| **T-TK-AND-02** | android | T-TK-AND-01 | pending | `/agent-dev-android` | Same GET×2 + empty live-only · ẩn checkInCount · UiState |
| **T-TK-AND-03** | android | T-TK-AND-02 | pending | `/agent-dev-android` | Same gates + toast · **cấm** invent queue |
| **T-TK-AND-04** | android | T-TK-AND-03 | pending | `/agent-dev-android` | Same nav · `implement/android.md` · `./gradlew :app:assembleDebug` PASS |
| **T-BE-API** | be | — | **n/a** | — | Step 4b **SKIP** · reuse Live patrol APIs |
| **T-BE-MIG** | be | — | **n/a** | — | **không** migration |
| **T-TK-QA-01** | qa | T-TK-IOS-04 · T-TK-AND-04 | pending | `/agent-qa-mobile` | Maestro · store PNG · scenarios · `yarn e2e-qa-mobile` **ok:true** · **chỉ** QA role |

**1 action = 1 feature.** Gaps → Dev: **GAP-MOB-TK-HUB-01..05** · **GAP-TK-CTX-05**.

---

## T-TK-IOS-* — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `#sc-tuan-kiem` · `DES-MOB-TK-HUB` · `inspect-hero` · `btn-open-inspect` · `inspect-assigned-routes` · `inspect-work` · `inspect-active` · `inspect-ended` |
| Pattern | Hub · FormMode=none · **không** POST/PUT/findings trên hub |
| Inventory | pageTitle · inspect-hero · btn-open-inspect · inspect-assigned-routes · inspect-work ×6 · inspect-active · inspect-ended · toast.* |
| API | API-01 GET `patrol/sessions` (active) · API-02 GET `patrol/sessions` (ended day) · API-03 GET `patrol/sessions/start-options` · App→Bff · Bearer · `X-Company-Id` · `X-Timezone` · filter `patrolType=Tuần kiểm` |
| Envelope | `ApiResponse<>` · map → hero/assigned/active/ended · empty=`—` · **ẩn** checkInCount |
| OUT hub | **không** POST · **không** PUT · **không** findings · **cấm** invent TuanKiemController |

### Client contract

| Step | Spec |
|------|------|
| Appear | GET sessions (active+ended) + start-options parallel · hub vẫn mở khi fail |
| Empty/fail | hero fields = **`—`** · list `[]` · toast lỗi · **cấm** demo sample |
| Gates | 0 active → needSession toast on work · multi active → pickSession · idle hero |
| Offline | GET fail → toast · **cấm** invent queue API |
| GPS | N/A hub · không block load |
| Headers | Bearer · XCO forward-only · TZ display-local / write-UTC-ISO |

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max' build
```

Fail → `build_fail_confirm` · **cấm** mark Dev done.

---

## T-TK-AND-* — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | cùng DES / `#sc-tuan-kiem` |
| Pattern | Hub · **không** `AlertDialog` system |
| Likely | `presentation/feature/inspect` / tuan-kiem · MainTab field route |

Cùng T-TK-IOS-01..04 DoD · dual parity · Toast dual.

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android && ./gradlew :app:assembleDebug
```

---

## T-BE-* (Step 4b — SKIP)

| | |
|--|--|
| Scope | Reuse Live GET `api/v1/patrol/sessions` · GET `start-options` via BFF catch-all · **cấm** invent `TuanKiemController` |
| Skill | **không** `/new-endpoint` · **không** `/database-migration` · **không** `/create-bff-api-feature` |
| DoD | **n/a** this pack (no BE delta) |

---

## Navigation / toast matrix (P1)

| Control | Behavior |
|---------|----------|
| Route `/tuan-kiem` · Tab Tuần kiểm · Home tile | show `#sc-tuan-kiem` |
| btn-open-inspect **Mở ca / Thêm ca** | push `tuan-kiem-mo-dot` (sibling stub ok) |
| inspect-assigned-routes row | bind start-options · display only / toast nếu chưa sibling |
| inspect-work tile (×6) | needSession/pickSession gate · else stub sibling (nhom/viec/so/so-line/ket-ca/tan-suat) |
| inspect-active card | push detail (sibling stub ok) |
| inspect-ended row | toast / stub · badge staff\|self |
| Empty / fail | «—» · toast · hub vẫn mở · **ẩn** checkInCount |

---

## Device AC map (PO → Dev)

| AC area | Cover |
|---------|-------|
| Appear / title / zones | T-TK-*-01 |
| Live GET + empty «—» · ẩn check-in KPI | T-TK-*-02 · GAP-TK-CTX-05 |
| Gates needSession/pickSession · GET fail toast | T-TK-*-03 |
| Nav siblings · dual · toast | T-TK-*-04 |
| E2E dual sim+emulator | T-TK-QA-01 only |

---

## Out of scope

- Sibling mo-dot / detail / nhom / viec / so / so-line / ket-ca / diem-tuan / tan-suat (pending_confirm · **cấm** start)
- POST/PUT/findings trên hub
- Invent TuanKiemController · ERP.* · `mfeStdUrl` · FilterBar · Activity gộp
- Demo/sample hero · invent offline queue API · Step 4b / migration · KPI check-in

---

## Handoff → Dev / QA

| Field | Value |
|-------|-------|
| feature / packKind | `tuan-kiem` / **`hub`** |
| route_confirm | **route_a** |
| Tasks | `T-TK-IOS-01..04` · `T-TK-AND-01..04` · `T-BE-*` **n/a** · `T-KIT` **n/a** · `T-TK-QA-01` queued |
| `devSlash` | iOS `/agent-dev-ios` · Android `/agent-dev-android` |
| STATUS | `specs/tuan-kiem/STATUS.md` |
| Next slash | `/agent-dev-ios` + `/agent-dev-android` (**không** chain turn này · roleOnly=team_lead · **GAP-PKT-ROLE-01**) |
| e2eQa | ON queued → `/agent-qa*` only |
| implement paths | `specs/tuan-kiem/implement/ios.md` · `android.md` |

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-tl-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T06:00:00.000Z |
| versionGate | rechecked |
| contentHash | sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8 |
| bffContentHash | sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8 |
| priorDesignHash | sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8 |
| analyHash | sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8 |
