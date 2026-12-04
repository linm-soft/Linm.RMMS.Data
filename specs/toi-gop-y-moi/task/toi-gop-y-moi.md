# Team lead — Task — toi-gop-y-moi (mobile)

> Status: **confirmed** · `/agent-tl-mobile` · autoApprove route_confirm · 2026-11-19T12:42:26.000Z · task `task_7727a579`

| Field | Value |
|-------|-------|
| feature | `toi-gop-y-moi` |
| title | [Mobile] Gửi góp ý (sheet create) |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` (sheet create · screen+body · ảnh 0–10 · pin soft · **cấm** typed CRUD) |
| packKind | **`sheet`** |
| stack | `native_dual` |
| formPattern | TextField + TextArea + ImageUpload + pin · primary POST · confirm local · `#feedbackForm` · `DES-MOB-FEEDBACK-FORM` · `FEEDBACK-FORM` |
| Feature Kind | sheet create under `toi-gop-y` · **cấm** Kind web / Lin* / mfeStdUrl |
| route_confirm | **approve** (autoApprove=ON) — parent `toi-gop-y` CTA `btnNew` → push `/toi/gop-y/moi` · back → `toi-gop-y` · dirty leave confirm |
| autoApprove | **ON** |
| e2eQa | ON — queued `/agent-qa*` only · `yarn e2e-qa-mobile` · **cấm** TL/Dev chạy e2e / `start:std` |
| Step 4b | **SKIP** · `be_repo_confirm=rmms` · migration **none** |
| T-BE | **n/a** — BFF catch-all + FileService live · POST `integration/feedbacks` · marks soft · **cấm** invent FeedbackController / feedback/nhan-dan |
| scaffold | **không** — repos có sẵn · **không** `/mobile-app-architecture` |
| thisAction | Sheet FEEDBACK-FORM only · validate → commit `app-feedback` → POST feedbacks → marks soft → toast → detail/:id · **không** list/detail trên slug |
| prior · data_analy | **confirmed** · `task_63f76500` · contentHash `sha256:tgym-control-20261119a` |
| prior · po | **confirmed** · `po/requirement.md` · `task_6a1e22fd` · AC-TGYM-01..15 |
| prior · design | **confirmed** · dual proto · `design_confirm=approve` · `task_10fddcaa` · real_view_parity=v1 |
| prior · sa | **confirmed** · `solution_confirm=approve` · `task_65e661db` · bffContentHash `sha256:tgym-bff-20261119a` |
| taskId | `task_7727a579` |
| skillVersion | `2026.11.18.1` |
| rulesVersion | `2026.11.15.2` |
| analyHash | `sha256:tgym-control-20261119a` |
| bffContentHash | `sha256:tgym-bff-20261119a` |
| updatedAt | `2026-11-19T12:42:26.000Z` |

**Cấm:** `ERP.Service.*` · invent `api/v1/feedback` / `nhan-dan/gop-ys` · require image · filter/export/ticket/GPS · typed CRUD · `mfeStdUrl` · raw `UIAlert`/`AlertDialog` · overwrite peer `feedback` P1 · gộp sibling list/detail · mock success toast khi POST fail · Step 4b / migration · implement native ở TL · e2e / `yarn build` / `start:std` ở TL.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm=confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm=confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all · FileService |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · AppFeedbacksController · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| Auth live | bearer same BFF · write seq SA |
| kit | TopBar · `LinmTextField` · `LinmTextArea` · `LinmImageUpload` · pin overlay · `LinmPrimaryButton` · leave Confirm · `LinmToast` · **không** `T-KIT-*` mới (`kit_missing_confirm=implement_kit`) |
| changeScope | `new_page` |
| demo | **N/A** · peerStdUrl= — · **cấm mfeStdUrl** |

### route_toi_gop_y_moi (autoApprove=ON)

| | |
|--|--|
| Parent | `toi-gop-y` list · CTA `#btnNew` / `btnNew` → push this sheet |
| Deep link | `/toi/gop-y/moi` (URL-MAP FeedbackFormPage) |
| Screen | S-TGYM-01 · `DES-MOB-FEEDBACK-FORM` · `FEEDBACK-FORM` · `#feedbackForm` |
| Back | → parent `toi-gop-y` · dirty → leaveModal DES copy |
| Nav out | success → `toi-gop-y-detail` `/:id` (replace) · fallback list nếu thiếu id |
| Leave | «Rời khỏi trang?» · «Thay đổi chưa lưu sẽ bị mất.» · Ở lại / Rời đi · **cấm** UIAlert |
| route_confirm | **approve** · file `task/route_confirm.md` |

---

## Screens / zones (ids)

- S-TGYM-01 · DES-MOB-FEEDBACK-FORM · FEEDBACK-FORM · `#feedbackForm`
- Zones: pageTitle · screenName · body · images · pins · btnSend · toastOk · pinFail · leaveModal
- filter=none · export=none · tabs=none · Leave dirty confirm
- Prototype: `specs/toi-gop-y-moi/ui/prototype/ios/index.html` · `…/android/index.html`
- Map cite: `specs/toi-gop-y-moi/ui/html-to-native-map.md`
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/ui/prototype/ios/index.html`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/ui/prototype/android/index.html`
- real_view_parity=v1 · demo-parity PASS

## Inventory → fields

| id | label | controlHint | kit / notes |
|----|-------|-------------|-------------|
| pageTitle | Gửi góp ý | TopBar | createTitle |
| screenName | Màn hình/tính năng | TextField | required · max 256 · POST |
| body | Nội dung | TextArea | required · max 4000 · POST |
| images | Hình ảnh đính kèm | ImageUpload | optional 0–10 · purpose `app-feedback` |
| pins | ghim | Tap overlay | optional · soft marks · **cấm** GPS |
| btnSend | Gửi góp ý | PrimaryButton | busy · commit→create→marks |
| toastOk | Đã gửi góp ý | Toast | success only after POST OK |
| pinFail | soft toast | Toast | marks fail **không** rollback create |
| leaveModal | dirty discard | Confirm | DES copy · **cấm** UIAlert |
| filter / export / ticket | — | OUT | **cấm invent** |

## FormMode ↔ API

| FormMode / trigger | API | Task |
|--------------------|-----|------|
| validate S-TGYM-01 | local required screenName+body · max lens | T-IOS-TGYM · T-AND-TGYM |
| upload images (opt) | **API-01** POST `files/init` · PUT `files/{id}/object` · POST `files/commit` `{uploadId, entityType:app-feedback}` | T-IOS-TGYM · T-AND-TGYM |
| submit btnSend | **API-02** POST `integration/feedbacks` `{screenName, body, mediaIds}` | T-IOS-TGYM · T-AND-TGYM |
| pins soft (opt) | **API-03** POST `incident/image-marks` `{photoId, replaceKind:Pin, marks[]}` | T-IOS-TGYM · T-AND-TGYM · soft-fail |
| success nav | — → `toi-gop-y-detail/:id` replace · toastOk | T-IOS-TGYM · T-AND-TGYM · DEP-DETAIL |
| leave dirty | local confirm · no API | T-IOS-TGYM · T-AND-TGYM |
| OUT | list/status/PUT/DELETE · invent paths · require image · ERP.* · GPS | **out of scope** |

**T-BE-\* = n/a** · Step 4b **SKIP** · entity/migration **none** · SA reuse live BFF catch-all / FileService / AppFeedbacksController.

## Tasks

| id | role | deps | repo | devSlash | skills | status | DoD |
|----|------|------|------|----------|--------|--------|-----|
| **T-IOS-TGYM** | Dev | — | Linm.RMMS.Mobile.iOS | `/agent-dev-ios` · `/dev-ios-swiftui` | agent-dev-ios · kit map cite · offline require-net | pending | SwiftUI sheet `Presentation/Features/ToiGopYMoi` · zones DES-MOB-FEEDBACK-FORM + inventory · validate screenName+body · ImageUpload 0–10 · pin overlay · write seq API-01→02→03 soft · busy btnSend · toastOk/pinFail (**cấm** UIAlert) · leaveModal DES · success replace detail/:id · back → list · field parity html-to-native-map · **cấm** mfeStdUrl / ERP.* / invent API / overwrite peer `feedback` · `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · write `implement/ios.md` |
| **T-AND-TGYM** | Dev | — | Linm.RMMS.Mobile.Android | `/agent-dev-android` · `/dev-android-compose` | agent-dev-android · kit map cite · offline require-net | pending | Compose `presentation/feature/toi_gop_y_moi` · parity dual kit · same write seq + zones · type ≥16 · toast/leave (**cấm** AlertDialog) · **cấm** mfeStdUrl / ERP.* / peer overwrite · `./gradlew` assembleDebug PASS · write `implement/android.md` |
| **T-BE-API** | — | — | — | — | — | **n/a** | POST feedbacks + files + marks **live** · không đổi contract · **không** Dev BE turn |
| **T-BE-MIG** | — | — | — | — | — | **n/a** | Step 4b SKIP · migration none |
| **T-QA-TGYM-01** | QA | T-IOS-TGYM · T-AND-TGYM | both | `/agent-qa-mobile` | e2e-qa-mobile | queued | scenarios AC-TGYM-01..15 · open/val/no-image/busy/commit/pin/nav/fail/leave/dual/auth/no-filter · Maestro dual · store CAPTURE · e2eQa ON → `yarn e2e-qa-mobile` **chỉ** role QA |

### T-IOS-TGYM detail

- Screen: S-TGYM-01 · DES-MOB-FEEDBACK-FORM · FEEDBACK-FORM
- Controls: pageTitle · screenName · body · images · pins · btnSend · toastOk · pinFail · leaveModal · back
- Networking: BFF only · write seq SA · **cấm** app gọi WebService trực tiếp
- Offline: require network · toastFail · **no** offline submit queue · draft in-memory only
- GPS/camera/push: camera/gallery for ImageUpload OK · **cấm** GPS pin
- Cite: `ui/html-to-native-map.md` · `ui/design.md` · `handoff/design-compact.md` · `handoff/sa-compact.md`

### T-AND-TGYM detail

- Mirror T-IOS-TGYM trên Compose · cùng zone ids · cùng BFF contract · cùng toast/leave/offline rules
- Cite cùng map/design/sa compact

### Explicit non-goals

- **cấm** implement sibling `toi-gop-y` / `toi-gop-y-detail` trên slug này (nav only DEP-LIST / DEP-DETAIL)
- **cấm** invent feedback/nhan-dan API · require image · filter/export · typed CRUD · GPS
- **cấm** ERP.* / mfeStdUrl / yarn build|e2e|start:std ở TL
- **cấm** T-KIT-* (kit listed reuse · implement_kit)
- **cấm** gộp iOS+Android thành 1 task id không tách
- **cấm** Step 4b / migration / T-BE implement
- **cấm** overwrite peer `feedback` P1 Me sheet

## Skills pack (Dev)

| Task | Must load |
|------|-----------|
| T-IOS-TGYM | `/agent-dev-ios` · `/dev-ios-swiftui` · html-to-native-map · design-compact · sa-compact |
| T-AND-TGYM | `/agent-dev-android` · `/dev-android-compose` · html-to-native-map · design-compact · sa-compact |

## Handoff next

1. Dev: T-IOS-TGYM rồi T-AND-TGYM (parallel OK) · write `implement/ios.md` · `implement/android.md`
2. QA: T-QA-TGYM-01 · `qa/scenarios.md` · e2e-qa-mobile
3. Review: `review/findings.md`

## Notes

- `changeScope=new_page` · packKind=`sheet` · formPattern TextField+TextArea+ImageUpload+pin
- autoApprove ON · design_confirm=approve · solution_confirm=approve · route_confirm=approve
- e2eQa ON — **queued** QA · **cấm** e2e / start:std / yarn build ở TL
- DEP-LIST · DEP-DETAIL: sibling nav targets — note only · không gộp
- Peer `feedback` P1: **không** overwrite · slug riêng
- Write seq HARD: validate → files commit `app-feedback` → POST feedbacks → marks soft → toast → detail
- Dev handoff: iOS trước (native cwd) rồi Android · compact `handoff/team_lead-compact.md`

## Full paths

- task: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/task/toi-gop-y-moi.md`
- route_confirm: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/task/route_confirm.md`
- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/STATUS.md`
- design: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/ui/design.md`
- html-to-native-map: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/ui/html-to-native-map.md`
- solution: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/be/solution-discovery.md`
- prior compact: `handoff/{data_analy,po,design,sa}-compact.md`

## Version meta

skillId=agent-tl-mobile · skillVersion=2026.11.18.1 · workflowVersion=2026.11.18.1 · generatedAt=2026-11-19T12:42:26.000Z · analyHash=sha256:tgym-control-20261119a · bffContentHash=sha256:tgym-bff-20261119a
