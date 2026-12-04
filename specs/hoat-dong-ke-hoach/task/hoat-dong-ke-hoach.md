# Team lead — Task — hoat-dong-ke-hoach

| Field | Value |
|-------|-------|
| feature | `hoat-dong-ke-hoach` |
| title | [Mobile] Hoạt động — hub Kế hoạch bảo trì |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `done` |
| packKind | **`hub`** |
| formPattern | **N/A** (hub · no submit · Leave dirty N/A) |
| changeScope | `new_page` (native · URL-MAP `/hoat-dong/ke-hoach` · api —) |
| stack | `native_dual` |
| thisAction | **Hub `#sc-hoat-dong-ke-hoach`** only · planInfo nav sibling · 12 kid placeholders no-op · **cấm** invent kid BY-URL / work-orders bind hub (`GAP-MOB-ACT-01/02`) |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · **none** trên slug |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| prior · data_analy | **confirmed** · `handoff/data_analy-compact.md` · contentHash `sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` |
| prior · design | **confirmed** · dual proto · `real_view_parity=v1` · `handoff/design-compact.md` · `design_confirm=approve` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `solution_confirm=approve` · `task_309fbf8c` |
| autoApprove | **ON** |
| e2eQa | ON — queued QA · **cấm** e2e / `start:std` ở TL |
| taskId | `task_17f2e0a6` |
| updatedAt | `2026-11-20T06:55:00.000Z` |

**Cấm:** implement code ở TL · gộp iOS+Android 1 id · invent kid BY-URL / NavLink · bind `work-orders` trên hub · invent `api/v1/hoat-dong/ke-hoach/*` · toolbar-export · `T-BE` khi Step 4b N/A · Lưu/submit · `mfeStdUrl` · ERP.* · `UIAlert` / `AlertDialog` · WebView HTML prototype · overwrite twin `CucKeHoach` / PlanHub shared · auto-start sibling `hoat-dong-ke-hoach-thong-tin`.

---

## Repo / route confirm (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.iOS` exists |
| `android_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.Android` exists |
| `be_repo_confirm` | **confirm** — WebService exists · **không** align BE ở TL |
| `route_confirm` | **approve** — slug `hoat-dong-ke-hoach` · deep link `/hoat-dong/ke-hoach` · screen `#sc-hoat-dong-ke-hoach` / `LAY-PLAN` / `PH-HUB` · `data-testid=hoat-dong-ke-hoach` · content push từ `#sc-hoat-dong` rowPlan · shell-tabs = `shared_kit` · **cấm** invent tab |
| `scaffold_new` | **N/A** — repos sẵn · **không** `/mobile-app-architecture` |
| kit | **reuse** LinmTopBar · HubRow · Accordion · PlaceholderRow · BackButton · Text · icons cal/info/road per `ui/html-to-native-map.md` · `T-KIT` **n/a** |
| Step 4b / `T-BE-*` | **n/a** — BFF none · API catalog none · **cấm** BE align / migration / `/new-endpoint` ở TL |

### route_confirm detail (route_a)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Auth · từ `#sc-hoat-dong` tap **rowPlan** → push `#sc-hoat-dong-ke-hoach` / `DES-MOB-HDKH` · back `navBack` → pop `hoat-dong` · `rowPlanInfo` → push `hoat-dong-ke-hoach-thong-tin` (sibling pending_confirm · wire nav khi sibling ship; đến lúc đó toastSibling OK nếu Design cho phép) · 12 kid PlaceholderRow → **no-op** (pending · caption) · `?focus=` query → open zone + scroll kid |
| route_b | — không dùng (`mfeStdUrl` / deep-link web) |
| route_c | — không dùng (không invent tab) |

IA: `hoat-dong → push hoat-dong-ke-hoach → pop hoat-dong` · `hoat-dong-ke-hoach → push hoat-dong-ke-hoach-thong-tin` (khi sibling ready). Parent `HoatDong` live: `rowPlan` **toastSibling** — Dev **đổi wire** push `/hoat-dong/ke-hoach` + register FeatureDeepLink · **cấm** reimplement HoatDong ngoài wire rowPlan. Twin `cuc-ke-hoach` **cite share PlanHubPage** pattern · **cấm** overwrite `CucKeHoach/*`.

---

## Live gap (TL audit)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-hoat-dong-ke-hoach` | **MISSING** — không `Presentation/Features/HoatDongKeHoach/*` (chỉ parent `HoatDong` + twin `CucKeHoach`) | **T-IOS-HOAT-DONG-KE-HOACH** |
| Android `#sc-hoat-dong-ke-hoach` | **MISSING** — không `presentation/feature/hoatdongkehoach/*` | **T-AND-HOAT-DONG-KE-HOACH** |
| Parent rowPlan → `/hoat-dong/ke-hoach` | **DELTA** — dual `toastSibling("hoat-dong-ke-hoach")` · chưa push | wire push trong T-IOS + T-AND |
| Router / deep link `/hoat-dong/ke-hoach` | **MISSING** | Dev register route dual · **cấm** collide `hoat-dong/ke-hoach/thong-tin` |
| New BE endpoint / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |
| Kit hub | dual kit + map Design · cite twin PlanHub | Dev **cấm** raw grid · **cấm** `T-KIT-*` · **cấm** overwrite twin |
| Sibling `hoat-dong-ke-hoach-thong-tin` | pending_confirm | **cấm** auto start |
| 12 kid placeholders | no BY-URL | **cấm** invent route / enqueue kid |

---

## Tasks

| id | layer | deps | status | title |
|----|-------|------|--------|-------|
| T-IOS-HOAT-DONG-KE-HOACH | ios | SA · route_a | pending | Hub title + planInfo HubRow + 4 Accordion × 3 PlaceholderRow + focus · navBack · auth · wire parent rowPlan |
| T-AND-HOAT-DONG-KE-HOACH | android | SA · route_a | pending | Same field/zone dual |
| T-BE-* | be | — | **n/a** | Step 4b N/A · no new endpoint |
| T-KIT-* | kit | — | **n/a** | kit reuse · twin PlanHub cite |
| T-QA-HOAT-DONG-KE-HOACH | qa | T-IOS · T-AND | pending | `/agent-qa-mobile` · e2e-qa-mobile · **cấm** TL/Dev chạy |

### T-IOS-HOAT-DONG-KE-HOACH

| Field | Value |
|-------|-------|
| layer | `ios` |
| source.repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| feature path | `Presentation/Features/HoatDongKeHoach/*` (hub pack) |
| twin cite | `Presentation/Features/CucKeHoach/*` · share PlanHubPage pattern · **cấm** overwrite |
| devSlash | **`/agent-dev-ios`** |
| skills | `/dev-ios-swiftui` · `/ios-new-screen` · kit cite Design `ui/html-to-native-map.md` · `LinmTokens` |
| ssot.zones | DES-MOB-HDKH · DES-MOB-HDKH-PLAN-INFO · DES-MOB-HDKH-ZONES · DES-MOB-HDKH-KIDS · `#sc-hoat-dong-ke-hoach` · `LAY-PLAN` · `PH-HUB` · `data-testid=hoat-dong-ke-hoach` |
| inventory | pageTitle · navBack · rowPlanInfo · zone1..4 · kidRoutine/Periodic/Emergency ×4 · pendingCopy · focus query |
| APIs | **none** (static LOOKUP + auth + nav) · **cấm** bind work-orders trên hub · cite sibling thong-tin GET riêng khi ship |
| kit reuse | LinmTopBar · HubRow · Accordion · PlaceholderRow · BackButton · Text · icons cal/info/road · shell-tabs `shared_kit` · **cấm** task control mới |
| nav | entry từ HoatDong rowPlan `/hoat-dong/ke-hoach` (auth) · back → `hoat-dong` · rowPlanInfo → `hoat-dong-ke-hoach-thong-tin` (pending_confirm) · kids → no-op pending · focus open zone1 default + scroll |
| offline | hub **vẫn mở** · static LOOKUP · **cấm** queue · **cấm** native alert |
| DoD | `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** (+ iPad nếu family) PASS · zone parity v1 · title LOOKUP · planInfo nav · 4 accordion · 12 placeholder · focus · auth · ghi `implement/ios.md` · **cấm** WebView HTML · **cấm** e2e ở Dev |

### T-AND-HOAT-DONG-KE-HOACH

| Field | Value |
|-------|-------|
| layer | `android` |
| source.repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| feature path | `presentation/feature/hoatdongkehoach/*` |
| twin cite | `presentation/feature/cuckehoach/*` · share PlanHubPage pattern · **cấm** overwrite |
| devSlash | **`/agent-dev-android`** |
| skills | `/dev-android-compose` · `/android-new-screen` · kit cite Design `ui/html-to-native-map.md` · `LinmTokens` |
| ssot.zones | same DES-MOB-HDKH · PLAN-INFO · ZONES · KIDS · `#sc-hoat-dong-ke-hoach` · `LAY-PLAN` · `PH-HUB` |
| inventory | same pageTitle · navBack · rowPlanInfo · zone* · kid* · pendingCopy · focus |
| APIs | **none** |
| kit reuse | same dual kit / shell-tabs |
| nav / offline | same deep link + auth · hub open offline · **cấm** `AlertDialog` block |
| DoD | `./gradlew :app:assembleDebug` PASS · zone parity v1 · ghi `implement/android.md` · **cấm** e2e ở Dev |

---

## API / BFF (cite SA — no delta)

| id | Method path | Owner |
|----|-------------|-------|
| — | — | **none** · BFF none · FormMode↔API hub **N/A** |

Gates: TZ=`tz_na` · XCO=`xco_na` · SHARE=`share_na`. Offline: no queue. Store: N/A signup · family 1 cấm iPad claim.

Sibling cite (không bind hub): `hoat-dong-ke-hoach-thong-tin` GET work-orders (khi ship).

---

## Sibling / twin enqueue (không start ở TL)

| slug | status | note |
|------|--------|------|
| `cuc-ke-hoach` | **shipped** (twin cite) | share PlanHubPage · **cấm** overwrite |
| `hoat-dong-ke-hoach-thong-tin` | pending_confirm | rowPlanInfo nav · **cấm** auto start |
| 12 kid (BD TX / SC ĐK / SC ĐX ×4) | pending · no BY-URL | PlaceholderRow no-op · **cấm** invent route / enqueue |

**Cấm** pack sibling/kid submit/API vào `task/hoat-dong-ke-hoach.md` · **cấm** auto-start sibling.

---

## QA handoff (queued — không chạy ở TL)

| Field | Value |
|-------|-------|
| T-QA | hub smoke · title LOOKUP · planInfo nav · 4 accordion · 12 placeholder pendingCopy · focus · navBack · offline open · dual parity · auth from hoat-dong |
| e2e | `yarn e2e-qa-mobile` khi `/agent-qa*` · sim 6.9" + emulator · PNG `qa/store/hoat-dong-ke-hoach` |
| **cấm** | `mfeStdUrl` · `yarn start:std` · TL/Dev chạy Maestro |

---

## Notes

- changeScope=`new_page`
- contentHash `sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9` (hash skip · prior chain)
- Next: `/agent-dev-ios` + `/agent-dev-android` (roleOnly riêng) · rồi QA
- reviewUrlIos=`specs/hoat-dong-ke-hoach/ui/prototype/ios/index.html#sc-hoat-dong-ke-hoach`
- reviewUrlAndroid=`specs/hoat-dong-ke-hoach/ui/prototype/android/index.html#sc-hoat-dong-ke-hoach`

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-tl-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T06:55:00.000Z |
| versionGate | ok |
| contentHash | sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9 |
| status | done |
