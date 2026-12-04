# Handoff compact — review

schemaVersion: 1
feature: dang-nhap
packKind: shell
role: review
status: blocked
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T18:28:00.000Z
taskId: task_f1db6963
contentHash: sha256:5e477596185ad016424f84cb697ea22393bacd8b75813817ae87f67eb4dbc22f
contentHashPrior: sha256:574ca993e1ce7ef35f53cdb214766946d102519c60049d9ff5266450c0ef2899
autoApprove: ON
e2eQa: ON

## Decisions
- changeScope: new_page (shell auth `#sc-login`)
- formPattern: Full (tabs none)
- review_confirm: **fix_gaps** (autoApprove=ON)
- align_confirm: blocked · GAP-MOB-E2E-VIS-01 (no CORE PNG)
- findings counts: P0 open=4 · Must align OPEN · security P0=0
- mfe / be: Mobile.Bff auth/login · refresh-token · session-window · Step 4b N/A · **cấm ERP.*** · **cấm mfeStdUrl**
- open questions: none
- next: `/agent-qa*` `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · rồi review lại · **cấm** phase=done

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| brand | Logo app | Image | AppIcon · vision defer |
| userName | Tài khoản | Text | #f-user · dual OK |
| password | Mật khẩu | SecureText | #f-pass · dual OK |
| submit | Đăng nhập | Button | #btn-login · API-01 |
| forgot | Quên mật khẩu? | Text link | sibling pending_confirm |
| signal | Tín hiệu | SignalQuality | chrome |

## Screens / zones (ids only)
- DES-MOB-LOGIN · BRAND · FORM · `#sc-login` · DES-MOB-HOME-STUB
- PNG: **none** · store incomplete · CAPTURE FAIL
- reviewUrlIos/Android: ui/prototype/{ios,android}/index.html#sc-login

## API / tasks (ids only)
- FormMode↔API: Login→POST auth/login · refresh · session-window
- T-IOS-01/T-AND-01: prior Dev PASS · T-QA-LOGIN-01: FAIL · T-REVIEW-ALIGN: FAIL
- GAP: GAP-QA-E2E-MOB-01 · GAP-QA-E2E-02 · GAP-MOB-E2E-VIS-01 · GAP-QA-STORE-03 · GAP-QA-REAL-01

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/review/findings.md
- qa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/handoff/qa-compact.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/qa/store/dang-nhap/CAPTURE.md
- bugs: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/qa/bugs/dang-nhap.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/STATUS.md
