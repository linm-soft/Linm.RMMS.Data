# Handoff compact — review

schemaVersion: 1
feature: hoat-dong-ke-hoach
packKind: hub
role: review
status: blocked
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-20T07:05:00.000Z
taskId: task_720638db
contentHash: sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9+review-fixgaps
priorHash: sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9
slash: /agent-review-mobile
review_confirm: fix_gaps
post_review: skip
autoApprove: ON
e2eQa: ON

## Decisions
- changeScope: new_page (native dual hub · URL-MAP `/hoat-dong/ke-hoach` · api —)
- formPattern: N/A (hub · no submit)
- mfeStdUrl: — · **cấm** start:std / e2e / crawl @ review VERIFY GATE
- Security/DTO static: PASS · LOOKUP SSOT dual · kids no-op · no API · **cấm** ERP.*
- GAP-MOB-REAL-02: Closed (LOOKUP)
- GAP-QA-REAL-01: OPEN · GAP-MOB-E2E-VIS-01: OPEN (PNG none)
- QA gaps: GAP-QA-E2E-MOB-02 (adbSerial null)
- review_confirm: **fix_gaps** · next=`qa_fail_rollback` → adb + Pending capture → re-review
- twin: cuc-ke-hoach cite PlanHub · sibling thong-tin pending_confirm
- open questions: none
- DoR: **PASS** (findings+compact) · queue **completed** · **cấm** ship

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kế hoạch bảo trì | Text | LOOKUP · static OK · live unproven |
| navBack | Quay lại | BackButton | → hoat-dong |
| rowPlanInfo | Thông tin chung | HubRow | toast sibling thong-tin |
| zone1..4 | Khu QLĐB 1..4 | Accordion | zone1 default · focus |
| kidRoutine/Periodic/Emergency | BD TX / SC ĐK / SC ĐX | PlaceholderRow | ×4 · no-op |
| pendingCopy | Chưa có màn hình. | Text | caption 13 |

## Screens / zones (ids only)
- DES-MOB-HDKH `#sc-hoat-dong-ke-hoach` · LAY-PLAN · PH-HUB · data-testid=hoat-dong-ke-hoach
- PNG: **none** · store CAPTURE skip
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/ui/prototype/ios/index.html#sc-hoat-dong-ke-hoach
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/ui/prototype/android/index.html#sc-hoat-dong-ke-hoach
- peerStdUrl=—

## API / tasks (ids only)
- FormMode↔API: N/A · BFF none · Step 4b N/A
- T-IOS/AND done · T-QA FAIL · T-REVIEW → fix_gaps
- debt: Pixel_2 adb (QA infra) · sibling thong-tin pending_confirm

## Findings counts
- P0: 0 · Must vision: 1 (GAP-MOB-E2E-VIS-01) · QA e2e: 1 (GAP-QA-E2E-MOB-02) · GAP-QA-REAL-01 OPEN
- review_confirm: fix_gaps · post_review: skip

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/review/findings.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/qa/store/hoat-dong-ke-hoach/CAPTURE.md
- qa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/handoff/qa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/STATUS.md

<!-- compact schemaVersion=1 role=review feature=hoat-dong-ke-hoach taskId=task_720638db -->
