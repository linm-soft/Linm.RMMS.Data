# Handoff compact — team_lead

schemaVersion: 1
feature: toi-thiet-bi
packKind: list
role: team_lead
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T07:40:00.000Z
taskId: task_96ad8129
autoApprove: ON
e2eQa: ON
route_confirm: route_a
analyHash: sha256:be97e9dd115552c9d337cdd9d2b0265a21417469eb69143f95f7b705a3cd345a

## Decisions
- changeScope: new_page (list sessions · **cấm** typed CRUD)
- formPattern: N/A (list + revoke confirm) · `#sc-toi-thiet-bi` · DES-MOB-DEVICES · ME-DEVICES
- thisAction: List ME-DEVICES only · revoke + confirm · current → reuse login-logout
- parent: `toi` `#meDevices` · back only · **không** gộp shell
- route_confirm: route_a (autoApprove) — push native · **không** URL HTTP mới · **cấm** mfeStdUrl
- repos: ios · android · bff AuthSessions · be Auth sessions* · **cấm ERP.*** · scaffold không
- T-BE: n/a · Step 4b SKIP · migration none
- T-KIT: n/a (reuse · kit_missing_confirm=implement_kit)
- T-IOS-TTB · T-AND-TTB pending Dev
- OUT: revoke-all UI · ipAddress · filter · export · invent devices RMMS
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thiết bị đăng nhập | LargeTitle | back → toi |
| devicesHint | Mỗi thiết bị… | Text meta | native adapt |
| device.label | label / Thiết bị | Card/ListRow | GET sessions |
| device.isCurrent | Thiết bị này | Badge | ẩn nếu false |
| device.signedInAt | Đăng nhập | Text datetime | dd/MM/yyyy HH:mm |
| device.lastSeenAt | Dùng gần nhất | Text datetime | — |
| deviceLogout | Đăng xuất thiết bị | Button danger+Confirm | POST revoke |
| confirmRevoke / toastOk | Confirm / Toast | kit | cấm raw alert |
| ipAddress / revokeAll | — | OUT | cấm UI |

## Screens / zones (ids only)
- S-TTB-01 · DES-MOB-DEVICES · ME-DEVICES · data-field=device · `#sc-toi-thiet-bi`
- filter=none · export=none · tabs=none · Leave N/A
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/ui/prototype/ios/index.html
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/ui/prototype/android/index.html
- peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 GET auth/sessions
- API-02 POST auth/sessions/{deviceId}/revoke · body `{}` · X-Device-Id required
- reuse: login-logout (revoke current)
- T-IOS-TTB · devSlash=/agent-dev-ios · skills=/ios-new-screen,/dev-ios-swiftui
- T-AND-TTB · devSlash=/agent-dev-android · skills=/android-new-screen,/dev-android-compose,/android-new-api-call
- T-BE n/a · T-KIT n/a · T-QA-TTB queued
- DoD iOS: xcodebuild iPhone 17 Pro (+ Max / iPad Pro 13-inch M5 nếu skill)
- DoD Android: gradlew :app:assembleDebug

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/task/toi-thiet-bi.md
- sa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/handoff/sa-compact.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/handoff/design-compact.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/ui/html-to-native-map.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/STATUS.md
