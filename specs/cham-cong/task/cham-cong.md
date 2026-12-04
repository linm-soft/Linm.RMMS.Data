# Team lead — Task — cham-cong (mobile hub · Chấm công)

| Field | Value |
|-------|-------|
| feature | `cham-cong` |
| title | [Mobile] Chấm công hub |
| this role | `team_lead` · `/agent-tl-mobile` |
| requestSource | run packet `task_184ccf43` · `/agent-qldb-workflow-mobile` · roleOnly=`team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`hub`** |
| stack | `native_dual` |
| Feature Kind | **hub** `#sc-attendance` / ATT-01 · **cấm** Kind A–G web · **cấm** typed CRUD |
| route_confirm | **route_a** — Field/patrol → `#sc-patrol-home` → seg **Chấm công** (idx 1) → push `#sc-attendance` · seg **Tuần đường** (idx 0) = pop · Chấm vào = GPS+POST Pattern B · Báo cáo = push `cham-cong-report` · day row = push `cham-cong-day` · **cấm** invent tab / `mfeStdUrl` / invent `/attendance/report\|zones` |
| autoApprove | **ON** · `route_confirm=route_a` · `2026-11-19T17:10:00.000Z` |
| e2eQa | ON · queued `/agent-qa*` · `yarn e2e-qa-mobile` · **cấm** `mfeStdUrl` · **cấm** TL/Dev e2e |
| prior · data_analy | **confirmed** · compact `handoff/data_analy-compact.md` · contentHash peer control-hint |
| prior · po | **confirmed** · `handoff/po-compact.md` · AC-CC-01..15 |
| prior · design | **confirmed** · `handoff/design-compact.md` · contentHash `sha256:cham-cong-mobile-design-20261120` · design_confirm=approve |
| prior · sa | **confirmed** · `handoff/sa-compact.md` · contentHash `sha256:cham-cong-sa-sol-20261120` · bff `sha256:cham-cong-mobile-bff-20261119` · solution_confirm=approve · Step 4b **SKIP** |
| taskId | `task_184ccf43` |
| updatedAt | `2026-11-19T17:10:00.000Z` |
| thisAction | Hub only · GET+POST `patrol/attendance-logs` · **không** gộp report/day/log · **cấm** ERP.* |

**Cấm:** gộp sibling · invent report/zones/validate API · ERP.* · Excel · Face-NFC · supervise · WebView · `mfeStdUrl` · raw alert · demoDays · start sibling `pending_confirm` · Step 4b / migration ở role này.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1` · catch-all |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN **Patrol** · **cấm ERP.*** |
| kit | `implement_kit` — `LinmLargeTitle` · `LinmSegment` · `LinmHeroCard`/`LinmHeroAction` · `LinmSectionLabel` · `LinmListRow` · `GpsDenyModal` · Toast dual |
| Step 4b | **SKIP** — reuse GET+POST `patrol/attendance-logs` · T-BE **n/a** |
| peer ctx | `docs/context/features/attendance.md` · `cham-cong.md` MISSING (non-blocking) |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/ui/prototype/ios/index.html` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/ui/prototype/android/index.html` |
| query | `?empty=1` · `?checked=1` · `?deny=1` · `?offline=1` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Tab Field → `#sc-patrol-home` → segment idx **1** **Chấm công** → push `#sc-attendance` (ATT-01 / DES-MOB-ATT). Seg idx **0** pop. Chấm vào GPS+POST Pattern B. Báo cáo → push sibling report. Day row → push sibling day. **Cấm** invent tab / deep-link ngoài route_a. |
| route_b / route_c | — không dùng |

---

## Live gap → TL assign

| Surface | Gap | TL task |
|---------|-----|---------|
| iOS ATT-01 / `#sc-attendance` | Align hub design + live-only · Pattern B · GpsDenyModal | **T-CC-IOS-01..04** pending |
| Android same | dual parity | **T-CC-AND-01..04** pending |
| GET+POST attendance-logs | BFF+BE live · reuse | **T-BE** **n/a** |
| New BE / migration | **không** | Step 4b **SKIP** |
| Sibling report / day / log | `pending_confirm` | **cấm** auto start |

Gaps (carry): NAV-01 · SCR-01 · API-01 · EMPTY-01 · CTA-01 → Dev close.

---

## Tasks

| id | layer | deps | status | skills | DoD |
|----|-------|------|--------|--------|-----|
| T-KIT-CC | kit | design | **n/a** | — | kit map dual · `kit_missing_confirm=implement_kit` |
| **T-CC-IOS-01** | ios | SA · route_a | **done** | `/agent-dev-ios` | Shell ATT-01 · LargeTitle · Segment · Section · ListRow scaffold · route push/pop |
| **T-CC-IOS-02** | ios | T-CC-IOS-01 | **done** | `/agent-dev-ios` | GET `patrol/attendance-logs` · hero today · 7-day aggregate · empty live-only `[]` / «—» · **cấm** demoDays · loading/error toast |
| **T-CC-IOS-03** | ios | T-CC-IOS-02 | **done** | `/agent-dev-ios` | POST check-in Pattern B · GPS required · GpsDenyModal DES-MOB-GPS-DENY · offline block+toast · **cấm** fake GPS / invent queue · TZ display-local/write-UTC |
| **T-CC-IOS-04** | ios | T-CC-IOS-03 | **done** | `/agent-dev-ios` | Báo cáo push stub → `cham-cong-report` · day tap → `cham-cong-day` · dual toast · `implement/ios.md` · xcodegen + xcodebuild PASS |
| **T-CC-AND-01** | android | SA · route_a | **done** | `/agent-dev-android` | Same shell · MainTab/patrol route · dual kit |
| **T-CC-AND-02** | android | T-CC-AND-01 | **done** | `/agent-dev-android` | Same GET + empty live-only · UiState |
| **T-CC-AND-03** | android | T-CC-AND-02 | **done** | `/agent-dev-android` | Same POST + `rememberAskLocationPermission` · GpsDenyDialog · **cấm** toast locDeny |
| **T-CC-AND-04** | android | T-CC-AND-03 | **done** | `/agent-dev-android` | Same nav stubs · `implement/android.md` · `assembleDebug` PASS |
| **T-BE-API** | be | — | **n/a** | — | Step 4b **SKIP** · reuse |
| **T-BE-MIG** | be | — | **n/a** | — | không migration |
| **T-CC-QA-01** | qa | T-CC-IOS-04 · T-CC-AND-04 | **pending** | `/agent-qa-mobile` | Maestro · store PNG · scenarios · **chỉ** QA role |

---

## T-CC-IOS-* — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `DES-MOB-ATT` · `#sc-attendance` · ATT-01 · `DES-MOB-GPS-DENY` |
| `data-feature` | `web-rmms-attendance` |
| Likely files | `Presentation/Features/Attendance/*` · UseCases/Entities/Repo · `AppRouter` showAttendanceFromField · DI |
| Inventory | largeTitle · segPatrol/segAtt · hero · checkIn · report · section7d · dayRows · gpsDeny |
| API | GET/POST `mobile-bff/api/v1/patrol/attendance-logs` · App→Bff only · XCO forward-only |
| UI notes | Pattern B CTA · OS location dialog first (MOB-PERM-OS-01) · deny → GpsDenyModal **Mở Cài đặt** / **Để sau** · **cấm** toast `patrol.map.locDeny` · **cấm** native alert |

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build
```

---

## T-CC-AND-* — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | same dual |
| Likely files | `presentation/feature/attendance/*` · domain/data · MainTab/patrol route `attendance` |
| UI notes | Chấm vào → OS permission → GpsDenyDialog · dual parity iOS · Toast dual |

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android && ./gradlew :app:assembleDebug
```

---

## T-BE-* (Step 4b — SKIP)

Reuse live GET/POST `api/v1/patrol/attendance-logs` via BFF catch-all. GET `{id}` = sibling only. **Cấm** invent `/attendance/report|zones|validate` · ERP.* controller.

---

## Navigation / toast matrix (P1)

| Control | Behavior |
|---------|----------|
| Patrol seg Chấm công | push `#sc-attendance` |
| Seg Tuần đường | pop patrol-home |
| Chấm vào | GPS usable → POST 2xx · hero Đã chấm · deny = GpsDenyModal · offline = toast `common.offline` · **cấm** invent queue |
| Báo cáo | push `cham-cong-report` (sibling · stub ok nếu chưa confirm) |
| Tap day | push `cham-cong-day` |
| Empty | live `[]` · hero «—» · **cấm** demoDays |

---

## Device AC map (PO → Dev)

| AC | Cover |
|----|-------|
| AC-CC-01..03 | appear live · largeTitle · segment |
| AC-CC-04..06 | hero · GET today · empty live-only |
| AC-CC-07..10 | Pattern B POST · GPS · GpsDenyModal · offline |
| AC-CC-11..13 | 7-day · day tap · report |
| AC-CC-14..15 | dual parity · token · no raw alert |

---

## Out of scope

- Sibling `cham-cong-report` · `cham-cong-day` · `cham-cong-log` (pending_confirm · **cấm** start)
- Invent report/zones/Face-NFC/supervise
- Reimplement full patrol-home beyond seg push
- `mfeStdUrl` · ERP.* · Excel · demoDays · Step 4b

---

## Handoff → Dev / QA

| Field | Value |
|-------|-------|
| route_confirm | **route_a** |
| Tasks | `T-CC-IOS-01..04` · `T-CC-AND-01..04` · `T-BE` **n/a** · `T-CC-QA-01` queued |
| reviewUrl | dual prototype ios/android · zones ATT-01 |
| Next | `/agent-dev-ios` + `/agent-dev-android` parallel · then `/agent-qa-mobile` |
| e2eQa | ON · **cấm** mfeStdUrl · **cấm** TL chạy e2e |
| implement paths | `specs/cham-cong/implement/ios.md` · `android.md` |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-tl-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T17:10:00.000Z |
| versionGate | rechecked · align prior compact skillVersion |
| contentHash | sha256:cham-cong-tl-task-20261120 |
| priorDesignHash | sha256:cham-cong-mobile-design-20261120 |
| priorSaHash | sha256:cham-cong-sa-sol-20261120 |
| bffContentHash | sha256:cham-cong-mobile-bff-20261119 |

---
<!-- Version meta: skillId=agent-tl-mobile skillVersion=2026.11.18.1 schemaVersion=1 versionGate=rechecked -->
