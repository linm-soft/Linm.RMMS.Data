# Handoff compact — review

schemaVersion: 1
feature: toi-doi-mat-khau
packKind: sheet
role: review
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T09:09:28.000Z
taskId: task_01371512
contentHashPrior: sha256:tdmk-sa-20261119a
analyHash: sha256:tdmk-control-20261119a
autoApprove: ON
e2eQa: ON
review_confirm: fix_gaps
slash: /agent-review-mobile

## Decisions
- changeScope: new_page (sheet ME-PASSWORD · POST Auth · leave dirty · **không** gộp shell)
- formPattern: 3 SecureField + policy rules + primary POST · confirm local only
- Spec chain + Dev VERIFY: **PASS** · design/sa/tl confirms approve · dual kit · Step 4b skip
- QA e2e: **FAIL** · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01 · store_capture=skip · align blocked
- review_confirm: **fix_gaps** (autoApprove) — Spec+Dev OK · e2e/visual phải re-QA
- **cấm** implement · **cấm** e2e/start:std/build tại role này · **cấm** ERP.* · **cấm** mfeStdUrl
- peer: me-profile **không** overwrite pwd
- next: `/agent-qa-mobile` sau Pixel_2 adb stable · qa_fail_rollback Pending capture
- open questions: none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle | TopBar | Đổi mật khẩu |
| currentPassword/newPassword | SecureField | → wire POST |
| againPassword | SecureField | local only |
| ruleLength/Digit/Match | Rule | ≥6 + digit |
| showPass | kit toggle | LinmSecureTextField |
| btnSave | PrimaryButton | POST · busy |
| toastOk/formError | Toast/error | 200 / fail·offline |
| leaveModal | Confirm | DES · cấm UIAlert |
| export/forgot | OUT | cấm invent |

## Screens / zones (ids only)
- S-TDMK-01 · DES-MOB-PASSWORD · ME-PASSWORD · `#passwordSheet`
- PNG: **none** · align blocked
- reviewUrlIos/Android = prototype/ios|android/index.html

## API / tasks (ids only)
- API-01 POST auth/change-password { currentPassword, newPassword }
- T-IOS/AND-TDMK: Dev PASS · T-BE n/a · T-QA-TDMK-01: fail · T-REVIEW: fix_gaps
- Gaps open: GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01

## VERIFY
- Spec/Dev: PASS (prior compact)
- e2e-qa-mobile: FAIL (prior QA · **cấm** re-run ở review)
- Visual: blocked (no CORE PNG)

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/review/findings.md
- qa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/handoff/qa-compact.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/qa/store/toi-doi-mat-khau/CAPTURE.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/STATUS.md
