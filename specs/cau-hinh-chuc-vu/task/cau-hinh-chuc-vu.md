# Team lead — Task — cau-hinh-chuc-vu (mobile)

> Status: **confirmed** · `/agent-tl-mobile` · autoApprove route_confirm · 2026-11-19T18:35:00.000Z · task `task_9f1d2986`

| Field | Value |
|-------|-------|
| feature | `cau-hinh-chuc-vu` |
| title | [Mobile] Cấu hình chức vụ |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` (sheet list+in-page form · web ChucVuConfigPage SSOT · **cấm** Kind B / Master / ERP.*) |
| packKind | **`sheet`** |
| stack | `native_dual` |
| formPattern | search list + add/edit form (view Enable/Default · flags · code/name) |
| Feature Kind | sheet · **cấm** Kind web / Lin* / mfeStdUrl |
| route_confirm | **approve** (autoApprove=ON) — toi `#meChucVu` · gate `isLinmSoftSession` else → `/web-rmms-role-gate` · deep link `/cau-hinh-chuc-vu` · tabBar=hidden · back → toi |
| autoApprove | **ON** |
| e2eQa | ON — queued `/agent-qa*` only · `yarn e2e-qa-mobile` · **cấm** TL/Dev chạy e2e / `start:std` |
| Step 4b | **SKIP** · `be_repo_confirm=rmms` · migration **none** · BFF/WebService **no change** |
| T-BE | **n/a** — JobTitlesMobileController + Integration job-titles **live** · **cấm** invent `cau-hinh-chuc-vu` / ERP.* |
| scaffold | **không** — repos có sẵn · **không** `/mobile-app-architecture` |
| thisAction | Sheet RG-02 only · GET init-data + list · POST/PUT · **không** gộp Master/toi/role-gate |
| prior · data_analy | **confirmed** · `task_1dc26712` · analyHash `sha256:chuc-vu-analy-20261119a` |
| prior · po | **confirmed** · `po/requirement.md` · `task_5810191f` · AC-CV-01..17 |
| prior · design | **confirmed** · dual proto · `design_confirm=approve` · `task_084c2d54` · real_view_parity=v1 |
| prior · sa | **confirmed** · `solution_confirm=approve` · `task_b5eb0014` · bffContentHash `sha256:chuc-vu-bff-20261119a` |
| taskId | `task_9f1d2986` |
| skillVersion | `2026.11.18.1` |
| rulesVersion | `2026.11.15.2` |
| analyHash | `sha256:chuc-vu-analy-20261119a` |
| bffContentHash | `sha256:chuc-vu-bff-20261119a` |
| updatedAt | `2026-11-19T18:35:00.000Z` |

**Cấm:** `ERP.Service.*` · invent `api/v1/cau-hinh-chuc-vu` · DELETE CTA · export · Master `/mas/chuc-vu` · `mfeStdUrl` · raw `UIAlert`/`AlertDialog` · gộp toi/role-gate/Master · Step 4b / migration · queue write offline · yarn build|e2e|start:std ở TL.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm=confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm=confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN Integration `job-titles` · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| Auth live | bearer same BFF · gate LinmSoft · GET init-data · GET/POST/PUT `integration/job-titles` |
| kit | LargeTitle/TopBar · search · list row · checkbox/radio · picker · text · primary/ghost · inline error dual · **không** `T-KIT-*` mới (`kit_missing_confirm=implement_kit`) |
| changeScope | `new_page` |
| demo | **N/A** · peerStdUrl= — · **cấm mfeStdUrl** |

### route_cau_hinh_chuc_vu (autoApprove=ON)

| | |
|--|--|
| Parent | toi `#meChucVu` · gate `isLinmSoftSession` else → `/web-rmms-role-gate` |
| Deep link | `/cau-hinh-chuc-vu` |
| Screen | DES-MOB-CHUC-VU · RG-02 · `data-feature=web-rmms-role-gate` · `data-testid=rmms-chuc-vu-page` · `#chucVuPage` · `#listPane` · `#formPane` |
| Tab bar | **hidden** |
| Back | → toi |
| Nav out | deny gate → `/web-rmms-role-gate` · cancel/clear form · save success → refresh list |
| Refresh | onAppear GET init-data + GET list |
| route_confirm | **approve** · file `task/route_confirm.md` |

---

## Live gap (TL audit)

| Surface | Live | TL task |
|---------|------|---------|
| BFF JobTitlesMobileController + Integration job-titles init/list/POST/PUT | **DONE** (SA) | **T-BE** = **n/a** · verify keep · **cấm** Step 4b |
| iOS sheet list+form + VM + search/add/edit/save | **GAP-MOB-CV-SCR/API** | **T-CV-IOS-01..03** → **T-IOS-CV** |
| Android sheet list+form + VM + search/add/edit/save | **GAP-MOB-CV-SCR/API** | **T-CV-AND-01..03** → **T-AND-CV** |
| toi `#meChucVu` → push `/cau-hinh-chuc-vu` · LinmSoft gate | **GAP-MOB-CV-NAV** | wire dual · hide tab bar · deny → role-gate |
| Search list + empty + row→edit · badge Đã ẩn | **GAP-MOB-CV-LIST** | dual |
| View Enable/Default matrix · flags · code create-only · name | **GAP-MOB-CV-FORM** | dual · carry titleGroup+packageHint PUT |
| Validate needName/Code/Default/Access · formError | **GAP-F-CV-VAL** | dual · AC-CV need* |
| Offline → block save + formError · no queue | **GAP-MOB-CV-OFF** | dual |
| Kit LargeTitle/search/list/checkbox/radio/picker/text/primary/ghost/error | dual reuse / implement_kit | **cấm** raw alert |

---

## Screens / zones (ids)

- DES-MOB-CHUC-VU · RG-02 · `data-feature=web-rmms-role-gate` · `data-testid=rmms-chuc-vu-page` · `#chucVuPage` · `#listPane` · `#formPane`
- Zones: pageTitle · search · btnBack · btnAdd · row.* · enable/default · requireRouteConfirm · allowUserDataAccess · userDataAccess · isActive · code · name · save · cancel · formError
- filter=search · export=none · tabs=none · tabBar=hidden
- Prototype: `specs/cau-hinh-chuc-vu/ui/prototype/ios/index.html` · `…/android/index.html`
- Map cite: `specs/cau-hinh-chuc-vu/ui/html-to-native-map.md`
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/ui/prototype/ios/index.html`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/ui/prototype/android/index.html`
- real_view_parity=v1 · demo-parity PASS

## Inventory → fields

| id | label | controlHint | kit / notes |
|----|-------|-------------|-------------|
| pageTitle | Cấu hình chức vụ | LargeTitle | RG-02 |
| search | Tìm chức vụ | Text search | GET `?search=` |
| btnBack / btnAdd | Quay lại / Thêm chức vụ | Button | toi / EMPTY_FORM |
| row.* | code·name·views | List row | press → edit · badge Đã ẩn |
| enable/default | Enable / Default | Checkbox / Radio | init-data views → enabledViewCodes/viewCode |
| requireRouteConfirm | Bắt buộc xác nhận đoạn tuyến | Checkbox | peer xac-nhan-tuyen |
| allowUserDataAccess / userDataAccess | nhân sự / loại | Checkbox / Select | None…System |
| isActive / code / name | Hoạt động / Mã / Tên | Checkbox / Text | code create-only · PUT name |
| save / cancel | Lưu / Huỷ | Button | POST\|PUT / clear |
| formError | validation / API | Text error | needName/Code/Default/Access · offline |
| (hidden) | titleGroup · packageHint | carry | **PUT carry** — không expose UI |

## FormMode ↔ API

| FormMode / trigger | API | Task |
|--------------------|-----|------|
| view / hydrate | **API-01** GET `mobile-bff/api/v1/integration/job-titles/init-data` | T-IOS-CV · T-AND-CV |
| list / search | **API-02** GET `mobile-bff/api/v1/integration/job-titles?search=&page=1&pageSize=200` | T-IOS-CV · T-AND-CV |
| create save | **API-03** POST `mobile-bff/api/v1/integration/job-titles` (code+name + flags/views) | T-IOS-CV · T-AND-CV |
| edit save | **API-04** PUT `mobile-bff/api/v1/integration/job-titles/{id}` (name + flags/views · **carry** titleGroup+packageHint · **không** đổi code) | T-IOS-CV · T-AND-CV |
| fail / offline / validate | formError · **no** queue · block save | T-IOS-CV · T-AND-CV |
| OUT | invent cau-hinh-chuc-vu · ERP.* · DELETE · export · Master · GET by id wire | **out of scope** |

**T-BE-\* = n/a** · Step 4b **SKIP** · entity/migration **none** · SA reuse live BFF JobTitles.

## Tasks

| id | role | deps | repo | devSlash | skills | status | DoD |
|----|------|------|------|----------|--------|--------|-----|
| **T-IOS-CV** | Dev | — | Linm.RMMS.Mobile.iOS | `/agent-dev-ios` · `/dev-ios-swiftui` | agent-dev-ios · kit map cite · offline require-net | pending | SwiftUI sheet `Presentation/Features/CauHinhChucVu` · zones DES-MOB-CHUC-VU + inventory · gate LinmSoft · GET API-01+02 · search · empty · add EMPTY_FORM · row→edit · Enable/Default matrix · flags · code create-only · validate need* · POST/PUT live · carry titleGroup+packageHint PUT · busy · formError offline (**cấm** UIAlert) · hide tab bar · back toi · deny→role-gate · field parity html-to-native-map · **cấm** mfeStdUrl / ERP.* / invent API / DELETE · `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · write `implement/ios.md` |
| **T-AND-CV** | Dev | — | Linm.RMMS.Mobile.Android | `/agent-dev-android` · `/dev-android-compose` | agent-dev-android · kit map cite · offline require-net | pending | Compose `presentation/feature/cau_hinh_chuc_vu` · parity dual kit · same API + zones · type ≥16 · formError (**cấm** AlertDialog) · **cấm** mfeStdUrl / ERP.* · `./gradlew` assembleDebug PASS · write `implement/android.md` |
| **T-BE-API** | — | — | — | — | — | **n/a** | JobTitles BFF + Integration **live** · không đổi contract · **không** Dev BE turn |
| **T-BE-MIG** | — | — | — | — | — | **n/a** | Step 4b SKIP · migration none |
| **T-QA-CV-01** | QA | T-IOS-CV · T-AND-CV | both | `/agent-qa-mobile` | e2e-qa-mobile | queued | scenarios AC-CV-01..17 · gate/search/empty/add/edit/need*/POST/PUT fail/cancel/back/badge/offline/dual · Maestro dual · store CAPTURE · e2eQa ON → `yarn e2e-qa-mobile` **chỉ** role QA |

### T-IOS-CV detail (covers SA T-CV-IOS-01..03)

- Screen: DES-MOB-CHUC-VU · RG-02 · `#chucVuPage` · `#listPane` · `#formPane`
- Controls: pageTitle · search · btnBack/btnAdd · row.* · enable/default · requireRouteConfirm · allowUserDataAccess/userDataAccess · isActive · code · name · save/cancel · formError
- Networking: BFF only — GET init-data · GET list · POST · PUT · **cấm** app gọi WebService trực tiếp
- Carry: titleGroup + packageHint on PUT (hidden) · code create-only
- Offline: require network · block save · formError · **no** write queue
- Nav: hide tab bar · back → toi · deny gate → `/web-rmms-role-gate`
- Cite: `ui/html-to-native-map.md` · `ui/design.md` · `handoff/design-compact.md` · `handoff/sa-compact.md`

### T-AND-CV detail (covers SA T-CV-AND-01..03)

- Mirror T-IOS-CV trên Compose · cùng zone ids · cùng BFF contract · cùng validate/offline/nav/carry rules
- Cite cùng map/design/sa compact

### Explicit non-goals

- **cấm** invent `cau-hinh-chuc-vu` API · DELETE · export · Master `/mas/chuc-vu`
- **cấm** ERP.* / mfeStdUrl / yarn build|e2e|start:std ở TL
- **cấm** T-KIT-* (kit listed reuse · implement_kit nếu thiếu dual)
- **cấm** gộp iOS+Android thành 1 task id không tách
- **cấm** Step 4b / migration / T-BE implement
- **cấm** gộp implement toi / web-rmms-role-gate / job-title Master trên slug này

## Skills pack (Dev)

| Task | Must load |
|------|-----------|
| T-IOS-CV | `/agent-dev-ios` · `/dev-ios-swiftui` · html-to-native-map · design-compact · sa-compact |
| T-AND-CV | `/agent-dev-android` · `/dev-android-compose` · html-to-native-map · design-compact · sa-compact |

## Handoff next

1. Dev: T-IOS-CV rồi T-AND-CV (parallel OK) · write `implement/ios.md` · `implement/android.md`
2. QA: T-QA-CV-01 · `qa/scenarios.md` · e2e-qa-mobile
3. Review: `review/findings.md`

## Notes

- `changeScope=new_page` · packKind=`sheet` · formPattern=search list + add/edit form
- autoApprove ON · design_confirm=approve · solution_confirm=approve · route_confirm=approve
- e2eQa ON — **queued** QA · **cấm** e2e / start:std / yarn build ở TL
- Gaps closed by Dev: GAP-MOB-CV-NAV/SCR/API/LIST/FORM/OFF + GAP-F-CV-VAL
- Dev handoff: iOS trước (native cwd) rồi Android · compact `handoff/team_lead-compact.md`

## Full paths

- task: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/task/cau-hinh-chuc-vu.md`
- route_confirm: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/task/route_confirm.md`
- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/STATUS.md`
- design: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/ui/design.md`
- html-to-native-map: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/ui/html-to-native-map.md`
- solution: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/be/solution-discovery.md`
- prior compact: `handoff/{data_analy,po,design,sa}-compact.md`

## Version meta

skillId=agent-tl-mobile · skillVersion=2026.11.18.1 · workflowVersion=2026.11.18.1 · generatedAt=2026-11-19T18:35:00.000Z · analyHash=sha256:chuc-vu-analy-20261119a · bffContentHash=sha256:chuc-vu-bff-20261119a
