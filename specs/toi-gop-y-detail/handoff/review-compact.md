# Handoff compact — review

schemaVersion: 1
feature: toi-gop-y-detail
packKind: sheet
role: review
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T15:05:00.000Z
taskId: task_230a8481
autoApprove: ON
e2eQa: ON
review_confirm: approve
changeScope: new_page
analyHash: sha256:tgyd-hint-20261119a
bffContentHash: sha256:tgyd-bff-20261119a
contentHashPrior: sha256:tgyd-dev-20261119a

## Decisions
- thisAction: Sheet FEEDBACK-DETAIL code review · store_capture=skip · **cấm** e2e/build ở review
- formPattern: read sheet + admin confirm/reply · pin RO · reply 0–10 · **cấm** typed CRUD
- review_confirm: **approve** · product code PASS · visual SKIP (no CORE PNG)
- QA prior: FAIL GAP-QA-E2E-MOB-02 · A10 PASS · residual re-QA adb (info · không fix_gaps code)
- peer: `feedback` P1 **không** overwrite · detail = ToiGopYDetail*
- route: `/toi/gop-y/:id` · GET by id · POST status · leave confirm dirty
- mfe / be: native · same BFF · Step 4b SKIP · **cấm** mfeStdUrl · **cấm ERP.***
- soft: nextTicketId fallback · URL-MAP soft doc GAP
- open questions: none
- next: roleOnly review **completed** · pipeline sheet closed (visual re-QA optional outside)

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle | TopBar | Chi tiết góp ý · PASS |
| screenName / body | Text read | GET · PASS |
| images | Image+pin RO | hide empty · PASS |
| sender / status | Text / Badge | PASS |
| ticket* / timeline | Text | nếu ticketId · PASS |
| reply* | Text / Image | GET · PASS |
| btnCopy / reject / next | Button | adminGate · PASS |
| confirmForm / replyForm | fields + upload | POST status · 0–10 · PASS |
| toastOk / toastFail | Toast | require-net · PASS |
| leaveModal | Confirm | dirty · PASS |

## Screens / zones (ids only)
- S-TGYD-01 · DES-MOB-TGYD · FEEDBACK-DETAIL · #feedbackDetail
- pageTitle · body · images · sender · status · ticket* · reply* · btnCopy/reject/next · confirmForm/replyForm · toast*
- PNG: none · visual=skip
- reviewUrlIos/Android=prototype · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- GET integration/feedbacks/{id} · POST …/{id}/status · files · marks
- T-IOS-TGYD / T-AND-TGYD: Dev PASS · T-QA-TGYD-01: FAIL infra · review: approve
- task_230a8481 → completed

## VERIFY
- code dual: PASS (spot-check)
- e2e visual: SKIP · **cấm** yarn e2e/build ở review
- no product P0/P1

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/review/findings.md
- qa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/handoff/qa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/STATUS.md
