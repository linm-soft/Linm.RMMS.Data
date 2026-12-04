# Handoff compact — design

schemaVersion: 1
feature: dang-nhap
packKind: shell
role: design
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T01:10:00.000Z
taskId: task_a8c9abd1
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHashPrior: sha256:574ca993e1ce7ef35f53cdb214766946d102519c60049d9ff5266450c0ef2899

## Decisions
- changeScope: new_page
- formPattern: Full (shell auth gate · tabs none)
- cold start: #sc-login · cấm overlay «Về Trang Chủ» AC ship
- brand: AppIcon 192 alpha · tagline «Quản lý bảo trì đường bộ» · cấm device label / rmms.png
- thisAction: Đăng nhập only · sibling login-forgot stub · logout backlog
- kit: LinmTextField · LinmSecureTextField · LinmPrimaryButton · LinmNetSignalMark · LinmToast · LinmKeyboardAwareScroll
- mfe: — (native · cấm mfeStdUrl) · be: Mobile.Bff auth/* + session-window · cấm ERP.*
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| brand | Logo app | Image | AppIcon · DES-MOB-LOGIN-BRAND |
| tagline | Quản lý bảo trì đường bộ | Static | title only |
| userName | Tài khoản | Text | #f-user · required |
| password | Mật khẩu | SecureText | #f-pass · eye=chrome |
| submit | Đăng nhập | Button | #btn-login · POST auth/login |
| forgot | Quên mật khẩu? | Text link | sibling |
| signal | Tín hiệu | SignalQuality | chrome · cấm tap cycle |

## Screens / zones (ids only)
- DES-MOB-LOGIN · DES-MOB-LOGIN-BRAND · DES-MOB-LOGIN-FORM · #sc-login · DES-MOB-HOME-STUB
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/prototype/ios/index.html#sc-login
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/prototype/android/index.html#sc-login
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- board: ios/index.html · android/index.html
- demo-parity: ui/review/demo-parity.md PASS

## API / tasks (ids only)
- POST auth/login · POST auth/refresh-token · GET contract-accounts/session-window
- sibling: POST auth/forgot-password (pending_confirm)
- real-data §A/§B: PASS · map: none · catalog: none
- next: /agent-sa-mobile · devSlash=/agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/prototype/android/index.html
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/review/demo-parity.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/dang-nhap-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/dang-nhap-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/STATUS.md
