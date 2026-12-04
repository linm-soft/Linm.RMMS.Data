# Handoff compact — review

schemaVersion: 1
feature: cuc-ke-hoach
packKind: hub
role: review
status: blocked
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T00:00:00.000Z
taskId: task_cbed4917
contentHash: sha256:a62b41cdae3d7c811291017721778c2717abcb2a69eb05e804addd789fd89ca0+review-fixgaps
priorHash: sha256:a62b41cdae3d7c811291017721778c2717abcb2a69eb05e804addd789fd89ca0
slash: /agent-review-mobile
review_confirm: fix_gaps
post_review: skip
autoApprove: ON
e2eQa: ON

## Decisions
- changeScope: new_page (native dual hub · URL-MAP `/cuc/ke-hoach` · api —)
- formPattern: N/A (hub · no submit)
- mfeStdUrl: — · **cấm** start:std / e2e / crawl @ review VERIFY GATE
- Security/DTO static: PASS · LOOKUP SSOT dual · kids no-op · no API · **cấm** ERP.*
- GAP-MOB-REAL-02: Closed (LOOKUP §B)
- GAP-QA-REAL-01: OPEN · GAP-MOB-E2E-VIS-01: OPEN (PNG none)
- QA gaps: GAP-QA-E2E-MOB-01 · GAP-QA-E2E-MOB-02 · GAP-QA-STORE-01/03
- review_confirm: **fix_gaps** · next=`qa_fail_rollback` → store bundle + adb → Pending capture → re-review
- twin: hoat-dong-ke-hoach pending_confirm (cấm auto start)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kế hoạch bảo trì | Text | LOOKUP · static OK · live unproven |
| navBack | Quay lại | BackButton | → cuc-dbvn |
| rowPlanInfo | Thông tin chung | HubRow | → cuc-ke-hoach-thong-tin |
| zone1..4 | Khu QLĐB 1..4 | Accordion | zone1 default · focus |
| kidRoutine/Periodic/Emergency | BD TX / SC ĐK / SC ĐX | PlaceholderRow | ×4 · no-op |
| pendingCopy | Chưa có màn hình. | Text | caption 13 |

## Screens / zones (ids only)
- DES-MOB-CUC-KE-HOACH `#sc-cuc-ke-hoach` · LAY-PLAN · PH-HUB · data-testid=cuc-ke-hoach
- PNG: **none** · store CAPTURE FAIL
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/ui/prototype/ios/index.html#sc-cuc-ke-hoach
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/ui/prototype/android/index.html#sc-cuc-ke-hoach
- peerStdUrl=—

## API / tasks (ids only)
- FormMode↔API: N/A · BFF none · Step 4b N/A
- T-IOS/AND done · T-QA FAIL · T-REVIEW → fix_gaps
- debt: simctl store bundle + emulator adb (QA infra)

## Findings counts
- P0: 0 · Must vision: 1 (GAP-MOB-E2E-VIS-01) · QA e2e/store: 3 · GAP-QA-REAL-01 OPEN
- review_confirm: fix_gaps · post_review: skip

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/review/findings.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/qa/store/cuc-ke-hoach/CAPTURE.md
- qa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/handoff/qa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/STATUS.md

<!-- compact schemaVersion=1 role=review feature=cuc-ke-hoach taskId=task_cbed4917 -->
