# Handoff compact — team_lead

schemaVersion: 1
feature: dang-nhap
packKind: shell
role: team_lead
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T18:14:00.000Z
taskId: task_992ae6be
autoApprove: ON
e2eQa: ON
route_confirm: approve
contentHashPrior: sha256:574ca993e1ce7ef35f53cdb214766946d102519c60049d9ff5266450c0ef2899

## Decisions
- changeScope: new_page
- formPattern: Full (shell auth · tabs none)
- ios_repo + android_repo: confirmed · scaffold_new=no
- route_confirm: approve · cold start #sc-login · deep link N/A
- thisAction: Đăng nhập only · sibling login-forgot=pending_confirm · logout=backlog
- T-BE-01: **n/a** (SA reuse BFF auth/* + session-window · migration none)
- kit reuse: LinmTextField · LinmSecureTextField · LinmPrimaryButton · LinmNetSignalMark · LinmToast · LinmKeyboardAwareScroll · **cấm** T-KIT-*
- mfe: — (native · cấm mfeStdUrl) · be: Mobile.Bff · cấm ERP.*
- open questions: none
- next: /agent-dev-ios + /agent-dev-android · then /agent-qa*

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| brand | Logo app | Image | AppIcon |
| tagline | Quản lý bảo trì đường bộ | Static | title |
| userName | Tài khoản | Text | #f-user |
| password | Mật khẩu | SecureText | #f-pass |
| submit | Đăng nhập | Button | API-01 |
| forgot | Quên mật khẩu? | Text link | sibling stub |
| signal | Tín hiệu | SignalQuality | chrome |

## Screens / zones (ids only)
- DES-MOB-LOGIN · DES-MOB-LOGIN-BRAND · DES-MOB-LOGIN-FORM · #sc-login · DES-MOB-HOME-STUB
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/prototype/ios/index.html#sc-login
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/prototype/android/index.html#sc-login
- peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 POST auth/login · API-02 refresh-token · API-03 session-window
- T-IOS-01 · devSlash=/agent-dev-ios · /dev-ios-swiftui · deps=—
- T-AND-01 · devSlash=/agent-dev-android · /dev-android-compose · deps=—
- T-BE-01=n/a · T-QA-LOGIN-01 deps=T-IOS-01+T-AND-01
- real-data §A/§B: PASS · map: none · catalog: none · migration: none

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/task/dang-nhap.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/design.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/html-to-native-map.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/be/solution-discovery.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/STATUS.md
- prior sa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/handoff/sa-compact.md
