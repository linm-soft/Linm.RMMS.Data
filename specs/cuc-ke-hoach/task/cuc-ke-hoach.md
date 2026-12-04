# Team lead — Task — cuc-ke-hoach

| Field | Value |
|-------|-------|
| feature | `cuc-ke-hoach` |
| title | [Mobile] Cục — hub Kế hoạch bảo trì |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `done` |
| packKind | **`hub`** |
| formPattern | **N/A** (hub · no submit · Leave dirty N/A) |
| changeScope | `new_page` (native · URL-MAP `/cuc/ke-hoach` · api —) |
| stack | `native_dual` |
| thisAction | **Hub `#sc-cuc-ke-hoach`** only · planInfo nav sibling · 12 kid placeholders no-op · **cấm** invent kid BY-URL / work-orders bind hub (`GAP-MOB-ACT-01/02`) |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · **none** trên slug |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| prior · data_analy | **confirmed** · `handoff/data_analy-compact.md` · contentHash `sha256:a62b41cdae3d7c811291017721778c2717abcb2a69eb05e804addd789fd89ca0` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` |
| prior · design | **confirmed** · dual proto · `real_view_parity=v1` · `handoff/design-compact.md` · `design_confirm=approve` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `solution_confirm=approve` · `task_4256d9b6` |
| autoApprove | **ON** |
| e2eQa | ON — queued QA · **cấm** e2e / `start:std` ở TL |
| taskId | `task_2ef210bb` |
| updatedAt | `2026-11-19T06:20:00.000Z` |

**Cấm:** implement code ở TL · gộp iOS+Android 1 id · invent kid BY-URL / NavLink · bind `work-orders` trên hub · invent `api/v1/cuc/ke-hoach/*` · toolbar-export · `T-BE` khi Step 4b N/A · Lưu/submit · `mfeStdUrl` · ERP.* · `UIAlert` / `AlertDialog` · WebView HTML prototype · auto-start twin `hoat-dong-ke-hoach` (`GAP-MOB-ACT-06`).

---

## Repo / route confirm (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.iOS` exists |
| `android_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.Android` exists |
| `be_repo_confirm` | **confirm** — WebService exists · **không** align BE ở TL |
| `route_confirm` | **approve** — slug `cuc-ke-hoach` · deep link `/cuc/ke-hoach` · screen `#sc-cuc-ke-hoach` / `LAY-PLAN` / `PH-HUB` · `data-testid=cuc-ke-hoach` · content push từ `#sc-cuc-dbvn` rowPlan · shell-tabs = `shared_kit` · **cấm** invent tab |
| `scaffold_new` | **N/A** — repos sẵn · **không** `/mobile-app-architecture` |
| kit | **reuse** LinmTopBar · HubRow · Accordion · PlaceholderRow · BackButton · Text · icons cal/info/road per `ui/html-to-native-map.md` · `T-KIT` **n/a** |
| Step 4b / `T-BE-*` | **n/a** — BFF none · API catalog none · **cấm** BE align / migration / `/new-endpoint` ở TL |

### route_confirm detail (route_a)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Auth · từ `#sc-cuc-dbvn` tap **rowPlan** → push `#sc-cuc-ke-hoach` / `DES-MOB-CUC-KE-HOACH` · back `navBack` → pop `cuc-dbvn` · `rowPlanInfo` → push `cuc-ke-hoach-thong-tin` (sibling đã ship) · 12 kid PlaceholderRow → **no-op** (pending · không toast bắt buộc nếu Design chỉ caption) · `?focus=` query → open zone + scroll kid |
| route_b | — không dùng (`mfeStdUrl` / deep-link web) |
| route_c | — không dùng (không invent tab) |

IA: `cuc-dbvn → push cuc-ke-hoach → pop cuc-dbvn` · `cuc-ke-hoach → push cuc-ke-hoach-thong-tin`. Parent `CucDbvn` live: `rowPlan` **toastSibling** — Dev **đổi wire** push `/cuc/ke-hoach` + register FeatureDeepLink · **cấm** reimplement CucDbvn ngoài wire rowPlan.

---

## Live gap (TL audit)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-cuc-ke-hoach` | **MISSING** — không `Presentation/Features/CucKeHoach/*` (chỉ ThongTin*) | **T-IOS-CUC-KE-HOACH** |
| Android `#sc-cuc-ke-hoach` | **MISSING** — không `presentation/feature/cuckehoach/*` | **T-AND-CUC-KE-HOACH** |
| Parent rowPlan → `/cuc/ke-hoach` | **DELTA** — dual `toastSibling("cuc-ke-hoach")` · chưa push | wire push trong T-IOS + T-AND |
| Router / deep link `/cuc/ke-hoach` | **MISSING** (có `thong-tin` path · **không** hub) | Dev register route dual · **cấm** collide `cuc/ke-hoach/thong-tin` |
| New BE endpoint / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |
| Kit hub | dual kit + map Design | Dev **cấm** raw grid · **cấm** `T-KIT-*` |
| Twin `hoat-dong-ke-hoach` | pending_confirm | **cấm** auto start |
| 12 kid placeholders | no BY-URL | **cấm** invent route / enqueue kid |

---

## Tasks

| id | layer | deps | status | title |
|----|-------|------|--------|-------|
| T-IOS-CUC-KE-HOACH | ios | SA · route_a | pending | Hub title + planInfo HubRow + 4 Accordion × 3 PlaceholderRow + focus · navBack · auth · wire parent rowPlan |
| T-AND-CUC-KE-HOACH | android | SA · route_a | pending | Same field/zone dual |
| T-BE-* | be | — | **n/a** | Step 4b N/A · no new endpoint |
| T-KIT-* | kit | — | **n/a** | kit reuse |
| T-QA-CUC-KE-HOACH | qa | T-IOS · T-AND | pending | `/agent-qa-mobile` · e2e-qa-mobile · **cấm** TL/Dev chạy |

### T-IOS-CUC-KE-HOACH

| Field | Value |
|-------|-------|
| layer | `ios` |
| source.repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| feature path | `Presentation/Features/CucKeHoach/*` (hub pack) |
| devSlash | **`/agent-dev-ios`** |
| skills | `/dev-ios-swiftui` · `/ios-new-screen` · kit cite Design `ui/html-to-native-map.md` · `LinmTokens` |
| ssot.zones | DES-MOB-CUC-KE-HOACH · DES-MOB-CKH-PLAN-INFO · DES-MOB-CKH-ZONES · DES-MOB-CKH-KIDS · `#sc-cuc-ke-hoach` · `LAY-PLAN` · `PH-HUB` · `data-testid=cuc-ke-hoach` |
| inventory | pageTitle · navBack · rowPlanInfo · zone1..4 · kidRoutine/Periodic/Emergency ×4 · pendingCopy · focus query |
| APIs | **none** (static LOOKUP + auth + nav) · **cấm** bind work-orders trên hub · cite sibling thong-tin GET riêng |
| kit reuse | LinmTopBar · HubRow · Accordion · PlaceholderRow · BackButton · Text · icons cal/info/road · shell-tabs `shared_kit` · **cấm** task control mới |
| nav | entry từ CucDbvn rowPlan `/cuc/ke-hoach` (auth) · back → `cuc-dbvn` · rowPlanInfo → `cuc-ke-hoach-thong-tin` · kids → no-op pending · focus open zone1 default + scroll |
| offline | hub **vẫn mở** · static LOOKUP · **cấm** queue · **cấm** native alert |
| DoD | `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** (+ iPad nếu family) PASS · zone parity v1 · title LOOKUP · planInfo nav · 4 accordion · 12 placeholder · focus · auth · ghi `implement/ios.md` · **cấm** WebView HTML · **cấm** e2e ở Dev |

### T-AND-CUC-KE-HOACH

| Field | Value |
|-------|-------|
| layer | `android` |
| source.repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| feature path | `presentation/feature/cuckehoach/*` |
| devSlash | **`/agent-dev-android`** |
| skills | `/dev-android-compose` · `/android-new-screen` · kit cite Design `ui/html-to-native-map.md` · `LinmTokens` |
| ssot.zones | same DES-MOB-CUC-KE-HOACH · PLAN-INFO · ZONES · KIDS · `#sc-cuc-ke-hoach` · `LAY-PLAN` · `PH-HUB` |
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

Sibling cite (không bind hub): `cuc-ke-hoach-thong-tin` GET work-orders.

---

## Sibling / twin enqueue (không start ở TL)

| slug | status | note |
|------|--------|------|
| `cuc-ke-hoach-thong-tin` | **shipped** (cite) | rowPlanInfo nav · **không** re-pack |
| `hoat-dong-ke-hoach` | pending_confirm | twin · GAP-MOB-ACT-06 · **cấm** auto start |
| 12 kid (BD TX / SC ĐK / SC ĐX ×4) | pending · no BY-URL | PlaceholderRow no-op · **cấm** invent route / enqueue |

**Cấm** pack twin/kid submit/API vào `task/cuc-ke-hoach.md` · **cấm** auto-start twin.

---

## QA handoff (queued — không chạy ở TL)

| Field | Value |
|-------|-------|
| T-QA | hub smoke · title LOOKUP · planInfo nav · 4 accordion · 12 placeholder pendingCopy · focus · navBack · offline open · dual parity · auth from cuc-dbvn |
| e2e | `yarn e2e-qa-mobile` khi `/agent-qa*` · sim 6.9" + emulator · PNG `qa/store/cuc-ke-hoach` |
| **cấm** | `mfeStdUrl` · `yarn start:std` · TL/Dev chạy Maestro |

---

## Notes

- changeScope=`new_page`
- contentHash `sha256:a62b41cdae3d7c811291017721778c2717abcb2a69eb05e804addd789fd89ca0` (hash skip · prior chain)
- Next: `/agent-dev-ios` + `/agent-dev-android` (roleOnly riêng) · rồi QA
- reviewUrlIos=`specs/cuc-ke-hoach/ui/prototype/ios/index.html#sc-cuc-ke-hoach`
- reviewUrlAndroid=`specs/cuc-ke-hoach/ui/prototype/android/index.html#sc-cuc-ke-hoach`

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-tl-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T06:20:00.000Z |
| versionGate | ok |
| contentHash | sha256:a62b41cdae3d7c811291017721778c2717abcb2a69eb05e804addd789fd89ca0 |
| status | done |
