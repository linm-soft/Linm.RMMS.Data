# Handoff compact — review

schemaVersion: 1
feature: cuc-ke-hoach-thong-tin
packKind: list
role: review
status: blocked
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T19:30:39.000Z
taskId: task_8e6e9fbc
contentHash: sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd
autoApprove: ON
e2eQa: ON
slash: /agent-review-mobile

## Decisions
- changeScope: new_page (native) · formPattern: N/A (list RO)
- review_confirm: **fix_gaps** (autoApprove=ON)
- align_confirm: blocked · GAP-MOB-E2E-VIS-01 (no CORE PNG)
- findings counts: P0 open=4 · Must align OPEN · security P0=0
- mfe / be: native · GET `maintenance/work-orders` · Mobile.Bff · DOMAIN Maintenance · Step 4b N/A · **cấm ERP.*** · **cấm mfeStdUrl**
- open questions: none
- next: `/agent-qa*` `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store --skip-start` · ổn định Pixel_2 adb · rồi review lại · **cấm** phase=done

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thông tin chung | Text | LOOKUP OK (compact) |
| search/searchBtn | Tìm… | SearchText/Button | GET search · page=1 |
| items[].code/title/workType/status/routeName/dueAt/progressPercent | … | Text/Chip/DateText | progress display-only |
| pager | Trang {page}/{total} | Pagination | pageSize=20 |
| empty/error/retry · navBack | … | EmptyChrome/Button | → hub |

## Screens / zones (ids only)
- DES-MOB-PLAN-INFO-LIST `#sc-cuc-ke-hoach-thong-tin` · PH-01..05 · data-testid=cuc-ke-hoach-thong-tin
- PNG: **none** · store incomplete · CAPTURE FAIL
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/ui/prototype/ios/index.html#sc-cuc-ke-hoach-thong-tin
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/ui/prototype/android/index.html#sc-cuc-ke-hoach-thong-tin

## API / tasks (ids only)
- FormMode↔API: List RO → GET `maintenance/work-orders`
- T-IOS / T-AND: prior Dev PASS · T-QA-PLAN-INFO-LIST: FAIL · T-REVIEW-ALIGN: FAIL
- GAP: GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01 · GAP-QA-STORE-03 · GAP-QA-REAL-01
- siblings: cuc-ke-hoach-thong-tin-detail · hoat-dong-ke-hoach-thong-tin = pending_confirm

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/review/findings.md
- qa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/handoff/qa-compact.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/qa/store/cuc-ke-hoach-thong-tin/CAPTURE.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/STATUS.md
