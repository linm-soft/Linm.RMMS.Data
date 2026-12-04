# Team lead — Task — phat-hien (mobile hub · FindingEntryPage)

| Field | Value |
|-------|-------|
| feature | `phat-hien` |
| title | [Mobile] Phiếu phát hiện hub — FindingEntryPage |
| this role | `team_lead` · `/agent-tl-mobile` |
| requestSource | run packet `task_505abaca` · `/agent-qldb-workflow-mobile` · roleOnly=`team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`hub`** |
| stack | `native_dual` |
| Feature Kind | **hub** `#sc-phat-hien` / DES-MOB-PH-HUB · FormMode=**none** · **cấm** Kind A–G web · **cấm** typed CRUD / FilterBar/export / gộp FIND-* |
| route_confirm | **route_a** — BY-URL `/phat-hien` → FindingEntryPage `#sc-phat-hien` · boot GET sessions → hit **replace** `/phat-hien/:sessionId` · miss Empty + CTA `/tuan-kiem` · guest → login · forward `?status=` to list · **cấm** `mfeStdUrl` · **cấm** in-page list/form/POST trên hub |
| autoApprove | **ON** · `route_confirm=route_a` · `2026-11-20T01:46:00.000Z` |
| e2eQa | ON · queued `/agent-qa*` · `yarn e2e-qa-mobile` · **cấm** `mfeStdUrl` · **cấm** TL/Dev e2e · **cấm** `yarn start:std` |
| prior · data_analy | **confirmed** · `handoff/data_analy-compact.md` · `task_52a881f3` · analyHash `sha256:phat-hien-ctrl-hub-20261120a` |
| prior · po | **confirmed** · `handoff/po-compact.md` · `task_3eeece0b` |
| prior · design | **confirmed** · `handoff/design-compact.md` · `task_87d9f102` · design_confirm=approve · real_view_parity=v1 · hashSkip · contentHash `sha256:phat-hien-des-hub-20261120a` |
| prior · sa | **confirmed** · `handoff/sa-compact.md` · `task_f42fc010` · solution_confirm=approve · be_repo_confirm=rmms · Step 4b **SKIP** · contentHash `sha256:phat-hien-sa-hub-20261120a` · bffContentHash `sha256:phat-hien-bff-hub-20261120a` |
| taskId | `task_505abaca` |
| updatedAt | `2026-11-20T01:46:00.000Z` |
| thisAction | Hub only · GET×1 resolve · filter `patrolType=Tuần kiểm` · first match → replace session · miss empty + CTA tuan-kiem · guest login · error no fake · **không** findings CRUD/journal/session write trên hub |

**Cấm:** gộp sibling screens · invent `PhatHienController` · ERP.* · `mfeStdUrl` · FilterBar/export · typed CRUD / gộp FIND-* · fake session · mock/demo sample · raw `UIAlert`/`AlertDialog` · hardcode sessionId · start sibling `pending_confirm` · Step 4b / migration · scaffold_new · App→RMMS trực tiếp.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · proxy catch-all |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN **Patrol** · `be_repo_confirm` · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix · App→Bff only |
| kit | reuse hub kit dual — `LinmLargeTitle` · `LinmEmpty` · `LinmPrimaryButton` · `LinmToast` / Error · cite `ui/html-to-native-map.md` · cite peer `tuan-kiem` · `kit_missing_confirm` **N/A** · **không** `T-KIT-*` |
| scaffold | repos **đã có** — **không** `scaffold_new` · **không** `/mobile-app-architecture` |
| Step 4b | **SKIP** — reuse Live `patrol/sessions` · T-BE **n/a** · **không** `/new-endpoint` / `/database-migration` |
| peer | cite `tuan-kiem` · `web-rmms-cam-finding` · **cấm** overwrite peer |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/ui/prototype/ios/index.html#sc-phat-hien` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/ui/prototype/android/index.html#sc-phat-hien` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Deep link `/phat-hien` → FindingEntryPage `#sc-phat-hien` / DES-MOB-PH-HUB / TK-02. Home/Field entry · guest → login. Boot: GET `patrol/sessions` (`status=Đang tuần` · `audience=self` · `page=1` · `pageSize=50`) → client filter `patrolType=Tuần kiểm` · first match. **Hit** → **replace** `/phat-hien/:sessionId` (peer `phat-hien-session`). **Miss** → Empty «Chưa có đợt» + hint «mở đợt tuần kiểm» · PrimaryButton «Về tuần kiểm» → `/tuan-kiem`. **Error** → errorText toast/inline · **cấm** fake session. Forward `?status=` to list. **Cấm** in-page list/form/findings CRUD · **cấm** `mfeStdUrl`. |
| route_b / route_c | không dùng |

IA: `(auth|guest→login) → /phat-hien hub resolve · hit → phat-hien-session · miss CTA → tuan-kiem · moi/review/sua/detail = sibling từ session only`.

---

## Live gap → TL assign

| Surface | Gap | TL task |
|---------|-----|---------|
| iOS `#sc-phat-hien` / DES-MOB-PH-HUB | new_page hub · loading/empty/error/guest · resolve | **T-PH-IOS-01..03** pending |
| Android same | dual parity | **T-PH-AND-01..03** pending |
| GET `patrol/sessions` | BFF+BE live · reuse | **T-BE** **n/a** |
| New BE / migration | **không** | Step 4b **SKIP** |
| Sibling `phat-hien-session` / `moi` / `review` / `sua` / `detail` · `tuan-kiem`(CTA) | `pending_confirm` | **cấm** auto start |

Gaps (carry Design/SA): **GAP-MOB-PH-NAV/SCR/API/ACT/KIT-01** → Dev close.

---

## Tasks

| id | layer | deps | status | skills / `devSlash` | DoD |
|----|-------|------|--------|---------------------|-----|
| T-KIT-PH | kit | design | **n/a** | — | hub kit mapped · `kit_missing_confirm` **N/A** |
| **T-PH-IOS-01** | ios | SA · route_a | pending | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` | Shell `#sc-phat-hien` · LargeTitle «Phiếu phát hiện» · loading/empty/error/guest zones · route_a wire · Home/Field entry |
| **T-PH-IOS-02** | ios | T-PH-IOS-01 | pending | `/agent-dev-ios` | GET `patrol/sessions` (Đang tuần · self · page=1 · pageSize=50) · filter Tuần kiểm · **hit** → replace `/phat-hien/:sessionId` · **miss** Empty + CTA `/tuan-kiem` · **guest** → login · **error** toast/inline · **cấm** fake/hardcode · live-only · forward `?status=` |
| **T-PH-IOS-03** | ios | T-PH-IOS-02 | pending | `/agent-dev-ios` | Retry(opt) · dual toast · XCO forward-only · TZ n/a hub · GPS N/A · `implement/ios.md` · xcodegen + xcodebuild dest **iPhone 17 Pro Max** PASS |
| **T-PH-AND-01** | android | SA · route_a | pending | `/agent-dev-android` · `/android-new-screen` · `/dev-android-compose` | Same shell · MainTab/field route · dual kit |
| **T-PH-AND-02** | android | T-PH-AND-01 | pending | `/agent-dev-android` | Same GET + filter + hit/miss/guest/error · UiState · **cấm** fake |
| **T-PH-AND-03** | android | T-PH-AND-02 | pending | `/agent-dev-android` | Same nav/retry · `implement/android.md` · `./gradlew :app:assembleDebug` PASS |
| **T-BE-API** | be | — | **n/a** | — | Step 4b **SKIP** · reuse Live patrol/sessions |
| **T-BE-MIG** | be | — | **n/a** | — | **không** migration |
| **T-PH-QA-01** | qa | T-PH-IOS-03 · T-PH-AND-03 | pending | `/agent-qa-mobile` | Maestro · store PNG · scenarios · `yarn e2e-qa-mobile` **ok:true** · **chỉ** QA role |

**1 action = 1 feature.** Gaps → Dev: **GAP-MOB-PH-NAV/SCR/API/ACT/KIT-01**.

---

## T-PH-IOS-* — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `#sc-phat-hien` · `DES-MOB-PH-HUB` · TK-02 · loading · empty · error · guest · resolve |
| Pattern | Hub resolver · FormMode=none · **không** list/form/Modal findings child |
| Inventory | pageTitle · loading · emptyTitle+hint · btnToInspect · errorText · resolve.sessionId · guestLogin · **OUT** list/form/export/findings CRUD |
| API | API-01 GET `patrol/sessions` (`status=Đang tuần` · `audience=self` · `page=1` · `pageSize=50`) · App→Bff · Bearer · `X-Company-Id` · `X-Timezone` |
| Envelope | `ApiResponse<>` · client filter `patrolType=Tuần kiểm` · first match → replace session · miss empty · error no fake |
| OUT hub | **không** findings CRUD · journal · session write · **cấm** invent PhatHienController · **cấm** FilterBar/export |

### Client contract

| Step | Spec |
|------|------|
| Appear | auth check · guest → login CTA · else GET sessions · loading «Đang tải…» |
| Hit | first inspect active (`patrolType=Tuần kiểm`) → **replace** `/phat-hien/:sessionId` |
| Miss | Empty «Chưa có đợt» + hint mở đợt · PrimaryButton «Về tuần kiểm» → `/tuan-kiem` |
| Error | errorText toast/inline · **cấm** fake session · optional retry |
| Query | forward `?status=` to list (child session) |
| Offline | error/toast · **cấm** invent queue API · **cấm** sample |
| Headers | Bearer · XCO forward-only · TZ n/a hub · GPS N/A hub |

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max' build
```

Fail → `build_fail_confirm` · **cấm** mark Dev done.

---

## T-PH-AND-* — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | cùng DES / `#sc-phat-hien` |
| Pattern | Hub resolver · **không** `AlertDialog` system |
| Likely | `presentation/feature/finding` / phat-hien · route `/phat-hien` |

Cùng T-PH-IOS-01..03 DoD · dual parity · Toast dual.

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android && ./gradlew :app:assembleDebug
```

---

## T-BE-* (Step 4b — SKIP)

| | |
|--|--|
| Scope | Reuse Live GET `api/v1/patrol/sessions` via BFF catch-all · **cấm** invent `PhatHienController` |
| Skill | **không** `/new-endpoint` · **không** `/database-migration` · **không** `/create-bff-api-feature` |
| DoD | **n/a** this pack (no BE delta) |

---

## Navigation / toast matrix (P1)

| Control | Behavior |
|---------|----------|
| Route `/phat-hien` | show `#sc-phat-hien` · boot resolve (or guest) |
| guestLogin | !auth → PrimaryButton «Đăng nhập» → login |
| resolve.sessionId | hit → **replace** `/phat-hien/:sessionId` |
| btnToInspect | push/replace `/tuan-kiem` |
| loading | «Đang tải…» during GET |
| empty | «Chưa có đợt» + CTA tuần kiểm |
| errorText | toast/inline · **cấm** fake · retry opt |
| list / form / findings CRUD / moi / review / sua / detail | **OUT** · siblings only |

---

## Device AC map (PO → Dev)

| AC area | Cover |
|---------|-------|
| Appear / title / loading / guest | T-PH-*-01 · AC shell |
| Live GET + hit redirect · no hardcode | T-PH-*-02 |
| Empty CTA · error no fake | T-PH-*-02 |
| Retry · dual · implement MD · build | T-PH-*-03 |
| E2E dual sim+emulator | T-PH-QA-01 only |

---

## Out of scope

- Sibling `phat-hien-session` / `moi` / `review` / `sua` / `detail` · findings CRUD (pending_confirm · **cấm** start)
- Invent PhatHienController · ERP.* · `mfeStdUrl` · FilterBar · typed CRUD / gộp FIND-*
- Fake session · hardcode sessionId · demo sample · invent offline queue API · Step 4b / migration
- Overwrite peer `tuan-kiem` / `web-rmms-cam-finding`

---

## Handoff → Dev / QA

| Field | Value |
|-------|-------|
| feature / packKind | `phat-hien` / **`hub`** |
| route_confirm | **route_a** |
| Tasks | `T-PH-IOS-01..03` · `T-PH-AND-01..03` · `T-BE-*` **n/a** · `T-KIT` **n/a** · `T-PH-QA-01` queued |
| `devSlash` | iOS `/agent-dev-ios` · Android `/agent-dev-android` |
| STATUS | `specs/phat-hien/STATUS.md` |
| Next slash | `/agent-dev-ios` + `/agent-dev-android` (**không** chain turn này · roleOnly=team_lead · **GAP-PKT-ROLE-01**) |
| e2e | **chỉ** `/agent-qa-mobile` · **cấm** TL/Dev e2e |
| compact | `handoff/team_lead-compact.md` |

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-tl-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T01:46:00.000Z |
| versionGate | rechecked |
| contentHash | sha256:phat-hien-sa-hub-20261120a |
| bffContentHash | sha256:phat-hien-bff-hub-20261120a |
| priorDesignHash | sha256:phat-hien-des-hub-20261120a |
| analyHash | sha256:phat-hien-ctrl-hub-20261120a |
