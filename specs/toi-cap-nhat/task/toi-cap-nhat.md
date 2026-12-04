# Team lead — Task — toi-cap-nhat (Cập nhật thông tin · ME-INFO)

| Field | Value |
|-------|-------|
| feature | `toi-cap-nhat` |
| title | [Mobile] [Tôi] → Cập nhật thông tin |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | **confirmed** |
| changeScope | `new_page` |
| packKind | **`sheet`** (PO + Design + SA confirm · form contact 3 field + dual PUT · surface ME-INFO `#infoSheet`) |
| stack | `native_dual` |
| Feature Kind | **sheet** · `DES-MOB-INFO` · S-TCN-01 · **cấm** typed CRUD · ERP.* · `mfeStdUrl` · invent `api/v1/cap-nhat` |
| thisAction | **Cập nhật thông tin** ME-INFO only · entry `toi` `#meInfo` · GET hydrate · dual PUT Auth+RMMS (404 OK) · dirty leave · **cấm** gộp `me-profile` / password / avatar |
| route_confirm | **route_a** (autoApprove=ON) · `toi` `#meInfo` → push ME-INFO · Back → `toi` · dirty → leaveModal · pack `tabs: none` · shell Tab 5 **giữ** · tab **`toi`/`me`** active · **cấm** deep-link web / `mfeStdUrl` |
| ios_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · **reuse** |
| android_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · **reuse** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · Auth + integration me/profile **live** · **cấm** CapNhatController |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · via BFF · **cấm ERP.*** · Step 4b **Skip** |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `task_2f1dd86c` · `solution_confirm=approve` · contentHash `sha256:tcn-sa-sol-20261119a` |
| prior · design | **confirmed** · `ui/design.md` · dual proto · `design_confirm=approve` · contentHashPrior `sha256:tcn-control-20261119a` |
| prior · po | **confirmed** · `po/requirement.md` · `task_274e9ff6` |
| prior · data_analy | **confirmed** · `_data-analy/toi-cap-nhat-*` · `task_550397d8` |
| autoApprove | **ON** |
| e2eQa | ON · queued `/agent-qa*` · **cấm** e2e / `yarn start:std` / `yarn build` ở role TL |
| taskId | `task_7e8c6c15` |
| updatedAt | `2026-11-19T17:50:00.000Z` |

**Cấm:** overwrite peer `me-profile` · invent CapNhat API / admin `users/{id}` · password · sessions · avatar · export/filter/map · ERP.* · system UIAlert/AlertDialog · `mfeStdUrl` · gộp iOS+Android 1 task id · Step 4b / migration / e2e / `yarn build` ở TL · implement native Write ở TL.

---

## AskQuestion gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · reuse · OK |
| `android_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · reuse · OK |
| `be_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · via BFF · **cấm ERP.*** |
| `route_confirm` | **route_a** — owner `toi-cap-nhat` · entry `toi` `#meInfo` · URL `/toi/cap-nhat` · không tab mới |
| `kit_missing_confirm` | **implement_kit** — LinmTextField · LinmPrimaryButton · confirm · LinmToast dual (**đã map** Design · **không** `T-KIT-*`) |
| `T-BE-*` | **n/a** — Auth profile + RMMS me/profile **live** · Step 4b **Skip** |
| `T-BFF-*` | **reuse** — endpoints live · **cấm** CapNhatController |
| `version_mismatch_action` | **recheck_new** — skill/workflow/rules `2026.11.18.1` · prior hashes khớp |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Có phiên → Tab · `toi` → `#meInfo` → **push** ME-INFO `#infoSheet` `DES-MOB-INFO` S-TCN-01. Appear = GET `auth/profile` hydrate. Primary **Lưu thông tin** = dual PUT. Success toast → navigate `/toi` **replace**. Back dirty → leaveModal. Pack `tabs: none` · shell Tab **giữ**. |
| route_b / route_c | — không dùng |

IA lock:

```
toi (#toi) · #meInfo → ME-INFO #infoSheet ← this pack
ME-INFO → GET/PUT auth/profile · PUT integration/users/me/profile (404 OK) · back = toi
peer me-profile — không overwrite
Tab shell giữ · pack tabs: none
```

AskQuestion (autoApprove=ON): `ios_repo_confirm` · `android_repo_confirm` · `be_repo_confirm` · `route_confirm=route_a` · `kit_missing_confirm=implement_kit` · `version_mismatch_action=recheck_new` · `2026-11-19T17:50:00.000Z`.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1` |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| API P1 | `GET auth/profile` · `PUT auth/profile` · `PUT integration/users/me/profile` (404 OK) |
| kit | LinmTextField ×3 · LinmPrimaryButton · Confirm · LinmToast · LinmTopBar · cite `ui/html-to-native-map.md` |
| entry | `reuse=toi` `#meInfo` · **cấm** reimplement hub |
| scaffold | repos **đã có** — **không** `/mobile-app-architecture` trước Dev |
| Step 4b | **Skip** — endpoints **DONE** |

---

## Live gap (TL · cite SA)

| Surface | Live | TL task |
|---------|------|---------|
| iOS ME-INFO | **DELTA** — NEW screen CapNhatThongTin / Features | **T-TCN-IOS-01..03** |
| Android ME-INFO | **DELTA** — NEW fragment/compose parity | **T-TCN-AND-01..03** |
| GET/PUT `auth/profile` | BFF **live** (peer me-profile may ship UpdateProfile) | **reuse** · bind phoneNumber |
| PUT `integration/users/me/profile` | BFF **live** · 404 OK | **reuse** · bind `phone` |
| Entry `toi` `#meInfo` | wire → push ME-INFO | entry trong T-*-01 |
| New BE / BFF controller | **không** | **T-BE / T-BFF = n/a · reuse** |
| Peer `me-profile` | separate form | **PEER-01** · **cấm** overwrite |
| Kit TextField/Primary/Confirm/Toast | dual map | **reuse** · **không** T-KIT-* |

---

## Tasks (1 action = 1 feature)

| id | layer | deps | status | skills | DoD |
|----|-------|------|--------|--------|-----|
| T-KIT-TCN | kit | — | **n/a** | — | kit_missing=implement_kit · đã map · **không** giao Dev kit |
| **T-TCN-IOS-01** | ios | route_a · SA · Design | **pending** | `/agent-dev-ios` · `/ios-new-screen` | ME-INFO form + TopBar + entry `#meInfo` + GET hydrate + VAL-01/02 · KIT-01 · ghi `implement/ios.md` |
| **T-TCN-IOS-02** | ios | T-TCN-IOS-01 | **pending** | `/agent-dev-ios` | dual PUT Auth hard + RMMS 404 OK · busy «Đang lưu…» · toastOk → `/toi` replace · OFF-01 · formError |
| **T-TCN-IOS-03** | ios | T-TCN-IOS-01 | **pending** | `/agent-dev-ios` | dirty leave confirm DES copy · **cấm** UIAlert · Ở lại / Rời đi |
| **T-TCN-AND-01** | android | route_a · SA · Design | **pending** | `/agent-dev-android` · `/android-new-screen` | parity form + GET + VAL + KIT · entry `#meInfo` · ghi `implement/android.md` |
| **T-TCN-AND-02** | android | T-TCN-AND-01 | **pending** | `/agent-dev-android` | dual PUT + toast + nav + OFF-01 parity |
| **T-TCN-AND-03** | android | T-TCN-AND-01 | **pending** | `/agent-dev-android` | dirty leave confirm parity · **cấm** AlertDialog system |
| **T-BE-API** | be | — | **n/a** | — | Step 4b **Skip** · **cấm** invent |
| **T-BE-MIG** | be | — | **n/a** | — | **cấm** migration |
| **T-BFF-01** | bff | — | **reuse** | — | Auth + integration me/profile **live** · **cấm** CapNhatController |
| **T-TCN-QA-01** | qa | Dev dual PASS | **pending** | `/agent-qa-mobile` | Maestro dual · AC all · store `qa/store/toi-cap-nhat` · **chỉ** `/agent-qa*` |

**Serial Dev:** `/agent-dev-ios` (T-TCN-IOS-01→03 cùng turn OK) → `/agent-dev-android` (T-TCN-AND-01→03) · **cấm** 1 task id gộp hai nền · **cấm** e2e ở Dev trừ khi queue QA.

---

## Source map (cite live paths)

### T-TCN-IOS-01..03

| Area | Path |
|------|------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| Feature UI (NEW) | `Presentation/Features/CapNhatThongTin/*` (hoặc `ToiCapNhat`) — screen · 3 TextField · primary · toast · leave · **cấm** WebView HTML |
| Entry wire | `toi` hub `#meInfo` → push ME-INFO · **cấm** overwrite MeProfile |
| API | reuse AuthRepository GET/PUT `auth/profile` · add/reuse PUT `integration/users/me/profile` · Auth `phoneNumber` · RMMS `phone` |
| State | fullName* · phone · email · dirty · busy · toast · leaveConfirm · formError |
| Copy | title **Cập nhật thông tin** · btn **Lưu thông tin** · leave DES · toastOk / formError |
| kit | cite `ui/html-to-native-map.md` · frame 430 |
| ssot.zones | `DES-MOB-INFO` · `#infoSheet` · S-TCN-01 |
| DoD build | `xcodegen` + `xcodebuild` dest sim 6.9" PASS · **chỉ** Dev |

### T-TCN-AND-01..03

| Area | Path |
|------|------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| Feature UI (NEW) | `presentation/feature/capnhatthongtin/*` — Compose parity |
| Entry | `toi` `#meInfo` → navigate ME-INFO |
| API | Retrofit same 3 paths · phone bind parity |
| DI | Hilt |
| DoD build | `./gradlew :app:assembleDebug` PASS · **chỉ** Dev |

### T-BE / T-BFF

| id | Decision |
|----|----------|
| T-BE-API | **n/a** |
| T-BE-MIG | **n/a** |
| T-BFF-01 | **reuse** |
| Step 4b | **Skip** |

---

## DoD / AC (cite PO + SA)

| AC | Rule |
|----|------|
| NAV-01 | Entry `toi` `#meInfo` → ME-INFO |
| GET-01 | Hydrate fullName / phone / email từ GET `auth/profile` |
| VAL-01 | fullName required (trim) |
| VAL-02 | email optional · nếu set phải chứa `@` |
| PUT-01 | PUT `auth/profile` `{ fullName, phoneNumber, email }` · hard fail → formError |
| PUT-02 | PUT `integration/users/me/profile` `{ fullName, phone, email }` · **404 OK** |
| PUT-03 | dual ok → toastOk → `/toi` replace · busy «Đang lưu…» |
| LEAVE-01/02 | dirty back → confirm «Rời khỏi trang?» / «Thay đổi chưa lưu sẽ bị mất.» · Ở lại / Rời đi · **cấm** UIAlert |
| PEER-01 | **không** overwrite `me-profile` |
| OFF-01 | offline → block save + formError · **cấm** local mutate queue |
| KIT-01 | LinmTextField · LinmPrimaryButton · confirm · LinmToast |
| GPS | **N/A** |

**OUT:** invent `api/v1/cap-nhat` · `users/{id}` · password · sessions · avatar · export/filter/map · ERP.* · typed CRUD · `mfeStdUrl`.

### Inventory (slim)

| id | label | controlHint |
|----|-------|-------------|
| pageTitle | Cập nhật thông tin | TopBar |
| fullName | Họ tên | TextField * |
| phone | Điện thoại | TextField |
| email | Email | TextField |
| btnSave | Lưu thông tin | PrimaryButton |
| toastOk / formError | Đã cập nhật… / Không cập nhật… | Toast / error |
| leaveModal | dirty discard | Confirm |
| navBack | back | TopBar |

---

## Dev handoff

| Field | Value |
|-------|-------|
| next | `/agent-dev-ios` rồi `/agent-dev-android` |
| implement | `implement/ios.md` · `implement/android.md` |
| e2eQa | queued → `/agent-qa-mobile` · **T-TCN-QA-01** |
| prototype | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` (path only) |
| compact | `handoff/team_lead-compact.md` |

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-tl-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T17:50:00.000Z |
| versionGate | ok |
| contentHash | sha256:tcn-tl-task-20261119a |
| priorSaHash | sha256:tcn-sa-sol-20261119a |
| priorDesignHash | sha256:tcn-control-20261119a |
| status | confirmed |
| taskId | task_7e8c6c15 |
| changeScope | new_page |
