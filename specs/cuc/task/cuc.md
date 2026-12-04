# Team lead — Task — cuc

| Field | Value |
|-------|-------|
| feature | `cuc` |
| title | [Mobile] Cục — public hub |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `done` |
| packKind | **`hub`** |
| formPattern | **N/A** (hub · no submit · Leave dirty N/A) |
| changeScope | `new_page` (native · URL-MAP `/cuc` · api —) |
| stack | `native_dual` |
| thisAction | **Hub Cục `#sc-cuc`** only · doors = sibling enqueue · **cấm** gộp sibling (`GAP-MOB-ACT-01/02`) |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · **none** trên slug |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `task_1f3a60c3` · `handoff/sa-compact.md` |
| prior · design | **confirmed** · dual prototype · `real_view_parity=v1` |
| autoApprove | **ON** |
| e2eQa | ON — queued QA · **cấm** e2e / `start:std` ở TL |
| taskId | `task_c1a4a014` |
| updatedAt | `2026-11-18T15:20:00.000Z` |

**Cấm:** implement code ở TL · gộp iOS+Android 1 id · gộp door sibling screens · invent API/BFF · `T-BE` khi Step 4b N/A · `mfeStdUrl` · ERP.*

---

## Repo / route confirm (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.iOS` exists |
| `android_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.Android` exists |
| `route_confirm` | **approve** — slug `cuc` · deep link `/cuc` · screen `#sc-cuc` / `LAY-M1` · `data-testid=cuc-public-home` · content (không shell-tab mới) · shell-tabs = `shared_kit` |
| `scaffold_new` | **N/A** — repos sẵn · **không** `/mobile-app-architecture` |
| kit | **reuse** shell-tabs / tokens · `T-KIT` **n/a** · **cấm** `implement_kit` |
| Step 4b / `T-BE-*` | **n/a** — BFF none · API catalog none · **cấm** BE align ở TL |

---

## Tasks

| id | layer | deps | status | title |
|----|-------|------|--------|-------|
| T-IOS-CUC | ios | — | pending | Hub brand + map stage + 3 HubDoor · auth gate info/work |
| T-AND-CUC | android | — | pending | Hub brand + map stage + 3 HubDoor · auth gate info/work |
| T-BE-* | be | — | **n/a** | Step 4b N/A · no new endpoint |
| T-KIT-* | kit | — | **n/a** | kit / shell-tabs reuse |

### T-IOS-CUC

| Field | Value |
|-------|-------|
| layer | `ios` |
| source.repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| feature path | `Presentation/Features/Cuc/*` (hub pack) |
| devSlash | **`/agent-dev-ios`** |
| skills | `/dev-ios-swiftui` · `/ios-new-screen` · kit cite Design `html-to-native-map.md` · `LinmTokens` (`typography-analy-qa.md`) |
| ssot.zones | DES-MOB-CUC · DES-MOB-CUC-BRAND · DES-MOB-CUC-DOORS · `#sc-cuc` · `LAY-M1` · `data-testid=cuc-public-home` |
| inventory | brandOrg · brandOrgEn · brandMark · homeMap (decorative · map:none) · doorInfo · doorWork · doorHot |
| APIs | **none** (static LOOKUP + nav) |
| kit reuse | shell-tabs `shared_kit` · HubDoor / Text / Image per html-to-native-map · **cấm** task control mới |
| nav | doorInfo → `/cuc-thong-tin` (auth) · doorWork → `/cuc-dbvn` (auth · Lock) · doorHot → `/cuc-duong-day-nong` · **cấm** implement sibling · siblings `pending_confirm` |
| offline | hub **vẫn mở** · static LOOKUP · **cấm** queue · **cấm** native alert |
| DoD | `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · zone parity v1 · dual brand copy · 3 doors · auth gate info/work · **cấm** WebView HTML · **cấm** e2e ở Dev · **T-QA-TAB-01** N/A (content · không tab index mới) |

### T-AND-CUC

| Field | Value |
|-------|-------|
| layer | `android` |
| source.repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| feature path | `presentation/feature/cuc/*` |
| devSlash | **`/agent-dev-android`** |
| skills | `/dev-android-compose` · `/android-new-screen` · kit cite Design `html-to-native-map.md` · `LinmTokens` |
| ssot.zones | same DES-MOB-CUC · BRAND · DOORS · `#sc-cuc` · `LAY-M1` |
| inventory | same brand* · homeMap · door* |
| APIs | **none** |
| kit reuse | same dual kit / shell-tabs |
| nav / offline | same door deep links + auth · hub open offline · **cấm** `AlertDialog` block |
| DoD | `./gradlew assembleDebug` PASS · zone parity v1 · **cấm** e2e ở Dev |

---

## API / BFF (cite SA — no delta)

| id | Method path | Owner |
|----|-------------|-------|
| — | — | **none** · BFF none · FormMode↔API hub **N/A** |

Gates: TZ=`tz_na` · XCO=`xco_na` · SHARE=`share_na`. Offline: no queue.

---

## Sibling enqueue (không start ở TL)

| slug | status | note |
|------|--------|------|
| `cuc-thong-tin` | pending_confirm | doorInfo · GAP-MOB-ACT-06 |
| `cuc-dbvn` | pending_confirm | doorWork · GAP-MOB-ACT-06 |
| `cuc-duong-day-nong` | pending_confirm | doorHot · analy sibling done |

**Cấm** pack sibling submit/API vào `task/cuc.md` · **cấm** auto-start sibling.

---

## QA handoff (queued — không chạy ở TL)

| Field | Value |
|-------|-------|
| T-QA | hub smoke · brand LOOKUP · 3 doors · auth gate info/work · offline open · dual parity |
| e2e | `yarn e2e-qa-mobile` khi `/agent-qa*` · sim 6.9" + emulator |
| **cấm** | `mfeStdUrl` · `yarn start:std` · TL/Dev chạy Maestro |

---

## Notes

- changeScope=`new_page`
- contentHash `sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc` (hash skip · prior chain)
- Next: `/agent-dev-ios` + `/agent-dev-android` (roleOnly riêng) · rồi QA

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-tl-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T15:20:00.000Z |
| versionGate | ok |
| contentHash | sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc |
| status | done |
