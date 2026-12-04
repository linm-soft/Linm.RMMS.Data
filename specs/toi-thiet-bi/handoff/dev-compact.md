# Handoff compact — dev

schemaVersion: 1
feature: toi-thiet-bi
packKind: list
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T07:32:32.000Z
taskId: task_0d8e95f0
autoApprove: ON
e2eQa: ON
slash: /agent-dev-ios + /agent-dev-android
changeScope: new_page
analyHash: sha256:be97e9dd115552c9d337cdd9d2b0265a21417469eb69143f95f7b705a3cd345a

## Decisions
- formPattern: N/A (list + revoke confirm) · `#sc-toi-thiet-bi` · DES-MOB-DEVICES · ME-DEVICES
- thisAction: List ME-DEVICES · revoke + confirm · current → reuse login-logout
- parent: `toi` `#meDevices` → push · back only · **không** gộp shell
- mfeStdUrl: — (**cấm**)
- mfe / be: native · BFF AuthSessionsController live · GET/POST sessions* · Step4b SKIP · T-BE n/a · **cấm ERP.***
- build: iOS xcodegen+xcodebuild iPhone 17 Pro **PASS** · Android assembleDebug **PASS** · BFF dotnet build **PASS**
- e2e ids: btn-back · device-row · btn-device-logout · btn-confirm-ok/cancel · sc-toi-thiet-bi
- OUT: revoke-all UI · ipAddress · filter · export
- open questions: none
- next: `/agent-qa-mobile` · e2eQa ON queued · **cấm** e2e ở Dev

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thiết bị đăng nhập | TopBar | btn-back → toi |
| devicesHint | Mỗi thiết bị… | Text meta | GAP-F-TTB-01 adapt |
| device.label | label / Thiết bị | Card title | fallback Thiết bị |
| device.isCurrent | Thiết bị này | Badge | ẩn nếu false |
| device.signedInAt | Đăng nhập | Text datetime | dd/MM/yyyy HH:mm |
| device.lastSeenAt | Dùng gần nhất | Text datetime | — |
| deviceLogout | Đăng xuất thiết bị | Button+Confirm | POST revoke |
| confirmRevoke / toastOk | Confirm / Toast | kit | cấm raw alert |
| ipAddress / revokeAll | — | OUT | cấm UI |

## Screens / zones (ids only)
- S-TTB-01 · DES-MOB-DEVICES · ME-DEVICES · data-field=device · `#sc-toi-thiet-bi`
- filter=none · export=none · tabs=none · Leave N/A
- reviewUrlIos/Android = STATUS prototype · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 GET auth/sessions
- API-02 POST auth/sessions/{deviceId}/revoke · body `{}`
- reuse: login-logout (revoke current)
- **T-IOS-TTB** done · **T-AND-TTB** done · T-BE=n/a · T-KIT=n/a
- **T-QA-TTB** queued · deps=T-IOS-TTB,T-AND-TTB

## Debt
- none

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/implement/android.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/task/toi-thiet-bi.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/STATUS.md
