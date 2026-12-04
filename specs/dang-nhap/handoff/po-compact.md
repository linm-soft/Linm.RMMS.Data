# Handoff compact — po

schemaVersion: 1
feature: dang-nhap
packKind: shell
role: po
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T18:01:18.000Z
taskId: task_4889607d

## Decisions
- changeScope: new_page
- formPattern: Full (shell login · tabs none)
- packKind: shell confirm · Grid AC=N/A · Report AC=N/A
- Leave: N/A dirty · toast fail/offline · cấm native alert
- thisAction: Đăng nhập only · sibling login-forgot=pending_confirm · logout=backlog
- mfe: — (native · cấm mfeStdUrl)
- be: Mobile.Bff auth/* + session-window · cấm ERP.*
- hash skip: contentHash sha256:574ca993… · cấm re-scan demo
- GAP-PO-STORE-01: N/A (no signup)
- autoApprove: ON · next Design
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| brand | Logo app | Image | AppIcon logo/mobile |
| userName | Tài khoản | Text | required · #f-user |
| password | Mật khẩu | SecureText | eye=chrome |
| submit | Đăng nhập | Button | POST auth/login |
| forgot | Quên mật khẩu? | Text link | sibling |
| signal | Tín hiệu | SignalQuality | chrome |

## Screens / zones (ids only)
- DES-MOB-LOGIN · DES-MOB-LOGIN-BRAND · DES-MOB-LOGIN-FORM · `#sc-login`
- Pattern=Full shell · Leave=N/A · controlHint cite=yes
- reviewUrl= (Design sau · dual file:// mobile-p1 #sc-login)
- peerStdUrl= — · mfeStdUrl=cấm
- devSlash: /agent-dev-ios + /agent-dev-android

## API / tasks (ids only)
- POST auth/login · POST auth/refresh-token · GET contract-accounts/session-window
- sibling: POST auth/forgot-password (pending_confirm)
- real-data §A/§B: PASS · map: none · catalog: none

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/dang-nhap-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/dang-nhap-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/dang-nhap-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/dang-nhap-action-tree.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/STATUS.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/handoff/data_analy-compact.md
