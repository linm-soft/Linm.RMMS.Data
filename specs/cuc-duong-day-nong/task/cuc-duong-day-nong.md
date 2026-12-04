# Team lead — Task — cuc-duong-day-nong

| Field | Value |
|-------|-------|
| feature | `cuc-duong-day-nong` |
| title | [Mobile] Cục — Đường dây nóng (hotline sheet) |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `done` |
| packKind | **`sheet`** |
| formPattern | **N/A** (static sheet · no submit · Leave dirty N/A) |
| changeScope | `new_page` (native · web `HotlinePage` peer `/cuc/duong-day-nong`) |
| stack | `native_dual` |
| thisAction | **Hotline sheet** only · CTA `phan-anh` = NavLink cite · **cấm** gộp sibling form (`GAP-MOB-ACT-01/02` · `GAP-MOB-ACT-06`) |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · **api none** trên slug |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `task_0e21a51f` · `solution_confirm=approve` |
| prior · design | **confirmed** · dual prototype · `real_view_parity=v1` · `task_46b16c30` |
| autoApprove | **ON** |
| e2eQa | ON — queued QA · **cấm** e2e / `start:std` / `yarn build` ở TL |
| taskId | `task_d7fdc498` |
| contentHash | `sha256:5631bb014b82e60630a00edd38ed3c69db98aa78e45b1821d94046d3f9fa8002` |
| updatedAt | `2026-11-18T14:42:00.000Z` |

**Cấm:** implement code ở TL · gộp iOS+Android 1 id · invent hotline API / `FeedbackController` · `T-BE` khi Step 4b N/A · `mfeStdUrl` · ERP.* · auto-start `phan-anh`

---

## Repo / route confirm (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.iOS` exists |
| `android_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.Android` exists |
| `route_confirm` | **approve** — slug `cuc-duong-day-nong` · deep link `/cuc/duong-day-nong` · entry hub `cuc` door hot · **không** tab mới · back → hub `cuc` · CTA → `phan-anh` (sibling cite only · **cấm** enqueue) |
| `scaffold_new` | **N/A** — repos sẵn · **không** `/mobile-app-architecture` |
| kit | **reuse** dual map (`html-to-native-map.md`) · `T-KIT` **n/a** · **cấm** `implement_kit` |
| Step 4b / `T-BE-*` | **n/a** — BFF/API none · FormMode↔API none · **cấm** BE align ở TL |

---

## Tasks

| id | layer | deps | status | title |
|----|-------|------|--------|-------|
| T-IOS-CUC-HOTLINE | ios | — | pending | Static sheet HOT-00…HOT-06 · tel dial · CTA nav |
| T-AND-CUC-HOTLINE | android | — | pending | Static sheet HOT-00…HOT-06 · Intent dial · CTA nav |
| T-BE-* | be | — | **n/a** | Step 4b N/A · api none · **cấm** invent |
| T-KIT-* | kit | — | **n/a** | kit dual map sẵn |

### T-IOS-CUC-HOTLINE

| Field | Value |
|-------|-------|
| layer | `ios` |
| source.repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| feature path | `Presentation/Features/CucDuongDayNong/*` (sheet pack) |
| deep link | `/cuc/duong-day-nong` · FeatureDeepLink + AppRouter |
| entry | hub `cuc` → door hot |
| devSlash | **`/agent-dev-ios`** |
| skills | `/dev-ios-swiftui` · `/ios-new-screen` · kit cite `ui/html-to-native-map.md` |
| ssot.zones | DES-MOB-HOTLINE · HOT-00…HOT-06 · `#sc-cuc-hotline` · `LAY-M4` |
| inventory | `bandHot` · `orgTitle` · `hotlineNumber` · `addressValue` · `btnMail` · `navBack` |
| APIs | **none** · LOOKUP_STATIC + bundled `bg-hotline.jpg` · OS `tel:1900545570` |
| kit reuse | `LinmTopBar` · `LinmHeroImage` · `LinmSectionTitle` · `LinmListRow` · `LinmPrimaryButton` · `openURL` dial |
| nav | back → hub `cuc` · CTA → push/deep-link `phan-anh` · **cấm** start sibling pipeline · **cấm** fake dial toast success |
| offline | sheet **vẫn mở** (bundled) · **cấm** GET on appear · **cấm** ship process offline-banner · **cấm** native alert |
| DoD | `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · zone parity v1 · typography 13/16+ · **cấm** WebView HTML · **cấm** e2e ở Dev · **cấm** invent hotline API |

### T-AND-CUC-HOTLINE

| Field | Value |
|-------|-------|
| layer | `android` |
| source.repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| feature path | `presentation/feature/cucDuongDayNong/*` |
| deep link | `/cuc/duong-day-nong` |
| entry | hub `cuc` → door hot |
| devSlash | **`/agent-dev-android`** |
| skills | `/dev-android-compose` · `/android-new-screen` · kit cite `ui/html-to-native-map.md` |
| ssot.zones | same DES-MOB-HOTLINE · HOT-00…HOT-06 · `#sc-cuc-hotline` · `LAY-M4` |
| inventory | same bandHot…navBack |
| APIs | **none** · LOOKUP_STATIC + asset · Intent `tel:1900545570` |
| kit reuse | same dual kit ids · CTA radius platform OK |
| nav / offline | same back hub · CTA `phan-anh` · sheet open offline · **cấm** `AlertDialog` block · **cấm** invent API |
| DoD | `./gradlew assembleDebug` PASS · zone parity v1 · **cấm** e2e ở Dev |

---

## API / BFF (cite SA — no delta)

| id | Method path | Owner |
|----|-------------|-------|
| — | **none** | slug static · **cấm** invent |

FormMode↔API: **none** (static). Dial = OS `tel:` derived. Sibling cite only: `phan-anh` POST `/incident/incidents` (không thuộc task này).  
Gates: TZ=`tz_na` · XCO=`xco_na` · SHARE=`n/a` · entity/migration=`none` · Step 4b=`N/A`.

---

## QA handoff (queued — không chạy ở TL)

| Field | Value |
|-------|-------|
| T-QA | sheet smoke · tel dialer opens · CTA → phan-anh · back → cuc · offline open · no watermark · field parity HOT-* |
| e2e | `yarn e2e-qa-mobile` khi `/agent-qa*` · sim 6.9" + emulator |
| **cấm** | `mfeStdUrl` · `yarn start:std` · TL/Dev chạy Maestro |

---

## Notes

- changeScope=`new_page`
- packKind=`sheet` · formPattern=N/A · tabs=none
- sibling `phan-anh` = `pending_confirm` · **cấm** auto start (`GAP-MOB-ACT-06`)
- hash skip · contentHash match STATUS
- Next: `/agent-dev-ios` + `/agent-dev-android` (roleOnly riêng) · rồi QA

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-tl-mobile |
| skillVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| generatedAt | 2026-11-18T14:42:00.000Z |
| contentHash | sha256:5631bb014b82e60630a00edd38ed3c69db98aa78e45b1821d94046d3f9fa8002 |
| taskId | `task_d7fdc498` |

---
<!-- Version meta: skillId=agent-tl-mobile schemaVersion=1 -->
