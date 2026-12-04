# Team lead — Task — cuc-dbvn

| Field | Value |
|-------|-------|
| feature | `cuc-dbvn` |
| title | [Mobile] Cục DBVN — hub hoạt động quản lý / bảo trì |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `done` |
| packKind | **`hub`** |
| formPattern | **N/A** (hub · no submit · Leave dirty N/A) |
| changeScope | `new_page` (native · URL-MAP `/cuc/dbvn` · api —) |
| stack | `native_dual` |
| thisAction | **Hub `#sc-cuc-dbvn`** only · 6 HubRow = sibling enqueue · **cấm** gộp sibling (`GAP-MOB-ACT-01/02`) |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · **none** trên slug |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| prior · data_analy | **confirmed** · `handoff/data_analy-compact.md` · contentHash `sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` |
| prior · design | **confirmed** · dual proto · `real_view_parity=v1` · `handoff/design-compact.md` · `design_confirm=approve` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `solution_confirm=approve` · `task_32913f61` |
| autoApprove | **ON** |
| e2eQa | ON — queued QA · **cấm** e2e / `start:std` ở TL |
| taskId | `task_e2ef42c1` |
| updatedAt | `2026-11-18T21:15:00.000Z` |

**Cấm:** implement code ở TL · gộp iOS+Android 1 id · gộp 6 row sibling screens · invent API/BFF / `api/v1/cuc/dbvn/*` · invent rootAsset · `T-BE` khi Step 4b N/A · Lưu/submit trên slug · `mfeStdUrl` · ERP.* · `UIAlert` / `AlertDialog` · WebView HTML prototype · auto-start sibling `pending_confirm` (`GAP-MOB-ACT-06`).

---

## Repo / route confirm (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.iOS` exists |
| `android_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.Android` exists |
| `be_repo_confirm` | **confirm** — WebService exists · **không** align BE ở TL |
| `route_confirm` | **approve** — slug `cuc-dbvn` · deep link `/cuc/dbvn` · screen `#sc-cuc-dbvn` / `LAY-HUB` · `data-testid=cuc-home` · content push từ `#sc-cuc` doorWork · shell-tabs = `shared_kit` · **cấm** invent tab |
| `scaffold_new` | **N/A** — repos sẵn · **không** `/mobile-app-architecture` |
| kit | **reuse** HubRow / Chip / BackButton / Image / Text per `ui/html-to-native-map.md` · `T-KIT` **n/a** |
| Step 4b / `T-BE-*` | **n/a** — BFF none · API catalog none · **cấm** BE align / migration / `/new-endpoint` ở TL |

### route_confirm detail (route_a)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Auth · từ `#sc-cuc` tap **doorWork** → push `#sc-cuc-dbvn` / `DES-MOB-CUC-DBVN` · back `navBack` → pop `cuc` · 6 HubRow sibling chưa ship → `LinmToast` **đúng nhãn** · **không** mở màn sibling · `viewChip` optional `canPickRole` → role-gate |
| route_b | — không dùng (`mfeStdUrl` / deep-link web) |
| route_c | — không dùng (không invent tab DBVN) |

IA: `cuc → push cuc-dbvn → pop cuc`. Parent `CucViewModel` đã `openDoor(slug: "cuc-dbvn", path: "/cuc/dbvn", requiresAuth: true)` dual — Dev **wire destination** + register route · **cấm** reimplement Cuc hub ngoài wire.

---

## Live gap (TL audit)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-cuc-dbvn` | **MISSING** — không `Presentation/Features/CucDbvn/*` | **T-IOS-CUC-DBVN** |
| Android `#sc-cuc-dbvn` | **MISSING** — không `presentation/feature/cucdbvn/*` | **T-AND-CUC-DBVN** |
| Parent doorWork → `/cuc/dbvn` | **DELTA** — iOS/Android `openDoor` + Session path comment **đã có** · destination **chưa** | wire push trong T-IOS + T-AND |
| Router / deep link `/cuc/dbvn` | **MISSING** register | Dev thêm route dual |
| New BE endpoint / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |
| Kit hub | dual kit + map Design | Dev **cấm** raw grid · **cấm** `T-KIT-*` |
| Sibling 6 × `pending_confirm` | backlog | **cấm** auto start |

---

## Tasks

| id | layer | deps | status | title |
|----|-------|------|--------|-------|
| T-IOS-CUC-DBVN | ios | SA · route_a | pending | Hub title + hero + 6 HubRow + viewChip + navBack · auth · toast sibling |
| T-AND-CUC-DBVN | android | SA · route_a | pending | Same field/zone dual |
| T-BE-* | be | — | **n/a** | Step 4b N/A · no new endpoint |
| T-KIT-* | kit | — | **n/a** | kit reuse |
| T-QA-CUC-DBVN | qa | T-IOS · T-AND | pending | `/agent-qa-mobile` · e2e-qa-mobile · **cấm** TL/Dev chạy |

### T-IOS-CUC-DBVN

| Field | Value |
|-------|-------|
| layer | `ios` |
| source.repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| feature path | `Presentation/Features/CucDbvn/*` (hub pack) |
| devSlash | **`/agent-dev-ios`** |
| skills | `/dev-ios-swiftui` · `/ios-new-screen` · kit cite Design `ui/html-to-native-map.md` · `LinmTokens` |
| ssot.zones | DES-MOB-CUC-DBVN · DES-MOB-CUC-DBVN-HERO · DES-MOB-CUC-DBVN-ROWS · DES-MOB-CUC-DBVN-CHIP · `#sc-cuc-dbvn` · `LAY-HUB` · `data-testid=cuc-home` |
| inventory | pageTitleL1/L2 · heroPhoto (decorative · map:none) · rowPlan · rowPatrol · rowAccept · rowStorm · rowSafety · rowReport · viewChip · navBack |
| APIs | **none** (static LOOKUP + auth + nav) |
| kit reuse | HubRow / Chip / BackButton / Image / Text · shell-tabs `shared_kit` · **cấm** task control mới |
| nav | entry từ Cuc doorWork `/cuc/dbvn` (auth) · back → `cuc` · rows → toast nhãn đến khi sibling ship · **cấm** implement sibling |
| offline | hub **vẫn mở** · static LOOKUP · **cấm** queue · **cấm** native alert |
| DoD | `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** (+ iPad nếu family) PASS · zone parity v1 · 6 rows · auth gate · dual copy LOOKUP ≥16 · ghi `implement/ios.md` · **cấm** WebView HTML · **cấm** e2e ở Dev |

### T-AND-CUC-DBVN

| Field | Value |
|-------|-------|
| layer | `android` |
| source.repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| feature path | `presentation/feature/cucdbvn/*` |
| devSlash | **`/agent-dev-android`** |
| skills | `/dev-android-compose` · `/android-new-screen` · kit cite Design `ui/html-to-native-map.md` · `LinmTokens` |
| ssot.zones | same DES-MOB-CUC-DBVN · HERO · ROWS · CHIP · `#sc-cuc-dbvn` · `LAY-HUB` |
| inventory | same pageTitle* · heroPhoto · row* · viewChip · navBack |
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

---

## Sibling enqueue (không start ở TL)

| slug | status | note |
|------|--------|------|
| `cuc-ke-hoach` | pending_confirm | rowPlan · GAP-MOB-ACT-06 |
| `cuc-tuan` | pending_confirm | rowPatrol |
| `cuc-nghiem-thu` | pending_confirm | rowAccept |
| `cuc-thien-tai` | pending_confirm | rowStorm |
| `cuc-atgt` | pending_confirm | rowSafety |
| `cuc-bao-cao` | pending_confirm | rowReport |

**Cấm** pack sibling submit/API vào `task/cuc-dbvn.md` · **cấm** auto-start sibling.

---

## QA handoff (queued — không chạy ở TL)

| Field | Value |
|-------|-------|
| T-QA | hub smoke · title LOOKUP · hero · 6 rows toast · viewChip role-gate · navBack · offline open · dual parity · auth from cuc |
| e2e | `yarn e2e-qa-mobile` khi `/agent-qa*` · sim 6.9" + emulator · PNG `qa/store/cuc-dbvn` |
| **cấm** | `mfeStdUrl` · `yarn start:std` · TL/Dev chạy Maestro |

---

## Notes

- changeScope=`new_page`
- contentHash `sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54` (hash skip · prior chain)
- Next: `/agent-dev-ios` + `/agent-dev-android` (roleOnly riêng) · rồi QA
- reviewUrlIos=`specs/cuc-dbvn/ui/prototype/ios/index.html#sc-cuc-dbvn`
- reviewUrlAndroid=`specs/cuc-dbvn/ui/prototype/android/index.html#sc-cuc-dbvn`

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-tl-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T21:15:00.000Z |
| versionGate | ok |
| contentHash | sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54 |
| status | done |
