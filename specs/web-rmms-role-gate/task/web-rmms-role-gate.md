# Team lead — Task — web-rmms-role-gate (mobile)

> Status: **confirmed** · writtenAt `2026-11-18T13:04:59.000Z` · task `task_6c969a09`  
> skillVersion: `2026.11.15.2` · packKind: **shell** · changeScope: `edit_page` · autoApprove: ON  
> contentHash: `sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798`  
> **Cấm** implement trong role team_lead · **cấm** e2e / yarn build / start:std / Step 4b tại TL.

| | |
|--|--|
| Feature | `web-rmms-role-gate` |
| Title | Quyền QL_HAT và vai theo chức danh (native gate) |
| Role | `team_lead` · `/agent-tl-mobile` |
| changeScope | `edit_page` · **cấm** new_page · **cấm** route/tab/icon mới |
| formPattern | Mobile full ≤430 · profile RO + visibility · assign peer · N/A ERP Modal |
| packKind | **shell** (BY-URL · supersede prior list pack) |
| ios_repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · **confirmed** |
| android_repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · **confirmed** |
| scaffold | **reuse** (cấm scaffold_new) |
| mfe (peer) | `/Users/mac/LINM-ORG/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-role-gate` |
| mfeStdUrl | `http://localhost:9301/web-rmms-role-gate` |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · Integration job-titles + Auth profile · **cấm ERP.*** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` `mobile-bff/api/v1` · AuthProfileEnrichMiddleware · **cấm web-bff** |
| demo | **N/A** · hash skip · **cấm** rescan · **cấm** fake roleCaps |
| DES-GRID / filter | **N/A shell** · WAIVE Kind B list pack |
| Step 4b / migration | **Dev only** · Seed_JobTitleQlHatNghiemThu · **no** Schema columns · TL skip |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/ui/prototype/ios/index.html` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/ui/prototype/android/index.html` |
| zones | RG-00 · RG-01 · RG-02 · RG-03a · RG-03b · RG-03c · RG-03d · DES-MOB-RG-* |
| real_view_parity | `v1` |
| action-tree | **1 slug** gate · **cấm** sibling/submit enqueue (GAP-MOB-ACT-02 peer cite) |
| nextSlash | `/agent-dev-ios` + `/agent-dev-android` · GAP-PKT-ROLE-01 stop |
| team_lead_confirm | **approve** (autoApprove=ON) |

## route_confirm

| Field | Value |
|-------|-------|
| action | **keep** |
| mfeStdRoute | `/web-rmms-role-gate` |
| mfeStdUrl | `http://localhost:9301/web-rmms-role-gate` |
| deepLink / tab | keep existing · **cấm** invent |
| note | edit_page · autoApprove=ON · autopilot skip AskQuestion |

## Decisions (rolled from prior)

- changeScope: **edit_page** · **cấm** invent `RoleGateController` / `role-gate/*`
- Delta: HAT-TRUONG/HAT-PHO → `packageHint=QL_HAT` · seed `NGHIEM-THU` · profile `jobTitleCode`/`packageCode`/`roleCaps.*`
- CTA **Giao việc** chỉ `roleCaps.qlHat` ⇔ `packageCode=QL_HAT` · **cấm** suy từ `MANAGER-RMMS`
- `assign.dueAt` TT41 Phụ lục IV · editable · **cấm** SLA 24h · **cấm** tiền Mục IV
- Leave: RG-02 / RG-03c dirty → **LeaveConfirmModal** (native kit) · **cấm** `alert`/`confirm` (**GAP-TL-LEAVE-01**)
- FormType pack: shell · **WAIVE** T-UI-LIST/FILTER/CFG/HIST Kind B + T-QA-FILTER-* · **GAP-TL-FORMTYPE-01 PASS**
- BFF: Mobile.Bff only · GAP-MOB-BFF-01=**no** (reuse) · DOMAIN-MAP Integration keep
- Native: dual bind **same** GET `auth/profile` enrich · **cấm** mock · shared_kit cite home/hub/shell (**cấm** task control mới)
- OUT: Excel · invent role-gate API · SLA 24h · ERP.* · web MAIN3
- UNCLEAR: none · all GAP-RG-* / UNCLEAR-RG-* resolved (SA)

## FormMode ↔ API

| Mode / zone | APIs | Note |
|-------------|------|------|
| RG-00 shell | Mobile.Bff only | **cấm** web-bff |
| RG-01 profile | **GET** `auth/profile` (+enrich) | jobTitleCode · packageCode · roleCaps |
| RG-02 seed | GET `job-titles/init-data` · PUT `job-titles/{id}` | packageHint HAT-*→QL_HAT · peer/admin surface |
| RG-03a home | roleCaps from profile | peer home tiles gated · shared_kit |
| RG-03b hub/shell | roleCaps | peer patrol hub / shell · shared_kit |
| RG-03c assign | `roleCaps.qlHat` · peer Incident/WO assign | dueAt TT41 · TZ required |
| RG-03d findings | `roleCaps.tuanKiem` · peer Pass/Fail | |
| Seed | Seed_JobTitleQlHatNghiemThu | Step 4b Dev · no Schema |

### roleCaps derive (SSOT — FE bind only)

| Cap | Rule |
|-----|------|
| `qlHat` | `packageCode == QL_HAT` |
| `tuanDuong` | jobTitle tuần đường SSOT seed |
| `tuanKiem` | `TUAN-KIEM` (+ alias) |
| `nghiemThu` | `NGHIEM-THU` |

## FormType pack (shell · mobile)

| Task id | Status | Note |
|---------|--------|------|
| T-UI-LIST/FILTER/CFG/FORM/ACT/LKP/FIELD/HIST | **WAIVE** | DES-GRID N/A · ≠ Kind B |
| T-QA-FILTER-* · T-QA-CRUD · T-QA-FORM | **WAIVE** | no Kind B list/form |
| T-BE-UISCHEMA | **WAIVE** | reuse Live job-titles |
| T-BE-PROF / T-BE-SEED | **REQUIRED** | profile enrich + seed (GAP-MOB-BE-BUILD-01) |
| T-IOS-* · T-AND-* · T-QA-RG | **REQUIRED** | dual native gate |

## Tasks

| id | page / slice | role | deps | status | DoD (slim) | skills / slash |
|----|--------------|------|------|--------|------------|----------------|
| T-BE-PROF-01 | API-01 enhance GET auth/profile + roleCaps · BFF enrich | BE | — | pending | DTO + enrich · derive SSOT · **cấm** fake caps · DoD **`dotnet build`** WebService + Bff (**GAP-MOB-BE-BUILD-01**) | `/agent-dev-ios` or `/agent-dev-android` owner BE · Step 4b |
| T-BE-SEED-01 | Seed_JobTitleQlHatNghiemThu · init-data +QL_HAT | BE | — | pending | HAT-*→QL_HAT · NGHIEM-THU · **no** Schema · Step 4b only · DoD **`dotnet build`** | same · Step 4b |
| T-IOS-PROF-01 | RG-01 profile chips RO (iOS) | iOS | T-BE-PROF-01 | pending | bind BFF profile · **cấm** hardcode VN map · **cấm** mock | `/agent-dev-ios` · `/dev-ios-swiftui` |
| T-IOS-VIS-01 | RG-03a/b/d home/hub/shell + findings Pass/Fail (iOS) | iOS | T-IOS-PROF-01 | pending | gate theo roleCaps · shared_kit cite · **cấm** new control | `/agent-dev-ios` |
| T-IOS-ASSIGN-01 | RG-03c Giao việc + dueAt (iOS) | iOS | T-IOS-PROF-01 | pending | CTA iff qlHat · **cấm** MANAGER→Giao · dueAt TT41 · **cấm** SLA 24h | `/agent-dev-ios` |
| T-IOS-SEED-01 | RG-02 packageHint (iOS · if surface on-device) | iOS | T-BE-SEED-01 | pending | options **chỉ** init-data · dirty→LeaveConfirmModal | `/agent-dev-ios` |
| T-IOS-LEAVE-01 | RG-02 · RG-03c dirty leave (iOS) | iOS | T-IOS-SEED-01 · T-IOS-ASSIGN-01 | pending | LeaveConfirmModal kit · **cấm** alert · GAP-TL-LEAVE-01 | `/agent-dev-ios` · leave kit |
| T-IOS-UX-01 | UI constitution + typography (iOS) | iOS | T-IOS-* | pending | LinmTokens · 13/16 · field parity · offline cache last profile RO | `/agent-dev-ios` · `/dev-ios-swiftui` |
| T-IOS-BUILD-01 | xcodebuild gate | iOS | T-IOS-UX-01 | pending | dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS | `/agent-dev-ios` |
| T-AND-PROF-01 | RG-01 profile chips RO (Android) | AND | T-BE-PROF-01 | pending | bind same BFF profile · **cấm** mock | `/agent-dev-android` · `/dev-android-compose` |
| T-AND-VIS-01 | RG-03a/b/d visibility (Android) | AND | T-AND-PROF-01 | pending | roleCaps gate · shared_kit cite | `/agent-dev-android` |
| T-AND-ASSIGN-01 | RG-03c Giao việc + dueAt (Android) | AND | T-AND-PROF-01 | pending | CTA iff qlHat · dueAt TT41 · **cấm** SLA 24h | `/agent-dev-android` |
| T-AND-SEED-01 | RG-02 packageHint (Android · if on-device) | AND | T-BE-SEED-01 | pending | init-data only · LeaveConfirmModal | `/agent-dev-android` |
| T-AND-LEAVE-01 | dirty leave (Android) | AND | T-AND-SEED-01 · T-AND-ASSIGN-01 | pending | LeaveConfirmModal · **cấm** alert | `/agent-dev-android` |
| T-AND-UX-01 | UI constitution (Android) | AND | T-AND-* | pending | LinmTokens · field parity · offline cache last profile RO | `/agent-dev-android` · `/dev-android-compose` |
| T-AND-BUILD-01 | gradlew gate | AND | T-AND-UX-01 | pending | `./gradlew` assemble/debug PASS | `/agent-dev-android` |
| T-PERM-01 | JWT staff + package gate | BE+FE | T-BE-PROF-01 | pending | self profile · qlHat server-side on assign peers | `/agent-dev-ios` + `/agent-dev-android` |
| T-QA-RG-01 | AC-RG-01…10 · e2e slug | QA | T-IOS-* · T-AND-* · T-BE-* | pending | **chỉ** `/agent-qa*` · dual board · **cấm** e2e ở TL/Dev | `/agent-qa*` |

### Assignee

- Impl iOS: **`devSlash=/agent-dev-ios`** · cwd `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS`
- Impl Android: **`devSlash=/agent-dev-android`** · cwd `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android`
- BE/BFF: same feature · Step 4b Dev · DoD `dotnet build` · **cấm** ERP.*
- QA E2E: queued **`/agent-qa*`** · **cấm** e2e / `yarn start:std` ở team_lead
- Review: `/agent-review` after QA
- **GAP-TL-DEV-ASSIGN-01**: PASS · native = `/agent-dev-ios` + `/agent-dev-android` (no map/ai/camera)

### implement.wire (HOW slim)

1. BE: enhance profile + seed QL_HAT/NGHIEM-THU → BFF AuthProfileEnrichMiddleware → native bind `roleCaps`/`packageCode`.
2. iOS + Android (parallel after BE): profile RO · visibility peers (home/hub/assign/findings) · LeaveConfirmModal dirty · **cấm** mock.
3. State: profile load once after auth · offline = cache last profile RO · **cấm** localStorage/fake caps.
4. ssot.reuse: JobTitlesController · Auth profile · peer Incident/findings/home-shell · shared_kit · **cấm** clone RoleGate · **cấm** sibling enqueue.

## Acceptance map (PO → T-*)

| AC | Owner task |
|----|------------|
| AC-RG-01 profile jobTitle/package | T-IOS-PROF-01 · T-AND-PROF-01 · T-BE-PROF-01 |
| AC-RG-02 roleCaps derived BE | T-BE-PROF-01 · T-IOS-VIS-01 · T-AND-VIS-01 |
| AC-RG-03 HAT-* → QL_HAT seed | T-BE-SEED-01 · T-IOS-SEED-01 · T-AND-SEED-01 |
| AC-RG-04 Giao việc chỉ qlHat | T-IOS-ASSIGN-01 · T-AND-ASSIGN-01 · T-PERM-01 |
| AC-RG-05 cấm MANAGER→Giao | T-*-ASSIGN-01 · T-QA-RG-01 |
| AC-RG-06 dueAt TT41 · cấm SLA 24h | T-*-ASSIGN-01 |
| AC-RG-07 finding Pass/Fail tuanKiem | T-*-VIS-01 |
| AC-RG-08 home/hub/shell gated | T-*-VIS-01 |
| AC-RG-09 LeaveConfirmModal | T-*-LEAVE-01 |
| AC-RG-10 Mobile.Bff only · cấm invent | T-BE-* · T-PERM-01 |
| Build | T-IOS-BUILD-01 · T-AND-BUILD-01 · T-BE `dotnet build` |

## Inventory → T-*

| id | controlHint | T-* |
|----|-------------|-----|
| profile.jobTitleCode | Text/Chip RO | T-IOS-PROF-01 · T-AND-PROF-01 |
| profile.packageCode | Chip RO | T-IOS-PROF-01 · T-AND-PROF-01 |
| roleCaps.* | Flag RO | T-BE-PROF-01 · T-*-VIS-01 |
| seed.packageHint | Dropdown | T-*-SEED-01 · T-BE-SEED-01 |
| incident.btnAssign | Button gated | T-*-ASSIGN-01 |
| assign.dueAt | DateTime | T-*-ASSIGN-01 |
| finding.btnPass/Fail | Button gated | T-*-VIS-01 |
| home/hub/shell | nav gated | T-*-VIS-01 · shared_kit cite |

## Out of scope

- Typed new_page / new public route / tab / icon
- Invent `RoleGateController` · `role-gate/*` · web-bff · ERP.*
- Kind B DES-GRID / LinErpListFilterBar / Excel / ui-schema catalog
- New Schema columns · SLA 24h · tiền Mục IV · MANAGER→Giao · fake roleCaps
- Sibling/submit enqueue · Step 4b / e2e / yarn build tại TL
- Web MAIN3 / `yarn run-implement` / mfeStdUrl as Dev target for native

## Prior artifacts

| Role | Compact | Full |
|------|---------|------|
| data_analy | `handoff/data_analy-compact.md` | `_data-analy/web-rmms-role-gate-{control-hint,real-data,bff-endpoints,action-tree}.md` |
| po | `handoff/po-compact.md` | `po/requirement.md` |
| design | `handoff/design-compact.md` | `ui/design.md` · ux-analy · html-to-native-map · prototype/ios\|android |
| sa | `handoff/sa-compact.md` | `be/solution-discovery.md` |

## UNCLEAR

- (none) · GAP-MOB-BFF-01=no · Seed = Dev Step 4b only
