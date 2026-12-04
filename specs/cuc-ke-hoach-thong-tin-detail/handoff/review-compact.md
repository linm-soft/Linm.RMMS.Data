# Handoff compact — review

schemaVersion: 1
feature: cuc-ke-hoach-thong-tin-detail
packKind: sheet
role: review
status: blocked
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T03:50:00.000Z
taskId: task_9daddbd4
contentHash: sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034
autoApprove: ON
e2eQa: ON
slash: /agent-review-mobile

## Decisions
- changeScope: new_page (native) · formPattern: N/A (sheet RO · no submit)
- review_confirm: **fix_gaps** (autoApprove=ON)
- align_confirm: blocked · GAP-MOB-E2E-VIS-01 (no CORE PNG)
- findings counts: P0 open=4 · Must align OPEN · security P0=0
- mfe / be: native · GET `maintenance/work-orders/{id}` · Mobile.Bff · DOMAIN Maintenance · Step 4b N/A · **cấm ERP.*** · **cấm mfeStdUrl**
- open questions: none
- next: `/agent-qa*` Pending capture · wait login/`f-user` · deep link list→row→detail · `--bundle-id/--package-name=com.drvn.rmms.store --skip-start` · rồi review lại · **cấm** phase=done

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title / navBack | Chi tiết kế hoạch / Thông tin chung | LinmTopBar | compact OK |
| code/title/route/workType/status | Mã/Tiêu đề/Tuyến/Loại/Trạng thái | DetailField RO | LOOKUP · empty→— |
| dueAt/progress/team/assignee/note | Hạn/Tiến độ/Đơn vị/Người nhận/Ghi chú | DateText/Text RO | `{n}%` · note\|\|description |
| emptyMiss / btnRetry / toast / loading | miss / Thử lại / err / load | EmptyChrome / Secondary / Toast / Busy | 404/null/catch |

## Screens / zones (ids only)
- DES-MOB-PLAN-INFO-DETAIL `#sc-cuc-ke-hoach-thong-tin-detail` · NAV·FIELDS·EMPTY·LOADING · tabs:none
- PNG CORE: **none** · store incomplete · CAPTURE FAIL
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/ui/prototype/ios/index.html#sc-cuc-ke-hoach-thong-tin-detail
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/ui/prototype/android/index.html#sc-cuc-ke-hoach-thong-tin-detail

## API / tasks (ids only)
- FormMode↔API: View RO ↔ GET `maintenance/work-orders/{id}`
- T-IOS / T-AND: prior Dev PASS · T-QA-PLAN-INFO-DETAIL: FAIL · T-REVIEW-ALIGN: FAIL
- GAP: GAP-QA-STORE-01 · GAP-QA-STORE-03 · GAP-QA-E2E-FLOW-01 · GAP-MOB-E2E-VIS-01 · GAP-QA-REAL-01
- debt: deep-link list-only · Android `/cuc` pathPrefix · twin pending_confirm

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/review/findings.md
- qa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/handoff/qa-compact.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/qa/store/cuc-ke-hoach-thong-tin-detail/CAPTURE.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/STATUS.md
