# Handoff compact — sa

schemaVersion: 1
feature: toi-cap-nhat
packKind: sheet
role: sa
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T10:49:00.000Z
taskId: task_2f1dd86c
autoApprove: ON
e2eQa: ON
solution_confirm: approve

## Decisions
- changeScope: new_page (sheet ME-INFO · **cấm** typed CRUD / ERP.*)
- arch: reuse Mobile.Bff Auth GET/PUT `auth/profile` + PUT `integration/users/me/profile` (404 OK) · **không** BFF/BE change · Step 4b skip
- formPattern: 3 TextField + dual PUT · dirty leave confirm · toast → /toi replace
- parent: `toi` `#meInfo` · back only · peer me-profile **không** overwrite
- offline: OFF-01 block save · GPS N/A
- kit: LinmTextField · LinmPrimaryButton · confirm · LinmToast dual
- leave copy DES: «Rời khỏi trang?» · «Thay đổi chưa lưu sẽ bị mất.» · Ở lại / Rời đi
- mfeStdUrl: — (**cấm**) · demo=N/A
- OUT: invent cap-nhat · users/{id} · password · sessions · ERP.* · export/filter/map
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Cập nhật thông tin | TopBar | infoTitle |
| fullName | Họ tên | TextField | required · → fullName |
| phone | Điện thoại | TextField | Auth phoneNumber · RMMS phone |
| email | Email | TextField | optional · `@` check |
| btnSave | Lưu thông tin | PrimaryButton | dual PUT · busy |
| toastOk / formError | Đã cập nhật… / Không cập nhật… | Toast / error | after ok / fail |
| leaveModal | dirty discard | Confirm | **cấm** UIAlert |

## Screens / zones (ids only)
- S-TCN-01 · ME-INFO · DES-MOB-INFO · #infoSheet
- filter=none · export=none · GPS=N/A
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/ui/prototype/ios/index.html
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/ui/prototype/android/index.html

## API / tasks (ids only)
- GET auth/profile → hydrate
- PUT auth/profile { fullName, phoneNumber, email } · hard fail
- PUT integration/users/me/profile { fullName, phone, email } · 404 OK
- T-TCN-IOS-01..03 · T-TCN-AND-01..03 · T-TCN-QA-01 (TL expand)
- next: /agent-team-lead-mobile · devSlash=/agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/be/solution-discovery.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/handoff/design-compact.md
- po compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/handoff/po-compact.md
- data_analy compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/handoff/data_analy-compact.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-cap-nhat-bff-endpoints.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/STATUS.md
