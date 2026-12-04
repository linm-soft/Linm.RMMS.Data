# Handoff compact — dev

schemaVersion: 1
feature: dang-nhap
packKind: shell
role: dev
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T18:20:00.000Z
taskId: task_8e705c1c
autoApprove: ON
e2eQa: ON (queued `/agent-qa*` only)
contentHashPrior: sha256:574ca993e1ce7ef35f53cdb214766946d102519c60049d9ff5266450c0ef2899

## Decisions
- changeScope: new_page
- formPattern: Full (shell auth · tabs none)
- mfeStdUrl: — (**cấm**)
- be: Mobile.Bff auth/* + session-window reuse · T-BE=n/a · migration none · cấm ERP.*
- thisAction: Đăng nhập only · sibling login-forgot stub · logout backlog
- shell gate: cold start unauth → `#sc-login` · **cấm** «Về Trang Chủ» AC ship
- build: iOS xcodegen+iPhone17ProMax+iPadM5 **PASS** · Android assembleDebug **PASS** · BFF dotnet **PASS**
- debt: none compile
- open questions: none
- next: `/agent-qa*` · T-QA-LOGIN-01 · e2e-qa-mobile

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| brand | Logo app | Image | AppIcon 192 |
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
- T-IOS-01 done · T-AND-01 done · T-BE-01=n/a
- T-QA-LOGIN-01 pending
- real-data §A/§B: PASS · map: none · catalog: none · migration: none

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/implement/android.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/task/dang-nhap.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/STATUS.md
- prior team_lead: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/handoff/team_lead-compact.md
