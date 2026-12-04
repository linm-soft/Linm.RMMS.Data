# Team lead — Task — trang-chu

| Field | Value |
|-------|-------|
| feature | `trang-chu` |
| title | [Mobile] Trang chủ — hub |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `done` |
| packKind | **`hub`** |
| formPattern | **N/A** (hub · no submit · Leave dirty N/A) |
| changeScope | `new_page` (native greenfield · web HomePage SSOT · BY-URL `/trang-chu`) |
| stack | `native_dual` |
| thisAction | **Hub Trang chủ** only · sibling = toast · **cấm** gộp sibling (`GAP-MOB-ACT-01/02`) |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `task_2a52ee21` |
| prior · design | **confirmed** · dual prototype · `real_view_parity=v1` |
| autoApprove | **ON** |
| e2eQa | ON — queued QA · **cấm** e2e / `start:std` ở TL |
| taskId | `task_04fd6e78` |
| updatedAt | `2026-11-18T12:10:00.000Z` |

**Cấm:** implement code ở TL · gộp iOS+Android 1 id · gộp sibling screens · invent `api/v1/home` / `HomeController` · `T-BE` khi Step 4b N/A · `mfeStdUrl` · overwrite peer pack `home` · ERP.*

---

## Repo / route confirm (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.iOS` exists |
| `android_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.Android` exists |
| `route_confirm` | **approve** — slug `trang-chu` · shell tab **Trang Chủ** · deep link `/trang-chu` · in-page guest `#sc-faq` / `#sc-privacy` · **không** enqueue sibling |
| `scaffold_new` | **N/A** — repos sẵn · **không** `/mobile-app-architecture` |
| kit | **reuse** dual map — `T-KIT` **n/a** · **cấm** `implement_kit` |
| Step 4b / `T-BE-*` | **n/a** — API-01…04 live · **cấm** BE align ở TL |

---

## Tasks

| id | layer | deps | status | title |
|----|-------|------|--------|-------|
| T-IOS-TRANG-CHU | ios | — | done | Hub HM-00…HM-06 + guest sheets · wire API-01…04 |
| T-AND-TRANG-CHU | android | — | done | Hub HM-00…HM-06 + guest sheets · wire API-01…04 |
| T-BE-* | be | — | **n/a** | Step 4b N/A · no new endpoint |
| T-KIT-* | kit | — | **n/a** | kit dual map sẵn |

### T-IOS-TRANG-CHU

| Field | Value |
|-------|-------|
| layer | `ios` |
| source.repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| feature path | `Presentation/Features/TrangChu/*` (hub pack) |
| devSlash | **`/agent-dev-ios`** |
| skills | `/dev-ios-swiftui` · `/ios-new-screen` · kit cite Design html-to-native-map |
| ssot.zones | DES-MOB-TC · HM-00…HM-06 · LAY-SUP · `#sc-faq` · `#sc-privacy` · DES-MOB-TABBAR |
| APIs | GET `auth/profile` · `notification/overview` · `integration/road-routes/search` · `integration/asset-types` |
| kit reuse | `LinmHomeGrid` · `LinmQuickActions` · `LinmWalletCard` · `LinmHomeTile` · `LinmQuickItem` · `LinmSectionLabel` · `LinmToast` · SignalQuality |
| nav | sibling tap → `LinmToast` VN label · **cấm** start `pending_confirm` · guest FAQ/privacy = local sheet |
| offline | hub **vẫn mở** · GET fail → guest/static / demo wallet · **cấm** queue · **cấm** native alert |
| DoD | `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · zone parity v1 · roleCaps filter · signal 4 hạng · **cấm** WebView HTML · **cấm** e2e ở Dev |

### T-AND-TRANG-CHU

| Field | Value |
|-------|-------|
| layer | `android` |
| source.repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| feature path | `presentation/feature/trangChu/*` |
| devSlash | **`/agent-dev-android`** |
| skills | `/dev-android-compose` · `/android-new-api-call` · kit cite Design html-to-native-map |
| ssot.zones | same DES-MOB-TC · HM-00…HM-06 · LAY-SUP · guest sheets · DES-MOB-TABBAR |
| APIs | same API-01…04 via Retrofit `ApiService` |
| kit reuse | same dual kit ids |
| nav / offline | same toast sibling · hub open offline · **cấm** `AlertDialog` block |
| DoD | `./gradlew assembleDebug` PASS · zone parity v1 · **cấm** e2e ở Dev |

---

## API / BFF (cite SA — no delta)

| id | Method path | Owner |
|----|-------------|-------|
| API-01 | GET `auth/profile` | Auth BFF + enrich |
| API-02 | GET `notification/overview` | BFF proxy |
| API-03 | GET `integration/road-routes/search` | Integration · page=1 pageSize=1 |
| API-04 | GET `integration/asset-types` | Integration · totalCount |

FormMode↔API: hub **N/A**. Gates: TZ=`tz_na` · XCO=`xco_na` · SHARE=`n/a`.

---

## QA handoff (queued — không chạy ở TL)

| Field | Value |
|-------|-------|
| T-QA | hub smoke guest+staff · API fail→demo · toast sibling · signal 4 hạng |
| e2e | `yarn e2e-qa-mobile` khi `/agent-qa*` · sim 6.9" + emulator |
| **cấm** | `mfeStdUrl` · `yarn start:std` · TL/Dev chạy Maestro |

---

## Notes

- changeScope=`new_page`
- peer pack `home` **keep separate**
- contentHash `sha256:261b4d38c8238b767ff672501a65b05fc8002071e32755239bd197db58816f9b` (hash skip)
- Next: `/agent-dev-ios` + `/agent-dev-android` (roleOnly riêng) · rồi QA

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-tl-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-18T12:10:00.000Z |
| versionGate | ok |
| contentHash | sha256:261b4d38c8238b767ff672501a65b05fc8002071e32755239bd197db58816f9b |
| status | done |
