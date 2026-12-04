# Team lead — Task — cham-cong-day (mobile list · Chi tiết ngày công)

| Field | Value |
|-------|-------|
| feature | `cham-cong-day` |
| title | [Mobile] Chi tiết ngày công |
| this role | `team_lead` · `/agent-tl-mobile` |
| requestSource | run packet `task_ee3b2d4f` · `/agent-qldb-workflow-mobile` · roleOnly=`team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`list`** |
| stack | `native_dual` |
| Feature Kind | **list** `#sc-attendance-day` / DES-MOB-ATT-DAY · summary + log list · FormMode=**none** · filter=**none** · export=**none** · RO · **cấm** Kind A–G web · **cấm** typed CRUD |
| route_confirm | **route_a** — hub `#sc-attendance` 7-day row → push `/cham-cong/day/:key` · `#sc-attendance-day` · nav dayKey+dayTitle · Back → pop hub · tap log → push `cham-cong-log` (sibling pending) · **cấm** invent path / `mfeStdUrl` / sheet |
| autoApprove | **ON** · `route_confirm=route_a` · `2026-11-20T02:45:00.000Z` |
| e2eQa | ON · queued `/agent-qa*` · `yarn e2e-qa-mobile` · **cấm** `mfeStdUrl` · **cấm** TL/Dev e2e · **cấm** `yarn start:std` |
| prior · data_analy | **confirmed** · `handoff/data_analy-compact.md` · `task_98e5a1d4` |
| prior · po | **confirmed** · `handoff/po-compact.md` · `task_00c6943b` · AC-NAV/DATA/LOG/PACK/OUT |
| prior · design | **confirmed** · `handoff/design-compact.md` · `task_accef34f` · design_confirm=approve · real_view_parity=v1 · contentHash `sha256:cham-cong-day-design-20261120` |
| prior · sa | **confirmed** · `handoff/sa-compact.md` · `task_387e8060` · solution_confirm=approve · be_repo_confirm=rmms · Step 4b **SKIP** · contentHash `sha256:cham-cong-day-sa-sol-20261120` · bff `sha256:patrol-attendance-logs-list-day-filter` |
| taskId | `task_ee3b2d4f` |
| updatedAt | `2026-11-20T02:45:00.000Z` |
| thisAction | Day detail only · GET `patrol/attendance-logs` + client `dayKey` · derive summary/badge/logs · **không** gộp hub/report/log · **cấm** ERP.* |

**Cấm:** gộp sibling · invent `attendance-day` path · POST/PUT/DELETE · ERP.* · Excel · GetById primary · Face-NFC · WebView · `mfeStdUrl` · raw alert · demoDays · FilterBar/export · typed CRUD · start sibling `pending_confirm` · Step 4b / migration · App→RMMS trực tiếp.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN **Patrol** · `be_repo_confirm` · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix · App→Bff only |
| kit | `LinmTopBar` · Text · `LinmBadge` · `LinmListRow` · `LinmSectionLabel` · `LinmEmptyChrome` · `LinmToast` · cite `ui/html-to-native-map.md` · `kit_missing_confirm` **N/A** · **không** `T-KIT-*` |
| scaffold | repos **đã có** (peer hub `cham-cong`) — **không** `scaffold_new` |
| Step 4b | **SKIP** — reuse GET `patrol/attendance-logs` · T-BE **n/a** |
| peer ctx | `docs/context/features/attendance-day.md` · `cham-cong-day.md` MISSING (non-blocking) · cite hub `cham-cong` |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/ui/prototype/ios/index.html#sc-attendance-day` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/ui/prototype/android/index.html#sc-attendance-day` |
| query | `?empty=1` · `?one=1` · `?offline=1` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Hub `#sc-attendance` / ATT-01 · 7-day ListRow tap → push `/cham-cong/day/:key` với `dayKey`+`dayTitle` · screen `#sc-attendance-day` / DES-MOB-ATT-DAY · Back «Chấm công» → pop hub · log row tap → push sibling `cham-cong-log` (stub OK nếu sibling pending) · **cấm** invent deep-link tab · **cấm** sheet · **cấm** `mfeStdUrl`. |
| route_b / route_c | — không dùng |

IA: `cham-cong hub → day/:key (this) → cham-cong-log (sibling) · report = sibling khác`.

See also: `task/route_confirm.md`.

---

## Live gap → TL assign

| Surface | Gap | TL task |
|---------|-----|---------|
| iOS `#sc-attendance-day` / DES-MOB-ATT-DAY | new_page list · summary+logs · dayKey filter | **T-DAY-IOS-01..03** pending |
| Android same | dual parity | **T-DAY-AND-01..03** pending |
| GET `patrol/attendance-logs` | BFF+BE live · client dayKey | **T-BE** **n/a** |
| New BE / migration | **không** | Step 4b **SKIP** |
| Sibling `cham-cong-log` · `cham-cong-report` | `pending_confirm` | **cấm** auto start |

Gaps (carry Design/SA): **NAV-01 · SCR-01 · API-01 · EMPTY-01 · PACK-01 · LOG-01** → Dev close.

---

## Tasks

| id | layer | deps | status | skills / `devSlash` | DoD |
|----|-------|------|--------|---------------------|-----|
| T-KIT-DAY | kit | design | **n/a** | — | kit mapped · `kit_missing_confirm` **N/A** |
| **T-DAY-IOS-01** | ios | SA · route_a | pending | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` | Shell `#sc-attendance-day` · TopBar «Chi tiết ngày công» · Back «Chấm công» · dayHero+dayBadge · summary rows scaffold · route push/pop từ hub |
| **T-DAY-IOS-02** | ios | T-DAY-IOS-01 | pending | `/agent-dev-ios` | GET `patrol/attendance-logs` · client filter `dayKey` · derive range/route/count/badge · log section · empty Nghỉ live-only · fail empty+toast · **cấm** demoDays · loading |
| **T-DAY-IOS-03** | ios | T-DAY-IOS-02 | pending | `/agent-dev-ios` | log tap → push `cham-cong-log` (stub OK) · dual toast · XCO forward-only · TZ display-local · GPS N/A · Lat/Lng **không** bind P1 · `implement/ios.md` · xcodegen + xcodebuild dest **iPhone 17 Pro Max** PASS |
| **T-DAY-AND-01** | android | SA · route_a | pending | `/agent-dev-android` · `/android-new-screen` · `/dev-android-compose` | Same shell · MainTab/patrol → attendance → day route · dual kit |
| **T-DAY-AND-02** | android | T-DAY-AND-01 | pending | `/agent-dev-android` | Same GET + dayKey filter + empty/fail · UiState · **cấm** demoDays |
| **T-DAY-AND-03** | android | T-DAY-AND-02 | pending | `/agent-dev-android` | Same log nav stub · `implement/android.md` · `./gradlew :app:assembleDebug` PASS |
| **T-BE-API** | be | — | **n/a** | — | Step 4b **SKIP** · reuse Live attendance-logs |
| **T-BE-MIG** | be | — | **n/a** | — | **không** migration |
| **T-DAY-QA-01** | qa | T-DAY-IOS-03 · T-DAY-AND-03 | pending | `/agent-qa-mobile` | Maestro · store PNG · scenarios · `yarn e2e-qa-mobile` **ok:true** · **chỉ** QA role |

**1 action = 1 feature.** Gaps → Dev: **NAV-01 · SCR-01 · API-01 · EMPTY-01 · PACK-01 · LOG-01**.

---

## T-DAY-IOS-* — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `#sc-attendance-day` · `DES-MOB-ATT-DAY` · `data-feature=cham-cong-day` |
| Pattern | list · summary + log rows · RO · filter=none · export=none |
| Likely files | `Presentation/Features/Attendance/Day/*` · UseCases/Entities · AppRouter push day · DI · cite hub Attendance |
| Inventory | navBack · title · dayHero · dayBadge · rowRange · rowRoute · rowCount · sectionLogs · logRows · emptyDay · **OUT** FilterBar/export/CRUD |
| API | API-01 GET `mobile-bff/api/v1/patrol/attendance-logs` · client `dayKey` · App→Bff only · Bearer · `X-Company-Id` · `X-Timezone` |
| Envelope | `ApiResponse<>` · filter by day · derive min/max CheckInAt · Route «—» if missing · count · badge Đủ công/Nghỉ/… |
| OUT | invent attendance-day path · POST/PUT/DELETE · GetById primary · ERP.* · Excel · Lat/Lng P1 bind |

### Client contract

| Step | Spec |
|------|------|
| Appear | receive `dayKey`+`dayTitle` from hub · TopBar fixed · loading |
| Load | GET attendance-logs · client filter dayKey · populate hero/badge/summary/logs |
| Empty | count=0 → badge Nghỉ · EmptyChrome «Không có lần chấm…» · hide sectionLogs · **cấm** demoDays |
| Fail | empty chrome + toast · **cấm** invent queue / sample |
| Log tap | push `cham-cong-log` with log id (sibling pending → stub route OK) |
| Back | pop → hub `cham-cong` |
| Offline | `?offline=1` / GET fail → empty+toast |
| Headers | Bearer · XCO forward-only · TZ display-local / write N/A (RO) · GPS N/A |

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max' build
```

Fail → `build_fail_confirm` · **cấm** mark Dev done.

---

## T-DAY-AND-* — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | cùng DES / `#sc-attendance-day` |
| Pattern | list dual · **không** `AlertDialog` system |
| Likely | `presentation/feature/attendance/day` · route `/cham-cong/day/{key}` · cite hub attendance |

Cùng T-DAY-IOS-01..03 DoD · dual parity · Toast dual.

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android && ./gradlew :app:assembleDebug
```

---

## T-BE-* (Step 4b — SKIP)

| | |
|--|--|
| Scope | Reuse Live GET `api/v1/patrol/attendance-logs` via BFF catch-all · client dayKey · **cấm** invent attendance-day endpoint |
| Skill | **không** `/new-endpoint` · **không** `/database-migration` · **không** `/create-bff-api-feature` |
| DoD | **n/a** this pack (no BE delta) |

API-02 GET `patrol/attendance-logs/{id}` = sibling `cham-cong-log` only · **không** assign trên day pack.

---

## T-DAY-QA-01 — detail (queued · **cấm** TL chạy)

| | |
|--|--|
| skill | `/agent-qa-mobile` |
| device | iOS sim **6.9"** + Android emulator |
| scenarios | AC-NAV-01/02/03 · AC-DATA-01..04 · AC-LOG-01 · AC-PACK-01 · AC-OUT-01 · empty/one/offline |
| store | `qa/store/cham-cong-day/CAPTURE.md` + PNG |
| DoD | `yarn e2e-qa-mobile` **ok:true** · **chỉ** QA role |

---

## Dev handoff

| Platform | `devSlash` | implement artifact |
|----------|------------|-------------------|
| iOS | `/agent-dev-ios` | `implement/ios.md` |
| Android | `/agent-dev-android` | `implement/android.md` |

Order: **T-DAY-IOS-01..03** ∥ **T-DAY-AND-01..03** (dual) → QA → Review.

**Cấm** TL/Dev: `yarn e2e-qa-mobile` · `yarn start:std` · Step 4b.

---

## DoR (team_lead) — PASS

- [x] prior data_analy/po/design/sa compact confirmed · UNCLEAR none
- [x] packKind **list** chốt · route_a · autoApprove ON
- [x] T-DAY-IOS/AND/QA assigned · T-BE n/a · Step 4b SKIP
- [x] kit map · inventory · API-01 · OUT list
- [x] siblings logged · **cấm** start
- [x] compact `handoff/team_lead-compact.md` · STATUS patch
- [x] **cấm** implement code · **cấm** e2e ở role này
