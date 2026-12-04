# Team lead — Task — xac-nhan-tuyen (mobile)

> Status: **confirmed** · `/agent-tl-mobile` · autoApprove route_confirm · 2026-11-19T16:50:00.000Z · task `task_827009f6`

| Field | Value |
|-------|-------|
| feature | `xac-nhan-tuyen` |
| title | [Mobile] Xác nhận tuyến |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` (sheet write confirm · **cấm** typed CRUD) |
| packKind | **`sheet`** |
| stack | `native_dual` |
| formPattern | multi-row RouteChainage + manager checkbox + primary confirm |
| Feature Kind | sheet · **cấm** Kind web / Lin* / mfeStdUrl |
| route_confirm | **approve** (autoApprove=ON) — shell `needsRouteConfirm` · sibling `toi-ly-trinh?cap-nhat=1` → `/xac-nhan-tuyen` · success !updating→`/trang-chu` · updating→`/toi/ly-trinh` |
| autoApprove | **ON** |
| e2eQa | ON — queued `/agent-qa*` only · `yarn e2e-qa-mobile` · **cấm** TL/Dev chạy e2e / `start:std` |
| Step 4b | **SKIP** · `be_repo_confirm=rmms` · migration **none** · BFF/WebService **no change** |
| T-BE | **n/a** — ConfirmRoute + profile enrich + road-routes/search **live** · **cấm** invent `xac-nhan-tuyen` / ERP.* |
| scaffold | **không** — repos có sẵn · **không** `/mobile-app-architecture` |
| thisAction | Sheet ROUTE-CONFIRM only · GET profile hydrate · POST route-confirm · search · **không** gộp `toi-ly-trinh` |
| prior · data_analy | **confirmed** · `task_2831f496` · analyHash `sha256:xnt-hint-20261119a` |
| prior · po | **confirmed** · `po/requirement.md` · `task_3ba38842` · AC-XNT-01..12 |
| prior · design | **confirmed** · dual proto · `design_confirm=approve` · `task_f146a06b` · real_view_parity=v1 |
| prior · sa | **confirmed** · `solution_confirm=approve` · `task_f529b81d` · bffContentHash `sha256:xnt-bff-20261119a` |
| taskId | `task_827009f6` |
| skillVersion | `2026.11.18.1` |
| rulesVersion | `2026.11.15.2` |
| analyHash | `sha256:xnt-hint-20261119a` |
| bffContentHash | `sha256:xnt-bff-20261119a` |
| updatedAt | `2026-11-19T16:50:00.000Z` |

**Cấm:** `ERP.Service.*` · invent `api/v1/xac-nhan-tuyen` · typed CRUD · filter/export · GIS draw · `mfeStdUrl` · raw `UIAlert`/`AlertDialog` · gộp `toi-ly-trinh` · Step 4b / migration · queue write offline · yarn build|e2e|start:std ở TL.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm=confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm=confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN Integration · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| Auth live | bearer same BFF · GET `auth/profile` · POST `integration/users/me/route-confirm` · GET `integration/road-routes/search` |
| kit | `LinmLargeTitle`/`TopBar` · `LinmCheckbox` · RouteChainage shared · `LinmPrimaryButton` · formError dual · **không** `T-KIT-*` mới (`kit_missing_confirm=implement_kit`) |
| changeScope | `new_page` |
| demo | **N/A** · peerStdUrl= — · **cấm mfeStdUrl** |

### route_xac_nhan_tuyen (autoApprove=ON)

| | |
|--|--|
| Parent | Shell gate `needsRouteConfirm` · sibling `toi-ly-trinh` CTA `?cap-nhat=1` |
| Deep link | `/xac-nhan-tuyen` · query `cap-nhat=1` = updating mode |
| Screen | S-XNT-01 · `DES-MOB-ROUTE-CONFIRM` · `ROUTE-CONFIRM` · `data-feature=web-rmms-route-confirm` · `data-testid=rmms-route-confirm-page` |
| Tab bar | **hidden** |
| Back | shell/sibling context · updating → back `toi/ly-trinh` when applicable |
| Nav out | success !updating → `/trang-chu` · updating → `/toi/ly-trinh` |
| Refresh | onAppear GET `auth/profile` hydrate segments + isDeclaredManager + routeRequired |
| route_confirm | **approve** · file `task/route_confirm.md` |

---

## Live gap (TL audit)

| Surface | Live | TL task |
|---------|------|---------|
| BFF ConfirmRoute + Auth GetProfile enrich + road-routes/search | **DONE** (SA) | **T-BE** = **n/a** · verify keep · **cấm** Step 4b |
| iOS RouteConfirm screen + VM + hydrate/search/POST | **GAP-MOB-XNT-SCR/API** | **T-IOS-XNT** |
| Android RouteConfirm screen + VM + hydrate/search/POST | **GAP-MOB-XNT-SCR/API** | **T-AND-XNT** |
| Shell `needsRouteConfirm` → push `/xac-nhan-tuyen` | **GAP-MOB-XNT-NAV** | wire dual · hide tab bar |
| Sibling `toi-ly-trinh?cap-nhat=1` entry + success nav modes | **GAP-MOB-XNT-NAV-MODE** | dual · DEP-XNT closes on ship |
| Multi-row RouteChainage + add/remove + manager checkbox | **GAP-MOB-XNT-FORM** | dual · manager empty OK |
| Validate needOne / needRoute / kmOrder · formError | **GAP-F-XNT-01** | dual |
| Search road-routes + GPS locate optional soft | **GAP-MOB-XNT-SEARCH-GPS** | dual · locate soft-fail |
| Offline → block save + formError · no queue | **GAP-MOB-XNT-OFF** | dual |
| Kit LargeTitle/Checkbox/RouteChainage/PrimaryButton/formError | dual reuse / implement_kit | **cấm** raw alert |

---

## Screens / zones (ids)

- S-XNT-01 · DES-MOB-ROUTE-CONFIRM · ROUTE-CONFIRM · `data-feature=web-rmms-route-confirm` · `data-testid=rmms-route-confirm-page`
- Zones: pageTitle · lead · isManager · routeHint · route.routeCode · route.kmFrom · route.kmTo · route.locate · addRoute · removeRoute · save · formError
- filter=none · export=none · tabs=none · tabBar=hidden
- Prototype: `specs/xac-nhan-tuyen/ui/prototype/ios/index.html` · `…/android/index.html`
- Map cite: `specs/xac-nhan-tuyen/ui/html-to-native-map.md`
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/ui/prototype/ios/index.html`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/ui/prototype/android/index.html`
- real_view_parity=v1 · demo-parity PASS

## Inventory → fields

| id | label | controlHint | kit / notes |
|----|-------|-------------|-------------|
| pageTitle | Xác nhận / Cập nhật | LargeTitle | query `cap-nhat` |
| lead | lead copy | Text | static DES |
| isManager | Tôi là quản lý | Checkbox | POST `isManager` · hydrate `isDeclaredManager` |
| routeHint | needOne / managerHint | Text hint | `routeRequired` |
| route.routeCode | Tuyến đường | Search | GET road-routes/search |
| route.kmFrom / kmTo | Từ km / Đến km | Number | `segments[]` |
| route.locate | Lấy vị trí | Button | GPS optional soft |
| addRoute / removeRoute | Thêm / Xóa tuyến | Button secondary | client rows |
| save | Xác nhận | Button primary | POST route-confirm · busy |
| formError | validation / API | Text error | GAP-F-XNT-01 · offline |

## FormMode ↔ API

| FormMode / trigger | API | Task |
|--------------------|-----|------|
| view / hydrate S-XNT-01 | **API-01** GET `mobile-bff/api/v1/auth/profile` | T-IOS-XNT · T-AND-XNT |
| search route | **API-03** GET `mobile-bff/api/v1/integration/road-routes/search` | T-IOS-XNT · T-AND-XNT |
| save submit | **API-02** POST `mobile-bff/api/v1/integration/users/me/route-confirm` body `{ isManager, segments[] }` | T-IOS-XNT · T-AND-XNT |
| success 200 | !updating → `/trang-chu` · updating → `/toi/ly-trinh` | T-IOS-XNT · T-AND-XNT |
| fail / offline / validate | formError · **no** queue · block save | T-IOS-XNT · T-AND-XNT |
| locate | client GPS soft · **không** hard-block | T-IOS-XNT · T-AND-XNT |
| OUT | invent xac-nhan-tuyen · ERP.* · filter/export · typed CRUD · GIS | **out of scope** |

**T-BE-\* = n/a** · Step 4b **SKIP** · entity/migration **none** · SA reuse live BFF ConfirmRoute / profile / search.

## Tasks

| id | role | deps | repo | devSlash | skills | status | DoD |
|----|------|------|------|----------|--------|--------|-----|
| **T-IOS-XNT** | Dev | — | Linm.RMMS.Mobile.iOS | `/agent-dev-ios` · `/dev-ios-swiftui` | agent-dev-ios · kit map cite · offline require-net | pending | SwiftUI sheet `Presentation/Features/XacNhanTuyen` · zones DES-MOB-ROUTE-CONFIRM + inventory · GET API-01 hydrate · multi-row RouteChainage + checkbox · validate needOne/needRoute/kmOrder · manager empty OK · search API-03 · locate soft · POST API-02 live · busy · success nav modes · hide tab bar · formError offline (**cấm** UIAlert) · shell+sibling entry · field parity html-to-native-map · **cấm** mfeStdUrl / ERP.* / invent API · `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · write `implement/ios.md` |
| **T-AND-XNT** | Dev | — | Linm.RMMS.Mobile.Android | `/agent-dev-android` · `/dev-android-compose` | agent-dev-android · kit map cite · offline require-net | pending | Compose `presentation/feature/xac_nhan_tuyen` · parity dual kit · same API + zones · type ≥16 · formError (**cấm** AlertDialog) · **cấm** mfeStdUrl / ERP.* · `./gradlew` assembleDebug PASS · write `implement/android.md` |
| **T-BE-API** | — | — | — | — | — | **n/a** | ConfirmRoute + profile + search **live** · không đổi contract · **không** Dev BE turn |
| **T-BE-MIG** | — | — | — | — | — | **n/a** | Step 4b SKIP · migration none |
| **T-QA-XNT-01** | QA | T-IOS-XNT · T-AND-XNT | both | `/agent-qa-mobile` | e2e-qa-mobile | queued | scenarios AC-XNT-01..12 · hydrate/validate/manager/nav/POST fail/add-remove/search+locate/offline/dual · Maestro dual · store CAPTURE · e2eQa ON → `yarn e2e-qa-mobile` **chỉ** role QA |

### T-IOS-XNT detail (covers SA T-XNT-IOS-01..03)

- Screen: S-XNT-01 · DES-MOB-ROUTE-CONFIRM · ROUTE-CONFIRM
- Controls: pageTitle · lead · isManager · routeHint · route.* · add/remove · save · formError
- Networking: BFF only — GET profile · GET search · POST route-confirm · **cấm** app gọi WebService trực tiếp
- Offline: require network · block save · formError · **no** write queue
- GPS: locate optional soft-fail
- Nav: hide tab bar · !updating→`/trang-chu` · updating→`/toi/ly-trinh`
- Cite: `ui/html-to-native-map.md` · `ui/design.md` · `handoff/design-compact.md` · `handoff/sa-compact.md`

### T-AND-XNT detail (covers SA T-XNT-AND-01..03)

- Mirror T-IOS-XNT trên Compose · cùng zone ids · cùng BFF contract · cùng validate/offline/nav rules
- Cite cùng map/design/sa compact

### Explicit non-goals

- **cấm** invent `xac-nhan-tuyen` API · typed CRUD · filter · export · GIS draw
- **cấm** ERP.* / mfeStdUrl / yarn build|e2e|start:std ở TL
- **cấm** T-KIT-* (kit listed reuse · implement_kit nếu thiếu dual)
- **cấm** gộp iOS+Android thành 1 task id không tách
- **cấm** Step 4b / migration / T-BE implement
- **cấm** gộp implement `toi-ly-trinh` trên slug này · DEP-XNT closes when this ships

## Skills pack (Dev)

| Task | Must load |
|------|-----------|
| T-IOS-XNT | `/agent-dev-ios` · `/dev-ios-swiftui` · html-to-native-map · design-compact · sa-compact |
| T-AND-XNT | `/agent-dev-android` · `/dev-android-compose` · html-to-native-map · design-compact · sa-compact |

## Handoff next

1. Dev: T-IOS-XNT rồi T-AND-XNT (parallel OK) · write `implement/ios.md` · `implement/android.md`
2. QA: T-QA-XNT-01 · `qa/scenarios.md` · e2e-qa-mobile
3. Review: `review/findings.md`

## Notes

- `changeScope=new_page` · packKind=`sheet` · formPattern=multi-row RouteChainage + checkbox + POST
- autoApprove ON · design_confirm=approve · solution_confirm=approve · route_confirm=approve
- e2eQa ON — **queued** QA · **cấm** e2e / start:std / yarn build ở TL
- Gaps closed by Dev: GAP-MOB-XNT-NAV/SCR/API/FORM/SEARCH-GPS/OFF + GAP-F-XNT-01 · DEP-XNT on ship
- Dev handoff: iOS trước (native cwd) rồi Android · compact `handoff/team_lead-compact.md`

## Full paths

- task: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/task/xac-nhan-tuyen.md`
- route_confirm: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/task/route_confirm.md`
- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/STATUS.md`
- design: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/ui/design.md`
- html-to-native-map: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/ui/html-to-native-map.md`
- solution: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/be/solution-discovery.md`
- prior compact: `handoff/{data_analy,po,design,sa}-compact.md`

## Version meta

skillId=agent-tl-mobile · skillVersion=2026.11.18.1 · workflowVersion=2026.11.18.1 · generatedAt=2026-11-19T16:50:00.000Z · analyHash=sha256:xnt-hint-20261119a · bffContentHash=sha256:xnt-bff-20261119a
