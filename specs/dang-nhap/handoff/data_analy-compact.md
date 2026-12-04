# Handoff compact — data_analy

schemaVersion: 1
feature: dang-nhap
packKind: shell
role: data_analy
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T17:56:00.000Z
taskId: task_1f0c62d6

## Decisions
- changeScope: new_page
- formPattern: Full (shell login · tabs none)
- mfe: — (native · cấm mfeStdUrl / Lin* / erp-form-context)
- be: Linm.RMMS.Mobile.Bff `mobile-bff/api/v1/auth/*` + WebService session-window · cấm ERP.*
- brand: logo/mobile AppIcon
- aliasCtx: login.md SSOT
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| brand | Logo app | Image | AppIcon |
| userName | Tài khoản | Text | required |
| password | Mật khẩu | SecureText | eye=chrome |
| submit | Đăng nhập | Button | POST auth/login |
| forgot | Quên mật khẩu? | Text link | sibling login-forgot |
| signal | Tín hiệu | SignalQuality | chrome |

## Screens / zones (ids only)
- DES-MOB-LOGIN · DES-MOB-LOGIN-BRAND · DES-MOB-LOGIN-FORM · `#sc-login`
- reviewUrl= (Design sau)
- peerStdUrl= —

## API / tasks (ids only)
- POST auth/login · POST auth/refresh-token · GET contract-accounts/session-window
- sibling: POST auth/forgot-password (pending_confirm)
- real-data §A/§B: PASS · map: none · catalog: none

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/dang-nhap-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/dang-nhap-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/dang-nhap-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/dang-nhap-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/dang-nhap.md
