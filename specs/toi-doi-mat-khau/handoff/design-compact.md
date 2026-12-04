# Handoff compact — design

schemaVersion: 1
feature: toi-doi-mat-khau
packKind: sheet
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T08:55:00.000Z
taskId: task_50bc43ef
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHashPrior: sha256:tdmk-control-20261119a

## Decisions
- changeScope: new_page (sheet form đổi MK · **cấm** typed CRUD)
- formPattern: 3 SecureField + policy rules + primary POST · confirm local only
- thisAction: Sheet ME-PASSWORD only · POST Auth · leave dirty · **không** gộp shell
- parent: `toi` `#mePassword` · back · dirty leave confirm
- peer: `me-profile` section pwd — **cấm** overwrite
- kit_missing_confirm: implement_kit · LinmSecureTextField · rule tone · LinmPrimaryButton · confirm · LinmToast dual
- leave copy DES: «Rời khỏi trang?» · «Thay đổi chưa lưu sẽ bị mất.» · Ở lại / Rời đi
- mfe / be: native · POST auth/change-password · **cấm** ERP.* · **cấm** mfeStdUrl
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- OUT: export · filter · forgot · wire confirm · invent doi-mat-khau API
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Đổi mật khẩu | TopBar | passwordTitle |
| currentPassword | Mật khẩu hiện tại | SecureField | → currentPassword |
| newPassword | Mật khẩu mới | SecureField | → newPassword |
| againPassword | Nhập lại mật khẩu mới | SecureField | local only |
| ruleLength/Digit/Match | policy | Rule | idle/ok/bad |
| showPass | Hiện/Ẩn | IconButton | shared toggle |
| btnSave | Đổi mật khẩu | PrimaryButton | POST · busy |
| toastOk / formError | Đã đổi… / Không đổi… | Toast / error | 200 / fail |
| leaveModal | dirty discard | Confirm | **cấm** UIAlert |
| export / map / forgot | — | OUT | cấm invent |

## Screens / zones (ids only)
- S-TDMK-01 · DES-MOB-PASSWORD · ME-PASSWORD · #passwordSheet
- filter=none · export=none · tabs=none · Leave dirty confirm
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/ui/prototype/ios/index.html
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/ui/prototype/android/index.html
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- board: ios/index.html · android/index.html
- demo-parity: ui/review/demo-parity.md PASS

## API / tasks (ids only)
- POST auth/change-password { currentPassword, newPassword }
- OUT: confirm wire · GET load · integration/users/*/change-password · invent doi-mat-khau · forgot
- real-data §A/§B: PASS · map: none
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next)

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/ui/prototype/android/index.html
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/ui/review/demo-parity.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-doi-mat-khau-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-doi-mat-khau-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/STATUS.md
