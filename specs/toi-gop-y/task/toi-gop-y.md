# Team lead — Task — toi-gop-y (mobile)

> Status: **confirmed** · `/agent-tl-mobile` · autoApprove route_confirm · 2026-11-19T08:25:18.000Z · task `task_a958ad73`

| Field | Value |
|-------|-------|
| feature | `toi-gop-y` |
| title | [Mobile] Góp ý hệ thống (list inbox) |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` (list inbox · filter status · **cấm** typed CRUD) |
| packKind | **`list`** |
| stack | `native_dual` |
| formPattern | N/A — list + status chips + CTA/nav sibling · `#sc-toi-gop-y` · `DES-MOB-FEEDBACK-LIST` · `FEEDBACK-LIST` |
| Feature Kind | list child under `toi` · **cấm** Kind web / Lin* / mfeStdUrl |
| route_confirm | **approve** (autoApprove=ON) — `toi` `#meFeedback` → push `/toi/gop-y` · back → `toi` |
| autoApprove | **ON** |
| e2eQa | ON — queued `/agent-qa*` only · `yarn e2e-qa-mobile` · **cấm** TL/Dev chạy e2e / `start:std` |
| Step 4b | **SKIP** · `be_repo_confirm=rmms` · migration **none** |
| T-BE | **n/a** — BFF catch-all → GET `integration/feedbacks` live · **cấm** invent feedback/nhan-dan |
| scaffold | **không** — repos có sẵn · **không** `/mobile-app-architecture` |
| thisAction | List FEEDBACK-LIST only · chips status · CTA → `toi-gop-y-moi` · row → `toi-gop-y-detail` · **không** write trên slug |
| prior · data_analy | **confirmed** · `task_8119d3d2` · contentHash `sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461` |
| prior · po | **confirmed** · `po/requirement.md` · `task_15761185` · AC-TGY-01..14 |
| prior · design | **confirmed** · dual proto · `design_confirm=approve` · `task_4666ac77` |
| prior · sa | **confirmed** · `solution_confirm=approve` · `task_15d2b39c` |
| taskId | `task_a958ad73` |
| skillVersion | `2026.11.18.1` |
| rulesVersion | `2026.11.15.2` |
| analyHash | `sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461` |
| bffContentHash | `sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461` |
| updatedAt | `2026-11-19T08:25:18.000Z` |

**Cấm:** `ERP.Service.*` · invent `api/v1/feedback` / `nhan-dan/gop-ys` · search UI (**GAP-F-TGY-02**) · export · body/media · typed CRUD · `mfeStdUrl` · raw `UIAlert`/`AlertDialog` · overwrite peer `feedback` P1 · gộp sibling moi/detail · GPS/cam · mock list · Step 4b / migration.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm=confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm=confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · AppFeedbacksController · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| Auth live | bearer same BFF · GET catch-all → `integration/feedbacks` |
| kit | `LinmLargeTitle`/`TopBar` · `LinmPrimaryButton` · chip filter · `LinmCard`/`LinmListRow` · `LinmBadge` · EmptyChrome dual · `LinmToast` · **không** `T-KIT-*` mới (`kit_missing_confirm=implement_kit`) |
| changeScope | `new_page` |
| demo | **N/A** · peerStdUrl= — · **cấm mfeStdUrl** |

### route_toi_gop_y (autoApprove=ON)

| | |
|--|--|
| Parent | Shell **Tôi** · row `#meFeedback` → push this list |
| Deep link | `/toi/gop-y` (URL-MAP FeedbackListPage) |
| Screen | S-TGY-01 · `DES-MOB-FEEDBACK-LIST` · `FEEDBACK-LIST` · `data-field=feedback` |
| Back | → parent `toi` only |
| Nav out | CTA `btnNew` → sibling `toi-gop-y-moi` · row → `toi-gop-y-detail` (**nav only** · OUT write) |
| Refresh | onAppear + pull · GET `integration/feedbacks` · filter chip re-query |
| route_confirm | **approve** · file `task/route_confirm.md` |

---

## Screens / zones (ids)

- S-TGY-01 · DES-MOB-FEEDBACK-LIST · FEEDBACK-LIST · `data-field=feedback`
- Zones: pageTitle · btnNew · statusFilter · listEmpty · listError · row.card (screenName · status · senderName · ticket* · confirmNote · submittedAt)
- filter=status chips (`''`·`pending`·`confirmed`·`doing`·`done`·`rejected`) · export=none · tabs=none · Leave N/A
- Prototype: `specs/toi-gop-y/ui/prototype/ios/index.html` · `…/android/index.html`
- Map cite: `specs/toi-gop-y/ui/html-to-native-map.md`
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/ui/prototype/ios/index.html`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/ui/prototype/android/index.html`
- real_view_parity=v1 · demo-parity PASS

## Inventory → fields

| id | label | controlHint | kit / notes |
|----|-------|-------------|-------------|
| pageTitle | Góp ý hệ thống | LargeTitle | shell title |
| btnNew | Gửi góp ý mới | Button primary | → `toi-gop-y-moi` · nav only |
| statusFilter | Tất cả…Loại bỏ | Chip filter | query `status` · ''·pending·confirmed·doing·done·rejected |
| listEmpty | Chưa có góp ý. | Text empty | EmptyChrome · no mock |
| listError | Không tải được… | Text error | keep back · toastFail OK |
| row.screenName | title | Text | `screenName\|\|code\|\|—` |
| row.status | badge | Badge | statusLabel |
| row.senderName | Người gửi | Text meta | optional hide |
| row.ticket* / confirmNote | meta | Text meta | optional hide |
| row.submittedAt | datetime | Text datetime | ICT · — |
| back | BackButton | Back | → `toi` |
| search / export / body | — | OUT | **cấm invent** (**GAP-F-TGY-02**) |

## FormMode ↔ API

| FormMode / trigger | API | Task |
|--------------------|-----|------|
| view / refresh / filter S-TGY-01 | **API-01** GET `mobile-bff/api/v1/integration/feedbacks?page=1&pageSize=50[&status=]` | T-IOS-TGY · T-AND-TGY |
| CTA btnNew | — (nav → `toi-gop-y-moi`) | T-IOS-TGY · T-AND-TGY · **cấm** POST trên slug |
| row tap | — (nav → `toi-gop-y-detail`) | T-IOS-TGY · T-AND-TGY · **cấm** status write |
| OUT | search UI · create/status/files · invent paths · ERP.* | **out of scope** |

**T-BE-\* = n/a** · Step 4b **SKIP** · entity/migration **none** · SA reuse live BFF catch-all / AppFeedbacksController.

## Tasks

| id | role | deps | repo | devSlash | skills | status | DoD |
|----|------|------|------|----------|--------|--------|-----|
| **T-IOS-TGY** | Dev | — | Linm.RMMS.Mobile.iOS | `/agent-dev-ios` · `/dev-ios-swiftui` | agent-dev-ios · kit map cite · offline require-net | pending | SwiftUI list `Presentation/Features/ToiGopY` · zones DES-MOB-FEEDBACK-LIST + inventory · GET API-01 live bind · chips filter · empty/error EmptyChrome · title bind · CTA nav moi · row nav detail · back → toi · toastFail (**cấm** UIAlert) · **cấm** search UI · field parity html-to-native-map · **cấm** mfeStdUrl / ERP.* / invent API · `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · write `implement/ios.md` |
| **T-AND-TGY** | Dev | — | Linm.RMMS.Mobile.Android | `/agent-dev-android` · `/dev-android-compose` | agent-dev-android · kit map cite · offline require-net | pending | Compose `presentation/feature/toi_gop_y` · parity dual kit · same API + zones · type ≥16 · toastFail (**cấm** AlertDialog) · **cấm** search / mfeStdUrl / ERP.* · `./gradlew` assembleDebug PASS · write `implement/android.md` |
| **T-BE-API** | — | — | — | — | — | **n/a** | GET integration/feedbacks **live** · không đổi contract · **không** Dev BE turn |
| **T-BE-MIG** | — | — | — | — | — | **n/a** | Step 4b SKIP · migration none |
| **T-QA-TGY-01** | QA | T-IOS-TGY · T-AND-TGY | both | `/agent-qa-mobile` | e2e-qa-mobile | queued | scenarios AC-TGY-01..14 · open/bind/empty/fail/filter/title/meta/CTA/row/back/dual/no-search/auth · Maestro dual · store CAPTURE · e2eQa ON → `yarn e2e-qa-mobile` **chỉ** role QA |

### T-IOS-TGY detail

- Screen: S-TGY-01 · DES-MOB-FEEDBACK-LIST · FEEDBACK-LIST
- Controls: pageTitle · btnNew · statusFilter · listEmpty · listError · row.* · back
- Networking: BFF GET integration/feedbacks only · **cấm** app gọi WebService trực tiếp
- Offline: require network · toastFail · **no** write queue
- GPS/camera/push: N/A
- Cite: `ui/html-to-native-map.md` · `ui/design.md` · `handoff/design-compact.md` · `handoff/sa-compact.md`

### T-AND-TGY detail

- Mirror T-IOS-TGY trên Compose · cùng zone ids · cùng BFF contract · cùng toast/offline rules
- Cite cùng map/design/sa compact

### Explicit non-goals

- **cấm** implement sibling `toi-gop-y-moi` / `toi-gop-y-detail` trên slug này
- **cấm** invent feedback/nhan-dan API · search UI · export · typed CRUD · body/media
- **cấm** ERP.* / mfeStdUrl / yarn build|e2e|start:std ở TL
- **cấm** T-KIT-* (kit listed reuse)
- **cấm** gộp iOS+Android thành 1 task id không tách
- **cấm** Step 4b / migration / T-BE implement
- **cấm** overwrite peer `feedback` P1 sheet

## Skills pack (Dev)

| Task | Must load |
|------|-----------|
| T-IOS-TGY | `/agent-dev-ios` · `/dev-ios-swiftui` · html-to-native-map · design-compact · sa-compact |
| T-AND-TGY | `/agent-dev-android` · `/dev-android-compose` · html-to-native-map · design-compact · sa-compact |

## Handoff next

1. Dev: T-IOS-TGY rồi T-AND-TGY (parallel OK) · write `implement/ios.md` · `implement/android.md`
2. QA: T-QA-TGY-01 · `qa/scenarios.md` · e2e-qa-mobile
3. Review: `review/findings.md`

## Notes

- `changeScope=new_page` · packKind=`list` · formType N/A
- autoApprove ON · design_confirm=approve · solution_confirm=approve · route_confirm=approve
- e2eQa ON — **queued** QA · **cấm** e2e / start:std / yarn build ở TL
- DEP-MOI · DEP-DETAIL: sibling STATUS draft — note only · không gộp
- GAP-F-TGY-02: BE `search` có · UI **cấm** invent search
- Dev handoff: iOS trước (native cwd) rồi Android · compact `handoff/team_lead-compact.md`

## Full paths

- task: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/task/toi-gop-y.md`
- route_confirm: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/task/route_confirm.md`
- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/STATUS.md`
- design: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/ui/design.md`
- html-to-native-map: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/ui/html-to-native-map.md`
- solution: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/be/solution-discovery.md`
- prior compact: `handoff/{data_analy,po,design,sa}-compact.md`

## Version meta

skillId=agent-tl-mobile · skillVersion=2026.11.18.1 · workflowVersion=2026.11.18.1 · generatedAt=2026-11-19T08:25:18.000Z · analyHash=sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461 · bffContentHash=sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461
