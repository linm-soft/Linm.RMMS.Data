# Team lead — Task — toi-gop-y-detail (mobile)

> Status: **confirmed** · `/agent-tl-mobile` · autoApprove route_confirm · 2026-11-19T14:50:00.000Z · task `task_09e13e9e`

| Field | Value |
|-------|-------|
| feature | `toi-gop-y-detail` |
| title | [Mobile] Chi tiết góp ý (sheet detail) |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` (sheet detail · GET by id · admin status/reply · **cấm** typed CRUD) |
| packKind | **`sheet`** |
| stack | `native_dual` |
| formPattern | read sheet + admin confirm/reply in-page · pin RO · reply minFiles=0 max 10 · `#feedbackDetail` · `DES-MOB-TGYD` · `FEEDBACK-DETAIL` |
| Feature Kind | sheet detail under `toi-gop-y` · **cấm** Kind web / Lin* / mfeStdUrl |
| route_confirm | **approve** (autoApprove=ON) — parent `toi-gop-y` row → push `/toi/gop-y/:id` · back → `toi-gop-y` · moi success replace → this |
| autoApprove | **ON** |
| e2eQa | ON — queued `/agent-qa*` only · `yarn e2e-qa-mobile` · **cấm** TL/Dev chạy e2e / `start:std` |
| Step 4b | **SKIP** · `be_repo_confirm=rmms` · migration **none** · schema live |
| T-BE | **n/a** — BFF catch-all live · GET/POST `integration/feedbacks/{id}` · files · marks · **cấm** invent FeedbackController / feedback/nhan-dan |
| scaffold | **không** — repos có sẵn · **không** `/mobile-app-architecture` |
| thisAction | Sheet FEEDBACK-DETAIL only · load GET · admin POST status/reply · **không** gộp list/moi |
| prior · data_analy | **confirmed** · `task_c032ddbd` · contentHash `sha256:tgyd-hint-20261119a` |
| prior · po | **confirmed** · `po/requirement.md` · `task_76f98530` · AC-TGYD-01..24 |
| prior · design | **confirmed** · dual proto · `design_confirm=approve` · `task_5f18daf9` · real_view_parity=v1 |
| prior · sa | **confirmed** · `solution_confirm=approve` · `task_27ae32a4` · bffContentHash `sha256:tgyd-bff-20261119a` |
| taskId | `task_09e13e9e` |
| skillVersion | `2026.11.18.1` |
| rulesVersion | `2026.11.15.2` |
| analyHash | `sha256:tgyd-hint-20261119a` |
| bffContentHash | `sha256:tgyd-bff-20261119a` |
| updatedAt | `2026-11-19T14:50:00.000Z` |

**Cấm:** `ERP.Service.*` · invent `api/v1/feedback` / `nhan-dan/gop-ys` · filter/export/search · PUT/DELETE · typed CRUD · `mfeStdUrl` · raw `UIAlert`/`AlertDialog` · overwrite peer `feedback` P1 · gộp sibling list/moi · GPS · fake 200 offline · mock success toast khi POST fail · Step 4b / migration · implement native ở TL · e2e / `yarn build` / `start:std` ở TL.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm=confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm=confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all · FileService |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · AppFeedbacksController · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| Auth live | bearer same BFF · adminGate = Linm Soft session only · non-admin RO |
| kit | LinmTopBar · LinmBadge · LinmPrimaryButton · ghost · image+pin RO · TextField/TextArea · LinmImageUpload · LinmToast · **không** `T-KIT-*` mới (`kit_missing_confirm=N/A`) |
| changeScope | `new_page` |
| demo | **N/A** · peerStdUrl= — · **cấm mfeStdUrl** |

### route_toi_gop_y_detail (autoApprove=ON)

| | |
|--|--|
| Parent | `toi-gop-y` list · row tap → push this sheet |
| Deep link | `/toi/gop-y/:id` (URL-MAP FeedbackDetailPage) |
| Screen | S-TGYD-01 · `DES-MOB-TGYD` · `FEEDBACK-DETAIL` · `#feedbackDetail` |
| Back | → parent `toi-gop-y` only |
| Nav in | list row · moi success replace `/:id` |
| Leave | N/A (read + admin forms in-page · no dirty leave modal unless confirm/reply dirty — DES) |
| route_confirm | **approve** · file `task/route_confirm.md` |

---

## Screens / zones (ids)

- S-TGYD-01 · DES-MOB-TGYD · FEEDBACK-DETAIL · data-phone-frame=430 · data-zone=FEEDBACK-DETAIL
- Zones: pageTitle · screenName · body · images · sender · submittedAt · status · ticket* · timeline · reply* · btnCopy · reject · next · confirmForm · replyForm · toastOk · toastFail
- filter=none · export=none · tabs=none · Leave N/A (read) / confirm-reply dirty per DES
- Prototype: `specs/toi-gop-y-detail/ui/prototype/ios/index.html` · `…/android/index.html`
- Map cite: `specs/toi-gop-y-detail/ui/html-to-native-map.md`
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/ui/prototype/ios/index.html`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/ui/prototype/android/index.html`
- real_view_parity=v1 · demo-parity PASS · query `?fail=1` · `?offline=1` · `?admin=0` · `?admin=1&status=pending|confirmed|doing`

## Inventory → fields

| id | label | controlHint | kit / notes |
|----|-------|-------------|-------------|
| pageTitle | Chi tiết góp ý | TopBar | detailTitle |
| screenName / body | Màn hình / Nội dung | Text read | GET · empty — |
| images | Hình ảnh đính kèm | Image+pin | hide empty · pin RO · marks GET |
| sender / submittedAt / status | meta + badge | Text / Badge | ICT |
| ticket* / timeline | Ticket | Text / timeline | nếu ticketId |
| reply* | Phản hồi | Text / Image | GET reply |
| btnCopy | Copy | Button ghost | admin · copy ticket/code |
| reject | Loại bỏ | Button | admin · POST status=rejected |
| next | action | PrimaryButton | admin · confirm/doing/done per status |
| confirmForm | ticket fields | TextField | admin · POST status |
| replyForm | reply + upload | TextArea + ImageUpload | minFiles=0 max 10 · POST |
| toastOk / toastFail | feedback | Toast | success only after POST OK · fail keep form |
| filter / export / PUT / DELETE | — | OUT | **cấm invent** |

## FormMode ↔ API

| FormMode / trigger | API | Task |
|--------------------|-----|------|
| view / refresh S-TGYD-01 | **API-01** GET `integration/feedbacks/{id}` | T-IOS-TGYD · T-AND-TGYD |
| load images + pins RO | **API-02** GET `files/{id}/object` · GET `incident/image-marks?photoId=` | T-IOS-TGYD · T-AND-TGYD |
| admin reply upload (opt) | **API-03** POST `files/commit` `{uploadId, entityType:app-feedback}` | T-IOS-TGYD · T-AND-TGYD · admin only |
| admin status / reply | **API-04** POST `integration/feedbacks/{id}/status` `{status, ticket*, replyBody, replyMediaIds}` | T-IOS-TGYD · T-AND-TGYD · admin only |
| non-admin | — | RO sheet · **ẩn** admin controls |
| offline | — | require-net · toastFail · **cấm** fake 200 |
| OUT | list/create · PUT/DELETE · invent paths · ERP.* · GPS · filter/export | **out of scope** |

**T-BE-\* = n/a** · Step 4b **SKIP** · entity/migration **none** · SA reuse live BFF catch-all / FileService / AppFeedbacksController.

## Tasks

| id | role | deps | repo | devSlash | skills | status | DoD |
|----|------|------|------|----------|--------|--------|-----|
| **T-IOS-TGYD** | Dev | — | Linm.RMMS.Mobile.iOS | `/agent-dev-ios` · `/dev-ios-swiftui` | agent-dev-ios · kit map cite · offline require-net · adminGate | pending | SwiftUI sheet `Presentation/Features/ToiGopYDetail` · zones DES-MOB-TGYD + inventory · GET detail · images+pin RO · adminGate Linm Soft · POST status/reply · reply upload 0–10 · busy · toastOk/Fail (**cấm** UIAlert) · back → list · field parity html-to-native-map · **cấm** mfeStdUrl / ERP.* / invent API / overwrite peer `feedback` · `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · write `implement/ios.md` |
| **T-AND-TGYD** | Dev | — | Linm.RMMS.Mobile.Android | `/agent-dev-android` · `/dev-android-compose` | agent-dev-android · kit map cite · offline require-net · adminGate | pending | Compose `presentation/feature/toi_gop_y_detail` · parity dual kit · same load/admin seq + zones · type ≥16 · toast (**cấm** AlertDialog) · **cấm** mfeStdUrl / ERP.* / peer overwrite · `./gradlew` assembleDebug PASS · write `implement/android.md` |
| **T-BE-API** | — | — | — | — | — | **n/a** | GET/POST feedbacks/{id} + files + marks **live** · không đổi contract · **không** Dev BE turn |
| **T-BE-MIG** | — | — | — | — | — | **n/a** | Step 4b SKIP · migration none |
| **T-QA-TGYD-01** | QA | T-IOS-TGYD · T-AND-TGYD | both | `/agent-qa-mobile` | e2e-qa-mobile | queued | scenarios AC-TGYD-01..24 · load/admin/reply/RO/offline/fail/nav/dual · Maestro dual · store CAPTURE · e2eQa ON → `yarn e2e-qa-mobile` **chỉ** role QA |

### T-IOS-TGYD detail

- Screen: S-TGYD-01 · DES-MOB-TGYD · FEEDBACK-DETAIL
- Controls: pageTitle · screenName · body · images (pin RO) · sender · submittedAt · status · ticket* · timeline · reply* · btnCopy · reject · next · confirmForm · replyForm · toast · back
- Networking: BFF only · API-01→02 load · admin API-03→04 · **cấm** app gọi WebService trực tiếp
- Offline: require network load+status · toastFail · **no** offline write queue
- GPS/camera: camera/gallery for reply ImageUpload OK · **cấm** GPS · pin RO only
- Cite: `ui/html-to-native-map.md` · `ui/design.md` · `handoff/design-compact.md` · `handoff/sa-compact.md`

### T-AND-TGYD detail

- Mirror T-IOS-TGYD trên Compose · cùng zone ids · cùng BFF contract · cùng toast/offline/adminGate rules
- Cite cùng map/design/sa compact

### Explicit non-goals

- **cấm** implement sibling `toi-gop-y` / `toi-gop-y-moi` trên slug này (nav only)
- **cấm** invent feedback/nhan-dan API · filter/export · typed CRUD · GPS · PUT/DELETE
- **cấm** ERP.* / mfeStdUrl / yarn build|e2e|start:std ở TL
- **cấm** T-KIT-* (kit listed reuse)
- **cấm** gộp iOS+Android thành 1 task id không tách
- **cấm** Step 4b / migration / T-BE implement
- **cấm** overwrite peer `feedback` P1 Me sheet
- **cấm** fake 200 khi offline

## Skills pack (Dev)

| Task | Must load |
|------|-----------|
| T-IOS-TGYD | `/agent-dev-ios` · `/dev-ios-swiftui` · html-to-native-map · design-compact · sa-compact |
| T-AND-TGYD | `/agent-dev-android` · `/dev-android-compose` · html-to-native-map · design-compact · sa-compact |

## Handoff next

1. Dev: T-IOS-TGYD rồi T-AND-TGYD (parallel OK) · write `implement/ios.md` · `implement/android.md`
2. QA: T-QA-TGYD-01 · `qa/scenarios.md` · e2e-qa-mobile
3. Review: `review/findings.md`

## Notes

- `changeScope=new_page` · packKind=`sheet` · formPattern read + admin confirm/reply
- autoApprove ON · design_confirm=approve · solution_confirm=approve · route_confirm=approve
- e2eQa ON — **queued** QA · **cấm** e2e / start:std / yarn build ở TL
- adminGate: Linm Soft only · non-admin RO
- Peer `feedback` P1: **không** overwrite · slug riêng
- URL-MAP id/status soft doc GAP — live CLOSED · không block
- Dev handoff: iOS trước (native cwd) rồi Android · compact `handoff/team_lead-compact.md`

## Full paths

- task: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/task/toi-gop-y-detail.md`
- route_confirm: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/task/route_confirm.md`
- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/STATUS.md`
- design: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/ui/design.md`
- html-to-native-map: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/ui/html-to-native-map.md`
- solution: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/be/solution-discovery.md`
- prior compact: `handoff/{data_analy,po,design,sa}-compact.md`

## Version meta

skillId=agent-tl-mobile · skillVersion=2026.11.18.1 · workflowVersion=2026.11.18.1 · generatedAt=2026-11-19T14:50:00.000Z · analyHash=sha256:tgyd-hint-20261119a · bffContentHash=sha256:tgyd-bff-20261119a
