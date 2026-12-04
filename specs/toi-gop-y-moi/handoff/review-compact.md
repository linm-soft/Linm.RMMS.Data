# Handoff compact — review

schemaVersion: 1
feature: toi-gop-y-moi
packKind: sheet
role: review
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T13:00:05.000Z
taskId: task_f69b1e61
autoApprove: ON
e2eQa: ON
review_confirm: approve
changeScope: new_page
analyHash: sha256:tgym-control-20261119a
bffContentHash: sha256:tgym-bff-20261119a

## Decisions
- thisAction: Sheet FEEDBACK-FORM code review · store_capture=skip · **cấm** e2e/build ở review
- formPattern: TextField+TextArea+ImageUpload+pin · primary POST · leave confirm · **cấm** typed CRUD
- review_confirm: **approve** · product code PASS · visual SKIP (no CORE PNG)
- QA prior: FAIL GAP-QA-E2E-MOB-02 · A10 PASS · residual re-QA adb (info · không fix_gaps code)
- peer: `feedback` P1 **không** overwrite · moi = ToiGopYMoi*
- route: `/toi/gop-y/moi` · write seq validate→app-feedback→POST feedbacks→marks soft→detail
- mfe / be: native · same BFF · Step 4b SKIP · **cấm** mfeStdUrl · **cấm ERP.***
- open questions: none
- next: roleOnly review **completed** · pipeline sheet closed (visual re-QA optional outside)

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle | TopBar | Gửi góp ý · PASS |
| screenName | TextField | max 256 · PASS |
| body | TextArea | max 4000 · PASS |
| images | ImageUpload | 0–10 · app-feedback · PASS |
| pins | Tap overlay | soft marks · PASS |
| btnSend | PrimaryButton | write seq · PASS |
| toastOk / pinFail | Toast | soft · PASS |
| leaveModal | Confirm | DES · cấm UIAlert · PASS |

## Screens / zones (ids only)
- S-TGYM-01 · DES-MOB-FEEDBACK-FORM · FEEDBACK-FORM · #feedbackForm
- screenName · body · images · pins · btnSend · toastOk/pinFail · leaveModal
- PNG: none · visual=skip
- reviewUrlIos/Android=prototype · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 files/commit app-feedback · API-02 POST feedbacks · API-03 marks soft
- T-IOS-TGYM / T-AND-TGYM: Dev PASS · T-QA-TGYM-01: FAIL infra · review: approve
- task_f69b1e61 → completed

## VERIFY
- code dual: PASS (spot-check)
- e2e visual: SKIP · **cấm** yarn e2e/build ở review
- no product P0/P1

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/review/findings.md
- qa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/handoff/qa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/STATUS.md
