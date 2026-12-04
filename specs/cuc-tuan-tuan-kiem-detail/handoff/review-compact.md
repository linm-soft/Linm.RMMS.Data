# Handoff compact — review

schemaVersion: 1
feature: cuc-tuan-tuan-kiem-detail
packKind: sheet
role: review
status: blocked
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T03:15:00.000Z
taskId: task_6e390225
contentHash: sha256:cttkd-detail-review-fixgaps-20261119
priorContentHash: sha256:cttkd-detail-qa-fail-launch-20261119
slash: /agent-review-mobile
review_confirm: fix_gaps
post_review: skip
autoApprove: ON
e2eQa: ON

## Decisions
- changeScope: new_page (native dual sheet RO · GET patrol/findings/{id})
- formPattern: N/A (detail RO · no submit)
- mfeStdUrl: — · **cấm** start:std / e2e / crawl @ review VERIFY GATE
- Security/DTO static: PASS · dual CucTuanTuanKiemDetail · live fetchFindingById · **cấm** ERP.*
- GAP-MOB-REAL-02: Closed (no mock)
- GAP-QA-REAL-01: OPEN · GAP-MOB-E2E-VIS-01: OPEN (CORE PNG none)
- QA gaps: GAP-QA-LAUNCH-01 · GAP-QA-STORE-03
- review_confirm: **fix_gaps** · next=`qa_fail_rollback` → store bundle + launch OK → Pending capture → re-review
- twin: hoat-dong-tuan-tuan-kiem-detail pending_confirm · **cấm** auto start
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle / navBack | Chi tiết phát hiện / Tuần kiểm | Text / BackButton | static OK · live unproven |
| code/findingKind/status/hangMuc | Mã/Loại/TT/Hạng mục | DetailField RO | hide-null · DTO dual OK |
| km/side/scope/source/sessionRoute | KM/Phía/Phạm vi/Nguồn/Tuyến | DetailField RO | km derived |
| dueAt/description | Hạn xử lý / Mô tả | DateText/Text RO | ICT · hide-null |
| empty/error/retry/loading | miss / loadError / Thử lại / busy | EmptyChrome/Toast/Button/Progress | PH-10 |

## Screens / zones (ids only)
- DES-MOB-PATROL-INSPECT-DETAIL `#sc-cuc-tuan-tuan-kiem-detail` · PH-10 · data-testid=cuc-tuan-tuan-kiem-detail
- zones: NAV · FIELDS · EMPTY · LOADING · tabs: none
- PNG CORE: **none** · A10 only · store CAPTURE FAIL
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/ui/prototype/ios/index.html#sc-cuc-tuan-tuan-kiem-detail
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/ui/prototype/android/index.html#sc-cuc-tuan-tuan-kiem-detail
- peerStdUrl: —

## API / tasks (ids only)
- FormMode↔API: View RO → GET `patrol/findings/{id}`
- T-IOS/AND done · T-QA FAIL · T-REVIEW → fix_gaps
- debt: simctl launch + store bundle (QA infra) · twin pending_confirm

## Findings counts
- P0: 0 · Must vision: 1 (GAP-MOB-E2E-VIS-01) · QA launch/store: 2 · GAP-QA-REAL-01 OPEN
- review_confirm: fix_gaps · post_review: skip

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/review/findings.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/qa/store/cuc-tuan-tuan-kiem-detail/CAPTURE.md
- qa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/handoff/qa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/STATUS.md

<!-- compact schemaVersion=1 role=review feature=cuc-tuan-tuan-kiem-detail taskId=task_6e390225 -->
