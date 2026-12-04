# Team lead — Task — dot-tuan (mobile hub · WaveDHubPage · Kết ca)

| Field | Value |
|-------|-------|
| feature | `dot-tuan` |
| title | [Mobile] Đốt tuần / Kết ca hub — WaveDHubPage |
| this role | `team_lead` · `/agent-tl-mobile` |
| requestSource | run packet `task_5735e57a` · `/agent-qldb-workflow-mobile` · roleOnly=`team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`hub`** |
| stack | `native_dual` |
| Feature Kind | **hub** `#sc-dot-tuan` / DES-MOB-DT-HUB · FormMode=**none** · WaveDHubPage · **cấm** Kind A–G web · **cấm** typed CRUD / FilterBar/export |
| route_confirm | **route_a** — BY-URL `/dot-tuan` → WaveDHubPage `#sc-dot-tuan` · entry từ `tuan-duong` · Back → `tuan-duong` · btnClose → `tuan-duong-ket-ca` · btnPetitions → `kien-nghi` · btnInspect → `tuan-kiem` · **cấm** `mfeStdUrl` · **cấm** invent tab |
| autoApprove | **ON** · `route_confirm=route_a` · `2026-11-20T03:09:19.000Z` |
| e2eQa | ON · queued `/agent-qa*` · `yarn e2e-qa-mobile` · **cấm** `mfeStdUrl` · **cấm** TL/Dev e2e · **cấm** `yarn start:std` |
| prior · data_analy | **confirmed** · `handoff/data_analy-compact.md` · `task_855c7752` · analyHash `sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14` |
| prior · po | **confirmed** · `handoff/po-compact.md` · `task_c78d2426` |
| prior · design | **confirmed** · `handoff/design-compact.md` · `task_210366c2` · design_confirm=approve · real_view_parity=v1 · hashSkip · designHash `sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14` |
| prior · sa | **confirmed** · `handoff/sa-compact.md` · `task_daafadf6` · solution_confirm=approve · be_repo_confirm=rmms · Step 4b **SKIP** · contentHash `sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14` · bffHash `sha256:1bdf5c1c113076281d7678659dd908e330511e0cb991af3b5e0f8d985c70ab74` |
| taskId | `task_5735e57a` |
| updatedAt | `2026-11-20T03:09:19.000Z` |
| thisAction | Hub RO only · GET sessions active self · client filter Tuần đường · card RO · CTA push siblings · **không** PUT/POST trên hub · cite peer `tuan-duong` · **cấm** overwrite peer · **≠** Activity |

**Cấm:** gộp sibling screens · invent `DotTuanController` · ERP.* · `mfeStdUrl` · FilterBar/export · mock/demo session · raw `UIAlert`/`AlertDialog` · start sibling `pending_confirm` · Step 4b / migration · scaffold_new · Activity cuc/hoat-dong · PUT/POST/petitions trên hub.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · proxy catch-all |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN **Patrol** · `be_repo_confirm` · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix · App→Bff only |
| kit | reuse hub kit dual — NavTitle · Status/Banner/Empty · Text/Chip RO · PrimaryButton · SecondaryButton · Toast · cite `ui/html-to-native-map.md` · `kit_missing_confirm` **N/A** · **không** `T-KIT-*` · cite peer `tuan-duong` · WaveDHub |
| scaffold | repos **đã có** — **không** `scaffold_new` · **không** `/mobile-app-architecture` |
| Step 4b | **SKIP** — reuse Live `GET patrol/sessions` · T-BE **n/a** · **không** `/new-endpoint` / `/database-migration` |
| peer | cite `tuan-duong` · web-rmms-mobile-d · **cấm** overwrite peer analy/task · **≠** Activity |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/ui/prototype/ios/index.html#sc-dot-tuan` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/ui/prototype/android/index.html#sc-dot-tuan` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Deep link `/dot-tuan` → WaveDHubPage `#sc-dot-tuan` / DES-MOB-DT-HUB. Entry từ hub `tuan-duong`. NavTitle «Kết ca» · Back → `tuan-duong`. Active session card RO (code/status/route/chainage). **btnClose** → push `tuan-duong-ket-ca`. **btnPetitions** → push `kien-nghi`. **btnInspect** → push `tuan-kiem`. Empty/loading/error live · toast.loadFail · **cấm** invent tab / `mfeStdUrl` · **cấm** PUT/POST trên hub. |
| route_b / route_c | không dùng |

IA: `(auth) → tuan-duong → /dot-tuan = this pack · ket-ca / kien-nghi / tuan-kiem = sibling push`.

---

## Live gap → TL assign

| Surface | Gap | TL task |
|---------|-----|---------|
| iOS `#sc-dot-tuan` / DES-MOB-DT-HUB | new_page hub · zones · live bind | **T-DT-IOS-01..03** pending |
| Android same | dual parity | **T-DT-AND-01..03** pending |
| GET patrol/sessions (active self · filter road) | BFF+BE live · reuse | **T-BE** **n/a** |
| New BE / migration | **không** | Step 4b **SKIP** |
| Sibling tuan-duong-ket-ca / kien-nghi / kien-nghi-moi / kien-nghi-detail / tuan-kiem | `pending_confirm` | **cấm** auto start |

Gaps (carry Design): **GAP-MOB-DT-HUB-01..05** · **GAP-MOB-DT-PEER-01** → Dev close.

---

## Tasks

| id | layer | deps | status | skills / `devSlash` | DoD |
|----|-------|------|--------|---------------------|-----|
| T-KIT-DT | kit | design | **n/a** | — | hub kit mapped · `kit_missing_confirm` **N/A** |
| **T-DT-IOS-01** | ios | SA · route_a | pending | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` | Shell `#sc-dot-tuan` · NavTitle «Kết ca» · zones scaffold · Back→tuan-duong · route_a wire |
| **T-DT-IOS-02** | ios | T-DT-IOS-01 | pending | `/agent-dev-ios` | GET `patrol/sessions` status=Đang tuần audience=self pageSize=50 · client filter Tuần đường · bind card.* RO · empty/loading/error live · toast.loadFail · **cấm** mock session · **cấm** alert |
| **T-DT-IOS-03** | ios | T-DT-IOS-02 | pending | `/agent-dev-ios` | Nav matrix · btnClose→ket-ca · btnPetitions→kien-nghi · btnInspect→tuan-kiem · dual toast · `implement/ios.md` · xcodegen + xcodebuild dest **iPhone 17 Pro Max** PASS |
| **T-DT-AND-01** | android | SA · route_a | pending | `/agent-dev-android` · `/android-new-screen` · `/dev-android-compose` | Same shell · route `/dot-tuan` · dual kit |
| **T-DT-AND-02** | android | T-DT-AND-01 | pending | `/agent-dev-android` | Same GET + filter + card RO · UiState · empty live-only |
| **T-DT-AND-03** | android | T-DT-AND-02 | pending | `/agent-dev-android` | Same nav CTAs · `implement/android.md` · `./gradlew :app:assembleDebug` PASS |
| **T-BE-API** | be | — | **n/a** | — | Step 4b **SKIP** · reuse Live patrol sessions |
| **T-BE-MIG** | be | — | **n/a** | — | **không** migration |
| **T-DT-QA-01** | qa | T-DT-IOS-03 · T-DT-AND-03 | pending | `/agent-qa-mobile` | Maestro · store PNG · scenarios · `yarn e2e-qa-mobile` **ok:true** · **chỉ** QA role |

**1 action = 1 feature.** Gaps → Dev: **GAP-MOB-DT-HUB-01..05**.

---

## T-DT-IOS-* — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `#sc-dot-tuan` · `DES-MOB-DT-HUB` · `card.*` · `btnClose` · `btnPetitions` · `btnInspect` · loading/error/empty · `toast.loadFail` |
| Pattern | Hub RO · FormMode=none · WaveDHubPage · **không** Modal/Sheet child CRUD |
| Inventory | pageTitle · loading/error/empty · card.code/status/route/chainage · btnClose · btnPetitions · btnInspect · toast.loadFail |
| API | API-01 GET `patrol/sessions` (status=Đang tuần · audience=self · pageSize=50) · client filter Tuần đường · App→Bff · Bearer · `X-Company-Id` · `X-Timezone` |
| Envelope | `ApiResponse<>` · map → PatrolSessionDto card RO · empty=`[]` + Empty state |
| OUT hub | **không** PUT/POST · **không** petitions API trên hub · **cấm** invent DotTuanController |

### Client contract

| Step | Spec |
|------|------|
| Appear | GET sessions · filter road · bind card RO · hub vẫn mở khi fail |
| Empty | Empty state live · **cấm** fake session card |
| Fail | toast.loadFail «Không tải ca» · **cấm** UIAlert |
| Offline | toast.loadFail · **cấm** invent queue API · GPS N/A hub |
| Headers | Bearer · XCO forward-only · TZ display-local / write-UTC-ISO |

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max' build
```

Fail → `build_fail_confirm` · **cấm** mark Dev done.

---

## T-DT-AND-* — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | cùng DES / `#sc-dot-tuan` |
| Pattern | Hub RO · **không** `AlertDialog` system |
| Likely | `presentation/feature/dot-tuan` / waved · route `/dot-tuan` |

Cùng T-DT-IOS-01..03 DoD · dual parity · Toast dual.

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android && ./gradlew :app:assembleDebug
```

---

## T-BE-* (Step 4b — SKIP)

| | |
|--|--|
| Scope | Reuse Live GET `api/v1/patrol/sessions` via BFF catch-all · **cấm** invent `DotTuanController` |
| Skill | **không** `/new-endpoint` · **không** `/database-migration` · **không** `/create-bff-api-feature` |
| DoD | **n/a** this pack (no BE delta) |

---

## Navigation / toast matrix (P1)

| Control | Behavior |
|---------|----------|
| Route `/dot-tuan` · entry từ tuan-duong | show `#sc-dot-tuan` |
| Back / NavTitle | → `tuan-duong` |
| btnClose «Kết ca / bàn giao / tạm dừng» | push `tuan-duong-ket-ca` (sibling stub ok) |
| btnPetitions «Sổ kiến nghị» | push `kien-nghi` (sibling stub ok) |
| btnInspect «Tuần kiểm…» | push `tuan-kiem` (sibling stub ok) |
| Empty / fail | Empty · toast.loadFail · hub vẫn mở · **cấm** mock |

---

## Device AC map (PO → Dev)

| AC area | Cover |
|---------|-------|
| Appear / title / Back | T-DT-*-01 |
| Live GET + card RO + empty/fail | T-DT-*-02 · GAP-MOB-DT-HUB empty |
| Nav CTAs siblings · dual · toast | T-DT-*-03 |
| E2E dual sim+emulator | T-DT-QA-01 only |

---

## Out of scope

- Sibling tuan-duong-ket-ca / kien-nghi / kien-nghi-moi / kien-nghi-detail / tuan-kiem (pending_confirm · **cấm** start)
- PUT/POST / petitions API trên hub
- Invent DotTuanController · ERP.* · `mfeStdUrl` · FilterBar · Activity gộp
- Demo/sample session · invent offline queue API · Step 4b / migration · GPS on hub

---

## Handoff → Dev / QA

| Field | Value |
|-------|-------|
| feature / packKind | `dot-tuan` / **`hub`** |
| route_confirm | **route_a** |
| Tasks | `T-DT-IOS-01..03` · `T-DT-AND-01..03` · `T-BE-*` **n/a** · `T-KIT` **n/a** · `T-DT-QA-01` queued |
| `devSlash` | iOS `/agent-dev-ios` · Android `/agent-dev-android` |
| STATUS | `specs/dot-tuan/STATUS.md` |
| Next slash | `/agent-dev-ios` + `/agent-dev-android` (**không** chain turn này · roleOnly=team_lead · **GAP-PKT-ROLE-01**) |
| e2e | **chỉ** `/agent-qa-mobile` · **cấm** TL/Dev e2e |
| compact | `handoff/team_lead-compact.md` |

### Sibling enqueue (STATUS notes only · **cấm** auto-start)

`tuan-duong-ket-ca` · `kien-nghi` · `kien-nghi-moi` · `kien-nghi-detail` · `tuan-kiem` = **pending_confirm**
