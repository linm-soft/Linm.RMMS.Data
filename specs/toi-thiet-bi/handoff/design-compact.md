# Handoff compact — design

schemaVersion: 1
feature: toi-thiet-bi
packKind: list
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T07:35:00.000Z
taskId: task_24371b0f
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHashPrior: sha256:be97e9dd115552c9d337cdd9d2b0265a21417469eb69143f95f7b705a3cd345a

## Decisions
- changeScope: new_page (list sessions · **cấm** typed CRUD)
- formPattern: N/A (list + revoke confirm)
- thisAction: List ME-DEVICES only · revoke + confirm · current → reuse logout
- parent: `toi` `#meDevices` · back only · **không** gộp shell
- kit_missing_confirm: implement_kit · LinmCard/LinmListRow · LinmBadge · confirm · LinmToast dual
- mfe / be: native · BFF AuthSessions · **cấm** ERP.* · **cấm** mfeStdUrl
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- OUT: ipAddress · revoke-all UI · filter · export
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thiết bị đăng nhập | LargeTitle | shell title |
| devicesHint | Mỗi thiết bị… | Text meta | GAP-F-TTB-01 adapt |
| device.label | label / Thiết bị | Text | GET sessions |
| device.isCurrent | Thiết bị này | Badge | ẩn nếu false |
| device.signedInAt | Đăng nhập | Text datetime | dd/MM/yyyy HH:mm |
| device.lastSeenAt | Dùng gần nhất | Text datetime | — |
| deviceLogout | Đăng xuất thiết bị | Button danger+Confirm | POST revoke |
| confirmRevoke | Đăng xuất thiết bị này? | Confirm kit | cấm raw alert |
| toastOk | Đã đăng xuất thiết bị | Toast | after OK |
| ipAddress / revokeAll | — | OUT | cấm UI |

## Screens / zones (ids only)
- S-TTB-01 · DES-MOB-DEVICES · ME-DEVICES · data-field=device
- filter=none · export=none · tabs=none · Leave N/A
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/ui/prototype/ios/index.html
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/ui/prototype/android/index.html
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- board: ios/index.html · android/index.html
- demo-parity: ui/review/demo-parity.md PASS

## API / tasks (ids only)
- GET auth/sessions · POST auth/sessions/{deviceId}/revoke
- OUT: revoke-all UI · ipAddress · invent devices RMMS
- reuse: login-logout (revoke current)
- real-data §A/§B: PASS · map: none
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next)

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/ui/prototype/android/index.html
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/ui/review/demo-parity.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-thiet-bi-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-thiet-bi-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/STATUS.md
