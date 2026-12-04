# Team lead — Task — toi-ly-trinh

> Status: **confirmed** · 2026-11-19T15:00:00.000Z · task `task_0ada43ec` · `/agent-tl-mobile`  
> packKind: **sheet** · changeScope: **new_page** · autoApprove: ON · e2eQa: ON (queued QA)

| | |
|--|--|
| Feature | `toi-ly-trinh` |
| Title | [Mobile] Lý trình của tôi (sheet RO) |
| Role | `team_lead` |
| thisAction | Sheet `ME-CHAINAGE` only · GET profile bind · CTA nav sibling · **không** POST · **cấm** gộp `xac-nhan-tuyen` (**DEP-XNT**) |
| formPattern | N/A (2 cards display + primary CTA nav · **cấm** typed CRUD) |
| leave | N/A dirty · toastFail load/offline · **cấm** raw Alert |
| mfe | — (native · **cấm** mfeStdUrl / Lin* / ERP.*) |
| ios_repo_confirm | **confirm** · `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android_repo_confirm | **confirm** · `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** · Step 4b **SKIP** |
| scaffold_new | no (repos exist) |
| route_confirm | **approve** (autoApprove ON) · `route_toi_ly_trinh` |
| skillVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| analyHash | sha256:tlt-ctrl-20261119a |
| bffContentHash | sha256:tlt-bff-20261119a |

## Source lock

| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `Linm.RMMS.Mobile.Bff` · Auth GetProfile + AuthProfileEnrichMiddleware |
| be | `Linm.RMMS.WebService` · integration/users/me inject · **cấm ERP.*** · **cấm** Step 4b / migration |
| kit | **shared_kit** cite `ui/html-to-native-map.md` — `LinmLargeTitle`/`TopBar` · `LinmCard` · `LinmPrimaryButton` · `LinmToast` dual · **cấm** T-KIT control mới |
| demo | N/A · zone `DES-MOB-CHAINAGE` · peerStdUrl= — · **cấm mfeStdUrl** |

### route_toi_ly_trinh

| | |
|--|--|
| Parent | Shell **Tôi** · row `#meChainage` → push this sheet |
| Deep link | `/toi/ly-trinh` (URL-MAP MyChainagePage) |
| Screen | S-TLT-01 · `DES-MOB-CHAINAGE` · `ME-CHAINAGE` · segment · confirmation · chainage.update |
| Back | → parent `toi` only |
| Nav out | CTA `updateChainage` → sibling `xac-nhan-tuyen?cap-nhat=1` (**nav only** · OUT POST) |
| Refresh | onAppear + after return from sibling · GET `auth/profile` |

## Screens / zones (ids)

- S-TLT-01 · DES-MOB-CHAINAGE · ME-CHAINAGE · `data-field=segment` · `data-field=confirmation` · `data-field=chainage.update` · noSpan · noHistory
- filter=none · export=none · tabs=none · Leave N/A
- Prototype: `specs/toi-ly-trinh/ui/prototype/ios/index.html` · `…/android/index.html`
- Map cite: `specs/toi-ly-trinh/ui/html-to-native-map.md`
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/ui/prototype/ios/index.html`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/ui/prototype/android/index.html`

## Inventory → fields

| id | label | controlHint | kit / notes |
|----|-------|-------------|-------------|
| pageTitle | Lý trình của tôi | LargeTitle | shell title |
| currentTitle | Lý trình hiện tại | SectionTitle | card 1 |
| segment.line | span format | Text | GET segments · spanLine (**GAP-F-TLT-01**) |
| noSpan | Chưa có tuyến… | Text empty | segments empty (**GAP-F-TLT-03**) |
| historyTitle | Lịch sử xác nhận | SectionTitle | card 2 |
| confirmation.when | datetime | Text datetime | confirmedAt · vi-VN |
| confirmation.meta | span / manager | Text | route/km · isManager (**GAP-F-TLT-04**) |
| noHistory | Chưa có lần xác nhận. | Text empty | confirmations empty |
| updateChainage | Cập nhật lý trình | Button primary | nav sibling · **OUT POST** |
| toastFail | Không tải được lý trình. | Toast | load/offline fail · **cấm** Alert |
| back | BackButton | Back | → `toi` |

## FormMode ↔ API

| FormMode / trigger | API | Task |
|--------------------|-----|------|
| view / refresh S-TLT-01 | **API-01** GET `mobile-bff/api/v1/auth/profile` (enrich segments + confirmations) | T-IOS-TLT · T-AND-TLT |
| CTA updateChainage | — (nav only) | T-IOS-TLT · T-AND-TLT · **cấm** POST trên slug |
| OUT | POST route-confirm · invent ly-trinh · GIS · export · CRUD | **out of scope** |

**T-BE-\* = n/a** · Step 4b **SKIP** · entity/migration **none** · SA reuse live BFF/RMMS.

## Tasks

| id | role | deps | repo | devSlash | skills | status | DoD |
|----|------|------|------|----------|--------|--------|-----|
| **T-IOS-TLT** | Dev | — | Linm.RMMS.Mobile.iOS | `/agent-dev-ios` · `/dev-ios-swiftui` | agent-dev-ios · kit map cite · offline toast | pending | SwiftUI sheet `Presentation/Features/ToiLyTrinh` (hoặc Me-align) · zones DES-MOB-CHAINAGE + inventory · GET API-01 live bind segments/confirmations · empty noSpan/noHistory · spanLine + manager copy · CTA nav sibling · back → toi · refresh onAppear/return · toastFail (**cấm** UIAlert) · field parity html-to-native-map · **cấm** mfeStdUrl / ERP.* / invent API / POST · `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · write `implement/ios.md` |
| **T-AND-TLT** | Dev | — | Linm.RMMS.Mobile.Android | `/agent-dev-android` · `/dev-android-compose` | agent-dev-android · kit map cite · offline toast | pending | Compose `presentation/feature/toi_ly_trinh` · parity dual kit · same API + zones · type ≥16 · toastFail (**cấm** AlertDialog) · **cấm** mfeStdUrl / ERP.* / POST · `./gradlew` assembleDebug PASS · write `implement/android.md` |
| **T-BE-API** | — | — | — | — | — | **n/a** | Auth profile + enrich **live** · không đổi contract · **không** Dev BE turn |
| **T-BE-MIG** | — | — | — | — | — | **n/a** | Step 4b SKIP · migration none |
| **T-QA-TLT-01** | QA | T-IOS-TLT · T-AND-TLT | both | `/agent-qa-mobile` | e2e-qa-mobile | queued | scenarios AC-TLT-01..12 · open/bind/empty/manager/fail/CTA/refresh/back/dual/format · Maestro dual · store CAPTURE · e2eQa ON → `yarn e2e-qa-mobile` **chỉ** role QA |

### T-IOS-TLT detail

- Screen: S-TLT-01 · DES-MOB-CHAINAGE · ME-CHAINAGE
- Controls: pageTitle · currentTitle · segment.line · noSpan · historyTitle · confirmation.* · noHistory · updateChainage · toastFail · back
- Networking: BFF GET auth/profile only · **cấm** app gọi WebService trực tiếp
- Offline: toastFail · **no** write queue
- GPS/camera/push: N/A
- Cite: `ui/html-to-native-map.md` · `ui/design.md` · `handoff/design-compact.md` · `handoff/sa-compact.md`

### T-AND-TLT detail

- Mirror T-IOS-TLT trên Compose · cùng zone ids · cùng BFF contract · cùng toast/offline rules
- Cite cùng map/design/sa compact

### Explicit non-goals

- **cấm** implement sibling `xac-nhan-tuyen` / POST route-confirm trên slug này
- **cấm** invent ly-trinh API · GIS chainage · filter · export · typed CRUD
- **cấm** ERP.* / mfeStdUrl / yarn build|e2e|start:std ở TL
- **cấm** T-KIT-* (kit listed reuse)
- **cấm** gộp iOS+Android thành 1 task id không tách
- **cấm** Step 4b / migration / T-BE implement

## Skills pack (Dev)

| Task | Must load |
|------|-----------|
| T-IOS-TLT | `/agent-dev-ios` · `/dev-ios-swiftui` · html-to-native-map · design-compact · sa-compact |
| T-AND-TLT | `/agent-dev-android` · `/dev-android-compose` · html-to-native-map · design-compact · sa-compact |

## Handoff next

1. Dev: T-IOS-TLT rồi T-AND-TLT (parallel OK) · write `implement/ios.md` · `implement/android.md`
2. QA: T-QA-TLT-01 · `qa/scenarios.md` · e2e-qa-mobile
3. Review: `review/findings.md`

## Notes

- `changeScope=new_page` · packKind=`sheet` · formType N/A
- autoApprove ON · design_confirm=approve · solution_confirm=approve · route_confirm=approve
- e2eQa ON — **queued** QA · **cấm** e2e / start:std / yarn build ở TL
- DEP-XNT: sibling STATUS draft — note only · không gộp
- Dev handoff: iOS trước (native cwd) rồi Android · compact `handoff/team_lead-compact.md`

## Full paths

- task: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/task/toi-ly-trinh.md`
- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/STATUS.md`
- design: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/ui/design.md`
- html-to-native-map: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/ui/html-to-native-map.md`
- solution: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/be/solution-discovery.md`
- prior compact: `handoff/{data_analy,po,design,sa}-compact.md`

## Version meta

skillId=agent-tl-mobile · skillVersion=2026.11.18.1 · workflowVersion=2026.11.18.1 · generatedAt=2026-11-19T15:00:00.000Z · analyHash=sha256:tlt-ctrl-20261119a · bffContentHash=sha256:tlt-bff-20261119a
