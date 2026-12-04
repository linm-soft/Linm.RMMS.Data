# Handoff compact — review

schemaVersion: 1
feature: cuc-tuan-tuan-kiem
packKind: list
role: review
status: blocked
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T02:45:00.000Z
taskId: task_755a0852
contentHash: sha256:cttk-review-fixgaps-20261119-024500
slash: /agent-review-mobile
review_confirm: fix_gaps
post_review: skip
autoApprove: ON
e2eQa: ON

## Decisions
- changeScope: new_page (native dual list RO · GET patrol/sessions?patrolType=Tuần kiểm + findings + journal)
- formPattern: N/A (session picker + search + findings + journal + pager · no write)
- mfeStdUrl: — · **cấm** start:std / e2e / crawl @ review VERIFY GATE
- Security/DTO static: PASS · dual · pageSize 20 · session gate · live GET · **cấm** ERP.*
- GAP-MOB-REAL-02: Closed (no mock)
- GAP-QA-REAL-01: OPEN · GAP-MOB-E2E-VIS-01: OPEN (PNG none)
- QA gaps: GAP-QA-E2E-MOB-02 · GAP-QA-STORE-01/03
- review_confirm: **fix_gaps** · next=`qa_fail_rollback` → store bundle + adb → Pending capture → re-review
- twin: hoat-dong-tuan-tuan-kiem shared · detail/hub tile deferred Accept
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack/title | hub / Tuần kiểm | BackButton/NavTitle | PH-00 · static OK · live unproven |
| sessionPicker | Phiên tuần kiểm | Select | PH-01 · GET sessions · gate |
| searchInput/Btn | Tìm… / Tìm | SearchField/TextButton | PH-02 · haystack · page=1 |
| listHost + rows | code·hangMuc·kind·status·km·due | List/Text/Chip | PH-02 · §B |
| journalHost + rows | kind·narrative·review·at·km | List/Text/Chip | PH-03 · static |
| need/empty/error/retry | copies | EmptyState/SecondaryButton | PH-04 · no mock |
| pager* | Trang {page}/{total} | IconButton/Text | PH-05 · size 20 |

## Screens / zones (ids only)
- DES-MOB-CTTK `#sc-cuc-tuan-tuan-kiem` · PH-00..05 · data-testid=cuc-tuan-tuan-kiem
- PNG: **none** · store CAPTURE FAIL
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/ui/prototype/ios/index.html#sc-cuc-tuan-tuan-kiem
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/ui/prototype/android/index.html#sc-cuc-tuan-tuan-kiem
- peerStdUrl=—

## API / tasks (ids only)
- FormMode↔API: RO GET patrol/sessions + findings(sessionId) + reviewed-journal-lines · pageSize 20
- T-IOS/AND done · T-QA FAIL · T-REVIEW → fix_gaps
- debt: Pixel_2 adb + store bundle (QA infra) · detail/hub deferred

## Findings counts
- P0: 0 · Must vision: 1 (GAP-MOB-E2E-VIS-01) · QA e2e/store: 2 · GAP-QA-REAL-01 OPEN
- review_confirm: fix_gaps · post_review: skip

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/review/findings.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/qa/store/cuc-tuan-tuan-kiem/CAPTURE.md
- qa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/handoff/qa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/STATUS.md

<!-- compact schemaVersion=1 role=review feature=cuc-tuan-tuan-kiem taskId=task_755a0852 -->
