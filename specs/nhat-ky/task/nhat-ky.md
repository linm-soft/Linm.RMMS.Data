# Team lead — Task — nhat-ky (mobile hub · JournalEntryPage)

| Field | Value |
|-------|-------|
| feature | `nhat-ky` |
| title | [Mobile] Sổ nhật ký hub — JournalEntryPage |
| this role | `team_lead` · `/agent-tl-mobile` |
| requestSource | run packet `task_5f51b73a` · `/agent-qldb-workflow-mobile` · roleOnly=`team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`hub`** |
| stack | `native_dual` |
| Feature Kind | **hub** `#sc-nhat-ky` / DES-MOB-NK-HUB · FormMode=**none** · **cấm** Kind A–G web · **cấm** typed CRUD / FilterBar/export |
| route_confirm | **route_a** — BY-URL `/nhat-ky` → JournalEntryPage `#sc-nhat-ky` · boot GET sessions → hit replace `nhat-ky-session` · miss empty + CTA `tuan-duong` · error banner · **cấm** `mfeStdUrl` · **cấm** list/form/POST trên hub |
| autoApprove | **ON** · `route_confirm=route_a` · `2026-11-20T08:15:00.000Z` |
| e2eQa | ON · queued `/agent-qa*` · `yarn e2e-qa-mobile` · **cấm** `mfeStdUrl` · **cấm** TL/Dev e2e · **cấm** `yarn start:std` |
| prior · data_analy | **confirmed** · `handoff/data_analy-compact.md` · `task_d811ff86` · analyHash `sha256:nhat-ky-control-hint-20261120` |
| prior · po | **confirmed** · `handoff/po-compact.md` · `task_5ea424d8` |
| prior · design | **confirmed** · `handoff/design-compact.md` · `task_840e266c` · design_confirm=approve · real_view_parity=v1 · hashSkip |
| prior · sa | **confirmed** · `handoff/sa-compact.md` · `task_465e9bf3` · solution_confirm=approve · be_repo_confirm=rmms · Step 4b **SKIP** · contentHash `sha256:nhat-ky-control-hint-20261120` · bffContentHash `sha256:nhat-ky-bff-20261120` |
| taskId | `task_5f51b73a` |
| updatedAt | `2026-11-20T08:15:00.000Z` |
| thisAction | Hub only · GET×1 resolve · pick first `patrolType=Tuần đường` → replace session · miss empty + CTA · error no fake · **không** journal POST/PUT trên hub |

**Cấm:** gộp sibling screens · invent `NhatKyController` · ERP.* · `mfeStdUrl` · FilterBar/export · typed CRUD · fake session · mock/demo sample · raw `UIAlert`/`AlertDialog` · start sibling `pending_confirm` · Step 4b / migration · scaffold_new · ≠ `cong-viec-nhat-ky` / `rpt-nhat-ky-*`.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · proxy catch-all |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN **Patrol** · `be_repo_confirm` · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix · App→Bff only |
| kit | reuse shell kit dual — `LinmLargeTitle` · `LinmEmpty` · `LinmPrimaryButton` · `LinmToast` / Error banner · cite `ui/html-to-native-map.md` · `kit_missing_confirm` **N/A** · **không** `T-KIT-*` |
| scaffold | repos **đã có** — **không** `scaffold_new` · **không** `/mobile-app-architecture` |
| Step 4b | **SKIP** — reuse Live `patrol/sessions` · T-BE **n/a** · **không** `/new-endpoint` / `/database-migration` |
| peer | cite `web-rmms-cam-journal` · **cấm** overwrite peer · **≠** `cong-viec-nhat-ky` / `rpt-nhat-ky-*` |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/ui/prototype/ios/index.html#sc-nhat-ky` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/ui/prototype/android/index.html#sc-nhat-ky` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Deep link `/nhat-ky` → JournalEntryPage `#sc-nhat-ky` / DES-MOB-NK-HUB / TD-04. Boot: GET `patrol/sessions` (`status=Đang tuần` · `audience=self` · `pageSize=50`) → client pick first `patrolType=Tuần đường`. **Hit** → **replace** navigate `nhat-ky-session` (session id). **Miss** → Empty «Chưa có ca» + PrimaryButton «Về tuần đường» → `tuan-duong`. **Error** → loadError banner · **cấm** fake session · **cấm** list/form/POST trên hub · **cấm** `mfeStdUrl`. |
| route_b / route_c | không dùng |

IA: `(auth) → /nhat-ky hub resolve · hit → nhat-ky-session · miss CTA → tuan-duong · moi/line = sibling từ session only`.

---

## Live gap → TL assign

| Surface | Gap | TL task |
|---------|-----|---------|
| iOS `#sc-nhat-ky` / DES-MOB-NK-HUB | new_page hub · loading/empty/error · resolve | **T-NK-IOS-01..03** pending |
| Android same | dual parity | **T-NK-AND-01..03** pending |
| GET `patrol/sessions` | BFF+BE live · reuse | **T-BE** **n/a** |
| New BE / migration | **không** | Step 4b **SKIP** |
| Sibling `nhat-ky-session` / `moi` / `line` · `tuan-duong`(CTA) | `pending_confirm` | **cấm** auto start |

Gaps (carry Design/SA): **GAP-MOB-NK-HUB-01..06** → Dev close.

---

## Tasks

| id | layer | deps | status | skills / `devSlash` | DoD |
|----|-------|------|--------|---------------------|-----|
| T-KIT-NK | kit | design | **n/a** | — | shell kit mapped · `kit_missing_confirm` **N/A** |
| **T-NK-IOS-01** | ios | SA · route_a | pending | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` | Shell `#sc-nhat-ky` · LargeTitle «Sổ nhật ký» · loading/empty/error zones · route_a wire |
| **T-NK-IOS-02** | ios | T-NK-IOS-01 | pending | `/agent-dev-ios` | GET `patrol/sessions` (Đang tuần · self · pageSize=50) · pick first road · **hit** → replace `nhat-ky-session` · **miss** Empty + CTA `tuan-duong` · **error** banner · **cấm** fake · live-only |
| **T-NK-IOS-03** | ios | T-NK-IOS-02 | pending | `/agent-dev-ios` | Retry(opt) · dual toast · XCO forward-only · TZ n/a hub · `implement/ios.md` · xcodegen + xcodebuild dest **iPhone 17 Pro Max** PASS |
| **T-NK-AND-01** | android | SA · route_a | pending | `/agent-dev-android` · `/android-new-screen` · `/dev-android-compose` | Same shell · MainTab/field route · dual kit |
| **T-NK-AND-02** | android | T-NK-AND-01 | pending | `/agent-dev-android` | Same GET + pick + hit/miss/error · UiState · **cấm** fake |
| **T-NK-AND-03** | android | T-NK-AND-02 | pending | `/agent-dev-android` | Same nav/retry · `implement/android.md` · `./gradlew :app:assembleDebug` PASS |
| **T-BE-API** | be | — | **n/a** | — | Step 4b **SKIP** · reuse Live patrol/sessions |
| **T-BE-MIG** | be | — | **n/a** | — | **không** migration |
| **T-NK-QA-01** | qa | T-NK-IOS-03 · T-NK-AND-03 | pending | `/agent-qa-mobile` | Maestro · store PNG · scenarios · `yarn e2e-qa-mobile` **ok:true** · **chỉ** QA role |

**1 action = 1 feature.** Gaps → Dev: **GAP-MOB-NK-HUB-01..06**.

---

## T-NK-IOS-* — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `#sc-nhat-ky` · `DES-MOB-NK-HUB` · TD-04 · loading · empty · error · hit-redirect |
| Pattern | Hub resolver · FormMode=none · **không** list/form/Modal journal child |
| Inventory | pageTitle · loading · emptyTitle/Body · btnBackPatrol · sessionPick(hidden) · loadError · **OUT** list/form/export |
| API | API-01 GET `patrol/sessions` (`status=Đang tuần` · `audience=self` · `pageSize=50`) · App→Bff · Bearer · `X-Company-Id` · `X-Timezone` |
| Envelope | `ApiResponse<>` · client pick `patrolType=Tuần đường` · hit → replace session · miss empty · error no fake |
| OUT hub | **không** journal POST/PUT · **cấm** invent NhatKyController · **cấm** FilterBar/export |

### Client contract

| Step | Spec |
|------|------|
| Appear | GET sessions · show loading «Đang tải…» |
| Hit | pick first road session → **replace** navigate `nhat-ky-session` (id) |
| Miss | Empty «Chưa có ca» / «Mở ca…» · PrimaryButton «Về tuần đường» → `tuan-duong` |
| Error | loadError «Không tải được ca» · **cấm** fake session · optional retry |
| Offline | error/toast · **cấm** invent queue API · **cấm** sample |
| Headers | Bearer · XCO forward-only · TZ n/a hub display |

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max' build
```

Fail → `build_fail_confirm` · **cấm** mark Dev done.

---

## T-NK-AND-* — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | cùng DES / `#sc-nhat-ky` |
| Pattern | Hub resolver · **không** `AlertDialog` system |
| Likely | `presentation/feature/journal` / nhat-ky · route `/nhat-ky` |

Cùng T-NK-IOS-01..03 DoD · dual parity · Toast dual.

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android && ./gradlew :app:assembleDebug
```

---

## T-BE-* (Step 4b — SKIP)

| | |
|--|--|
| Scope | Reuse Live GET `api/v1/patrol/sessions` via BFF catch-all · **cấm** invent `NhatKyController` |
| Skill | **không** `/new-endpoint` · **không** `/database-migration` · **không** `/create-bff-api-feature` |
| DoD | **n/a** this pack (no BE delta) |

---

## Navigation / toast matrix (P1)

| Control | Behavior |
|---------|----------|
| Route `/nhat-ky` | show `#sc-nhat-ky` · boot resolve |
| sessionPick (hidden) | hit → **replace** `nhat-ky-session` |
| btnBackPatrol | push/replace `tuan-duong` |
| loading | «Đang tải…» during GET |
| empty | «Chưa có ca» + CTA tuần đường |
| loadError | banner · **cấm** fake · retry opt |
| list / form / export / moi / line | **OUT** · siblings only |

---

## Device AC map (PO → Dev)

| AC area | Cover |
|---------|-------|
| Appear / title / loading | T-NK-*-01 · AC-NK shell |
| Live GET + hit redirect | T-NK-*-02 · AC-NK-01.. hit |
| Empty CTA · error no fake | T-NK-*-02 · AC-NK empty/error |
| Retry · dual · implement MD · build | T-NK-*-03 |
| E2E dual sim+emulator | T-NK-QA-01 only |

---

## Out of scope

- Sibling `nhat-ky-session` / `moi` / `line` · journal POST/PUT (pending_confirm · **cấm** start)
- Invent NhatKyController · ERP.* · `mfeStdUrl` · FilterBar · typed CRUD
- Fake session · demo sample · invent offline queue API · Step 4b / migration
- ≠ `cong-viec-nhat-ky` / `rpt-nhat-ky-*` · overwrite peer `web-rmms-cam-journal`

---

## Handoff → Dev / QA

| Field | Value |
|-------|-------|
| feature / packKind | `nhat-ky` / **`hub`** |
| route_confirm | **route_a** |
| Tasks | `T-NK-IOS-01..03` · `T-NK-AND-01..03` · `T-BE-*` **n/a** · `T-KIT` **n/a** · `T-NK-QA-01` queued |
| `devSlash` | iOS `/agent-dev-ios` · Android `/agent-dev-android` |
| STATUS | `specs/nhat-ky/STATUS.md` |
| Next slash | `/agent-dev-ios` + `/agent-dev-android` (**không** chain turn này · roleOnly=team_lead · **GAP-PKT-ROLE-01**) |
| e2e | **chỉ** `/agent-qa-mobile` · **cấm** TL/Dev e2e |
| compact | `handoff/team_lead-compact.md` |
