# Team lead — Task — toi-doi-mat-khau (mobile)

> Status: **confirmed** · `/agent-tl-mobile` · autoApprove route_confirm · 2026-11-19T09:00:00.000Z · task `task_a8c87d19`

| Field | Value |
|-------|-------|
| feature | `toi-doi-mat-khau` |
| title | [Mobile] Đổi mật khẩu |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` (sheet form đổi MK · **cấm** typed CRUD) |
| packKind | **`sheet`** |
| stack | `native_dual` |
| formPattern | 3 SecureField + policy rules + primary POST · confirm local only · `#passwordSheet` · `DES-MOB-PASSWORD` · `ME-PASSWORD` |
| Feature Kind | sheet child under `toi` · **cấm** Kind web / Lin* / mfeStdUrl |
| route_confirm | **approve** (autoApprove=ON) — `toi` `#mePassword` → push `/toi/doi-mat-khau` · back → `toi` (dirty leave confirm) |
| autoApprove | **ON** |
| e2eQa | ON — queued `/agent-qa*` only · `yarn e2e-qa-mobile` · **cấm** TL/Dev chạy e2e / `start:std` |
| Step 4b | **SKIP** · `be_repo_confirm=rmms` · migration **none** · Auth Identity DONE |
| T-BE | **n/a** — BFF Auth `ChangePassword` [Authorize] live · downstream `users/me/change-password` · **cấm** invent `doi-mat-khau` / ERP.* |
| scaffold | **không** — repos có sẵn · **không** `/mobile-app-architecture` |
| thisAction | Sheet ME-PASSWORD only · POST Auth · leave dirty · **không** gộp shell |
| prior · data_analy | **confirmed** · `task_301d897c` · analyHash `sha256:tdmk-control-20261119a` |
| prior · po | **confirmed** · `po/requirement.md` · `task_e62f1f55` · DOD-01..09 |
| prior · design | **confirmed** · dual proto · `design_confirm=approve` · `task_50bc43ef` · real_view_parity=v1 |
| prior · sa | **confirmed** · `solution_confirm=approve` · `task_5b2db114` · contentHash `sha256:tdmk-sa-20261119a` |
| taskId | `task_a8c87d19` |
| skillVersion | `2026.11.18.1` |
| rulesVersion | `2026.11.15.2` |
| analyHash | `sha256:tdmk-control-20261119a` |
| bffContentHash | `sha256:tdmk-sa-20261119a` |
| updatedAt | `2026-11-19T09:00:00.000Z` |

**Cấm:** `ERP.Service.*` · invent `api/v1/doi-mat-khau` · `integration/users/*/change-password` · wire confirm · GET load · forgot/reset · `mfeStdUrl` · raw `UIAlert`/`AlertDialog` · overwrite peer `me-profile` section pwd · gộp shell `toi` · GPS/cam · export/filter · Step 4b / migration · queue write offline.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm=confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm=confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · Auth Identity change-password · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| Auth live | bearer same BFF · POST `auth/change-password` → Auth `users/me/change-password` |
| kit | `LinmSecureTextField` · Rule tone idle/ok/bad · `LinmPrimaryButton` · Confirm kit · `LinmToast` dual · TopBar · **không** `T-KIT-*` mới (`kit_missing_confirm=implement_kit`) |
| changeScope | `new_page` |
| demo | **N/A** · peerStdUrl= — · **cấm mfeStdUrl** |

### route_toi_doi_mat_khau (autoApprove=ON)

| | |
|--|--|
| Parent | Shell **Tôi** · row `#mePassword` → push this sheet |
| Deep link | `/toi/doi-mat-khau` (URL-MAP ChangePasswordPage) |
| Screen | S-TDMK-01 · `DES-MOB-PASSWORD` · `ME-PASSWORD` · `#passwordSheet` |
| Back | → parent `toi` only · dirty → leave confirm DES |
| Nav out | success toast → `/toi` **replace** · session Bearer **giữ** |
| Refresh | N/A — empty form · no GET load |
| route_confirm | **approve** · file `task/route_confirm.md` |

---

## Live gap (TL audit)

| Surface | Live | TL task |
|---------|------|---------|
| BFF Auth ChangePassword [Authorize] | **DONE** (SA) | **T-BE** = **n/a** · verify keep · **cấm** Step 4b |
| Auth Identity `users/me/change-password` | **DONE** | keep · **cấm** invent doi-mat-khau |
| iOS ChangePassword screen + VM + POST | **GAP-MOB-TDMK-SCR/POST** | **T-IOS-TDMK** |
| Android ChangePassword screen + VM + POST | **GAP-MOB-TDMK-SCR/POST** | **T-AND-TDMK** |
| Parent `toi` `#mePassword` → push | **GAP-MOB-TDMK-NAV** | wire dual · back only |
| Policy ≥6 + digit · match local | **GAP-MOB-TDMK-POLICY** | dual rules idle/ok/bad |
| Leave dirty confirm kit | **GAP-MOB-TDMK-LEAVE** | DES copy · **cấm** UIAlert |
| Peer `me-profile` pwd section | keep | **GAP-MOB-TDMK-PEER** · **cấm** overwrite |
| Offline → formError · no queue | **GAP-MOB-TDMK-OFF** | dual |
| Kit SecureField/Rule/Button/Confirm/Toast | dual reuse / implement_kit | **cấm** raw alert |

---

## Screens / zones (ids)

- S-TDMK-01 · DES-MOB-PASSWORD · ME-PASSWORD · `#passwordSheet`
- Zones: pageTitle · currentPassword · newPassword · againPassword · ruleLength · ruleDigit · ruleMatch · showPass · btnSave · toastOk · formError · leaveModal · back
- filter=none · export=none · tabs=none · Leave dirty confirm
- Prototype: `specs/toi-doi-mat-khau/ui/prototype/ios/index.html` · `…/android/index.html`
- Map cite: `specs/toi-doi-mat-khau/ui/html-to-native-map.md`
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/ui/prototype/ios/index.html`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/ui/prototype/android/index.html`
- real_view_parity=v1 · demo-parity PASS

## Inventory → fields

| id | label | controlHint | kit / notes |
|----|-------|-------------|-------------|
| pageTitle | Đổi mật khẩu | TopBar | passwordTitle |
| currentPassword | Mật khẩu hiện tại | SecureField | → body `currentPassword` |
| newPassword | Mật khẩu mới | SecureField | → body `newPassword` |
| againPassword | Nhập lại mật khẩu mới | SecureField | local confirm only · **không** wire |
| ruleLength | ≥6 ký tự | Rule | idle/ok/bad |
| ruleDigit | ≥1 chữ số | Rule | idle/ok/bad |
| ruleMatch | Khớp mật khẩu mới | Rule | idle/ok/bad · local |
| showPass | Hiện/Ẩn | IconButton | shared toggle dual |
| btnSave | Đổi mật khẩu | PrimaryButton | POST · busy «Đang lưu…» |
| toastOk | Đã đổi mật khẩu. | Toast | after 200 · then `/toi` replace |
| formError | Không đổi được mật khẩu. | error | fail / offline |
| leaveModal | dirty discard | Confirm | «Rời khỏi trang?» · «Thay đổi chưa lưu sẽ bị mất.» · Ở lại / Rời đi · **cấm** UIAlert |
| export / map / forgot | — | OUT | **cấm invent** |

## FormMode ↔ API

| FormMode / trigger | API | Task |
|--------------------|-----|------|
| view S-TDMK-01 | — (empty form · **cấm** GET load) | T-IOS-TDMK · T-AND-TDMK |
| local validate | — (policy ≥6 + digit · match) | T-IOS-TDMK · T-AND-TDMK |
| btnSave submit | **API-01** POST `mobile-bff/api/v1/auth/change-password` body `{ currentPassword, newPassword }` · `MobileAuthChangePasswordRequest` | T-IOS-TDMK · T-AND-TDMK |
| success 200 | toastOk → `/toi` replace · Bearer **giữ** | T-IOS-TDMK · T-AND-TDMK |
| fail / offline | formError · **no** queue | T-IOS-TDMK · T-AND-TDMK |
| dirty back | leaveModal Confirm kit | T-IOS-TDMK · T-AND-TDMK |
| OUT | confirm wire · GET · invent doi-mat-khau · forgot · ERP.* | **out of scope** |

**T-BE-\* = n/a** · Step 4b **SKIP** · entity/migration **none** · SA reuse live BFF Auth ChangePassword / Identity.

## Tasks

| id | role | deps | repo | devSlash | skills | status | DoD |
|----|------|------|------|----------|--------|--------|-----|
| **T-IOS-TDMK** | Dev | — | Linm.RMMS.Mobile.iOS | `/agent-dev-ios` · `/dev-ios-swiftui` | agent-dev-ios · kit map cite · offline require-net | pending | SwiftUI sheet `Presentation/Features/ToiDoiMatKhau` · zones DES-MOB-PASSWORD + inventory · empty form · policy rules · POST API-01 live · busy · toastOk+replace `/toi` · session giữ · leave Confirm kit DES (**cấm** UIAlert) · showPass toggle · formError offline · parent `#mePassword` nav · **cấm** overwrite me-profile · field parity html-to-native-map · **cấm** mfeStdUrl / ERP.* / invent API · `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · write `implement/ios.md` |
| **T-AND-TDMK** | Dev | — | Linm.RMMS.Mobile.Android | `/agent-dev-android` · `/dev-android-compose` | agent-dev-android · kit map cite · offline require-net | pending | Compose `presentation/feature/toi_doi_mat_khau` · parity dual kit · same API + zones · type ≥16 · leave Confirm (**cấm** AlertDialog) · **cấm** mfeStdUrl / ERP.* · `./gradlew` assembleDebug PASS · write `implement/android.md` |
| **T-BE-API** | — | — | — | — | — | **n/a** | POST auth/change-password **live** · không đổi contract · **không** Dev BE turn |
| **T-BE-MIG** | — | — | — | — | — | **n/a** | Step 4b SKIP · migration none |
| **T-QA-TDMK-01** | QA | T-IOS-TDMK · T-AND-TDMK | both | `/agent-qa-mobile` | e2e-qa-mobile | queued | scenarios DOD-01..09 · empty/validate/POST/toast+replace/session/leave/offline/dual/peer · Maestro dual · store CAPTURE · e2eQa ON → `yarn e2e-qa-mobile` **chỉ** role QA |

### T-IOS-TDMK detail

- Screen: S-TDMK-01 · DES-MOB-PASSWORD · ME-PASSWORD · `#passwordSheet`
- Controls: pageTitle · currentPassword · newPassword · againPassword · ruleLength/Digit/Match · showPass · btnSave · toastOk · formError · leaveModal · back
- Networking: BFF POST auth/change-password only · **cấm** app gọi WebService trực tiếp · **cấm** wire `againPassword`
- Offline: require network · formError · **no** write queue
- Session: Bearer Keychain **giữ** sau 200
- GPS/camera/push: N/A
- Cite: `ui/html-to-native-map.md` · `ui/design.md` · `handoff/design-compact.md` · `handoff/sa-compact.md`

### T-AND-TDMK detail

- Mirror T-IOS-TDMK trên Compose · cùng zone ids · cùng BFF contract · cùng toast/leave/offline/session rules
- Token EncryptedSharedPreferences · session giữ
- Cite cùng map/design/sa compact

### Explicit non-goals

- **cấm** invent `doi-mat-khau` API · forgot/reset · wire confirm · GET load
- **cấm** ERP.* / mfeStdUrl / yarn build|e2e|start:std ở TL
- **cấm** T-KIT-* (kit listed reuse · implement_kit nếu thiếu dual)
- **cấm** gộp iOS+Android thành 1 task id không tách
- **cấm** Step 4b / migration / T-BE implement
- **cấm** overwrite peer `me-profile` section pwd
- **cấm** gộp shell `toi` · export/filter · GPS/cam

## Skills pack (Dev)

| Task | Must load |
|------|-----------|
| T-IOS-TDMK | `/agent-dev-ios` · `/dev-ios-swiftui` · html-to-native-map · design-compact · sa-compact |
| T-AND-TDMK | `/agent-dev-android` · `/dev-android-compose` · html-to-native-map · design-compact · sa-compact |

## Handoff next

1. Dev: T-IOS-TDMK rồi T-AND-TDMK (parallel OK) · write `implement/ios.md` · `implement/android.md`
2. QA: T-QA-TDMK-01 · `qa/scenarios.md` · e2e-qa-mobile
3. Review: `review/findings.md`

## Notes

- `changeScope=new_page` · packKind=`sheet` · formPattern=3 SecureField + policy + POST
- autoApprove ON · design_confirm=approve · solution_confirm=approve · route_confirm=approve
- e2eQa ON — **queued** QA · **cấm** e2e / start:std / yarn build ở TL
- Gaps closed by Dev: GAP-MOB-TDMK-NAV/SCR/POST/POLICY/LEAVE/PEER/OFF-01
- Dev handoff: iOS trước (native cwd) rồi Android · compact `handoff/team_lead-compact.md`

## Full paths

- task: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/task/toi-doi-mat-khau.md`
- route_confirm: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/task/route_confirm.md`
- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/STATUS.md`
- design: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/ui/design.md`
- html-to-native-map: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/ui/html-to-native-map.md`
- solution: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/be/solution-discovery.md`
- prior compact: `handoff/{data_analy,po,design,sa}-compact.md`

## Version meta

skillId=agent-tl-mobile · skillVersion=2026.11.18.1 · workflowVersion=2026.11.18.1 · generatedAt=2026-11-19T09:00:00.000Z · analyHash=sha256:tdmk-control-20261119a · bffContentHash=sha256:tdmk-sa-20261119a
