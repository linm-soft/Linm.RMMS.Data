# Handoff compact — sa

schemaVersion: 1
feature: dang-nhap
packKind: shell
role: sa
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T01:12:00.000Z
taskId: task_0df6b748
autoApprove: ON
e2eQa: ON
solution_confirm: approve
contentHashPrior: sha256:574ca993e1ce7ef35f53cdb214766946d102519c60049d9ff5266450c0ef2899
bffContentHash: sha256:bb08689f33ad492e0147005028cc53b88fc55f5226ab4ea62e2eb126b714f594

## Decisions
- changeScope: new_page
- formPattern: Full (shell auth · tabs none)
- FormMode↔API: Login→POST auth/login · refresh→POST auth/refresh-token · gate→GET contract-accounts/session-window
- entity/migration: none · TZ/XCO/SHARE=N/A
- mfe: — (native · cấm mfeStdUrl) · be: Mobile.Bff auth/* + session-window · cấm ERP.*
- thisAction: Đăng nhập only · sibling login-forgot=pending_confirm · logout=backlog
- offline: toast · no auth queue · GPS/camera/push=N/A
- store: no signup delete-TK · cấm localhost/LAN ship
- open questions: none
- next: /agent-team-lead-mobile · then /agent-dev-ios + /agent-dev-android

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| brand | Logo app | Image | AppIcon |
| userName | Tài khoản | Text | body.userName |
| password | Mật khẩu | SecureText | body.password |
| submit | Đăng nhập | Button | API-01 |
| forgot | Quên mật khẩu? | Text link | sibling |
| signal | Tín hiệu | SignalQuality | chrome |

## Screens / zones (ids only)
- DES-MOB-LOGIN · DES-MOB-LOGIN-BRAND · DES-MOB-LOGIN-FORM · #sc-login · DES-MOB-HOME-STUB
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/prototype/ios/index.html#sc-login
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/prototype/android/index.html#sc-login
- peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 POST auth/login
- API-02 POST auth/refresh-token
- API-03 GET contract-accounts/session-window
- API-04 POST auth/forgot-password (sibling · pending_confirm · GAP-MOB-ACT-02)
- real-data §A/§B: PASS · map: none · catalog: none · migration: none

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/dang-nhap-bff-endpoints.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/STATUS.md
