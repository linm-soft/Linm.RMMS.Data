# Handoff compact — design

schemaVersion: 1
feature: toi-cap-nhat
packKind: sheet
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T10:46:09.000Z
taskId: task_c664b4a9
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHashPrior: sha256:tcn-control-20261119a

## Decisions
- changeScope: new_page (sheet form contact · **cấm** typed CRUD)
- formPattern: 3 TextField (fullName*/phone/email) + primary dual PUT · dirty leave confirm
- thisAction: Sheet ME-INFO only · GET hydrate · dual PUT Auth+RMMS (404 OK) · leave dirty · **không** gộp shell
- parent: `toi` `#meInfo` · back · dirty leave confirm
- peer: `me-profile` form — **cấm** overwrite
- kit_missing_confirm: implement_kit · LinmTextField · LinmPrimaryButton · confirm · LinmToast dual
- leave copy DES: «Rời khỏi trang?» · «Thay đổi chưa lưu sẽ bị mất.» · Ở lại / Rời đi (GAP-MOB-TCN-LEAVE-01)
- mfe / be: native · GET/PUT auth/profile · PUT integration/users/me/profile · **cấm** ERP.* · **cấm** mfeStdUrl
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- OUT: export · filter · map · password · avatar · invent cap-nhat API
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
| export / map / filter | — | OUT | cấm invent |

## Screens / zones (ids only)
- S-TCN-01 · DES-MOB-INFO · ME-INFO · #infoSheet
- filter=none · export=none · tabs=none · Leave dirty confirm
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/ui/prototype/ios/index.html
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/ui/prototype/android/index.html
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- board: ios/index.html · android/index.html
- demo-parity: ui/review/demo-parity.md PASS

## API / tasks (ids only)
- GET auth/profile
- PUT auth/profile { fullName, phoneNumber, email }
- PUT integration/users/me/profile { fullName, phone, email } · 404 OK
- OUT: invent cap-nhat · users/{id} · password · sessions · ERP.*
- real-data §A/§B: PASS · map: none
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next)

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/ui/prototype/android/index.html
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/ui/review/demo-parity.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-cap-nhat-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-cap-nhat-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/STATUS.md
