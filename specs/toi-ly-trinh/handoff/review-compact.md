# Handoff compact — review

schemaVersion: 1
feature: toi-ly-trinh
packKind: sheet
role: review
status: fix_gaps
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T08:12:00.000Z
taskId: task_bec7e3ac
autoApprove: ON
e2eQa: ON
slash: /agent-review-mobile
changeScope: new_page
analyHash: sha256:tlt-ctrl-20261119a
bffContentHash: sha256:tlt-bff-20261119a
review_confirm: fix_gaps

## Decisions
- formPattern: N/A (2 cards + primary CTA) · `#meChainage` · DES-MOB-CHAINAGE · ME-CHAINAGE
- verdict: **fix_gaps** · chain compact PASS · demo-parity PASS · Dev artifact PASS · **QA FAIL** → ship BLOCKED
- visual: **BLOCKED** · GAP-MOB-E2E-VIS-01 · no CORE PNG · **cấm** e2e ở review
- launch: GAP-QA-E2E-MOB-02 · simctl FBS code=4 · Pending capture → re-QA
- mfeStdUrl: — (**cấm**) · ERP.*: **cấm** · Step4b SKIP
- DEP-XNT: known debt · CTA toast sibling · không gộp
- open questions: none
- next: Pending capture · `/agent-qa-mobile` · then re-`/agent-review-mobile` khi capture PASS

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Lý trình của tôi | TopBar | not captured |
| segment.line | spanLine | Text | GAP-F-TLT-01 |
| noSpan | Chưa có tuyến… | Text empty | GAP-F-TLT-03 |
| confirmation.when | datetime | Text | vi-VN |
| confirmation.meta | span / manager | Text | GAP-F-TLT-04 |
| noHistory | Chưa có lần xác nhận. | Text empty | — |
| updateChainage | Cập nhật lý trình | Button primary | toast sibling · OUT POST |
| toastFail | Không tải được lý trình. | Toast | load/offline |

## Screens / zones (ids only)
- S-TLT-01 · DES-MOB-CHAINAGE · ME-CHAINAGE · segment · confirmation · chainage.update · noSpan · noHistory
- PNG: none · store manifest ok=false
- reviewUrlIos/Android = prototype/ios|android/index.html · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 GET auth/profile · OUT POST/GIS/CRUD
- T-IOS-TLT/T-AND-TLT done · T-QA-TLT-01 FAIL · task_bec7e3ac review fix_gaps

## Debt
- GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01 (P0 block ship)
- DEP-XNT sibling draft

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/review/findings.md
- qa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/handoff/qa-compact.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/qa/store/toi-ly-trinh/CAPTURE.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/STATUS.md
