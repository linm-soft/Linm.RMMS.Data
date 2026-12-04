# Handoff compact — qa

schemaVersion: 1
feature: dang-nhap
packKind: shell
role: qa
status: blocked
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T18:24:30.000Z
taskId: task_b503d164
autoApprove: ON
e2eQa: ON
contentHashPrior: sha256:574ca993e1ce7ef35f53cdb214766946d102519c60049d9ff5266450c0ef2899

## Decisions
- changeScope: new_page
- formPattern: Full (shell auth · tabs none)
- verdict: **FAIL**
- method: yarn e2e-qa-mobile ×1 · --ios-phase=phase1_iphone · --skip-start
- A10-BFF: PASS · A11-LAUNCH: FAIL (simctl org.linmsoft.rmms code=4)
- PNG: none · visual align: SKIP (no CORE) · **cấm** PASS static
- store: incomplete · store_skip=cấm · worker skip capture → Pending capture
- GAP: GAP-QA-E2E-MOB-01
- mfeStdUrl: — (**cấm**)
- open questions: none
- next: queue failed → qa_fail_rollback · Dev fix launch · **cấm** QA rerun CLI

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| brand | Logo app | Image | not captured |
| userName | Tài khoản | Text | #f-user |
| password | Mật khẩu | SecureText | #f-pass |
| submit | Đăng nhập | Button | #btn-login |
| forgot | Quên mật khẩu? | Text link | sibling |
| signal | Tín hiệu | SignalQuality | chrome |

## Screens / zones (ids only)
- DES-MOB-LOGIN · #sc-login · DES-MOB-HOME-STUB
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/prototype/ios/index.html#sc-login
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/prototype/android/index.html#sc-login
- PNG paths: — (missing)

## API / tasks (ids only)
- API-01 login · API-02 refresh · API-03 session-window
- T-QA-LOGIN-01 **FAIL**
- T-IOS-01/T-AND-01 prior confirmed · runtime launch fail

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/qa/store/dang-nhap/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/qa/store/dang-nhap/manifest.json
- prior dev: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/handoff/dev-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/STATUS.md
