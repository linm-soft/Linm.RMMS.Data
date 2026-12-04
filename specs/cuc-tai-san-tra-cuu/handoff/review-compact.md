# Handoff compact — review

schemaVersion: 1
feature: cuc-tai-san-tra-cuu
packKind: list
role: review
status: blocked
skillVersion: 2026.11.15.2
writtenAt: 2026-11-19T05:05:00.000Z
taskId: task_822193dc
contentHash: sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0
autoApprove: ON
e2eQa: ON
slash: /agent-review-mobile

## Decisions
- changeScope: new_page (native) · formPattern: N/A (list RO)
- review_confirm: **fix_gaps** (autoApprove=ON)
- align_confirm: blocked · GAP-MOB-E2E-VIS-01 (no CORE PNG)
- findings counts: P0 open=4 · Must align OPEN · security P0=0
- mfe / be: native · GET `asset/road-assets` · Mobile.Bff RoadAssetsMobileController · DOMAIN Asset · Step 4b N/A · **cấm ERP.*** · **cấm mfeStdUrl**
- open questions: none
- next: `/agent-qa*` `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store --skip-start` · fix post-login `sc-home` + Android login chrome · rồi review lại · **cấm** phase=done (ship)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Tra cứu, thống kê tài sản | Text | LOOKUP OK (compact) |
| search/searchBtn | Tìm mã / loại / tuyến | SearchText/Button | GET search · page=1 |
| items[].code/name/type/route | … | Text/Chip | typeLabel · shownRouteName |
| pager | Trang {page}/{total} | Pagination | pageSize=20 |
| empty/error/retry · navBack | … | EmptyChrome/Button | → hub |

## Screens / zones (ids only)
- DES-MOB-ASSET-SEARCH-LIST `#sc-cuc-tai-san-tra-cuu` · PH-01..05 · data-testid=cuc-tai-san-tra-cuu
- PNG: A11-LAUNCH · A9-LOGIN only · **no** A3-CORE / P6-CORE
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/ui/prototype/ios/index.html#sc-cuc-tai-san-tra-cuu
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/ui/prototype/android/index.html#sc-cuc-tai-san-tra-cuu

## API / tasks (ids only)
- FormMode↔API: List RO → GET `asset/road-assets`
- T-IOS / T-AND: prior Dev PASS · T-QA-ASSET-SEARCH-LIST: FAIL · T-REVIEW-ALIGN: FAIL
- GAP: GAP-QA-STORE-01 · GAP-QA-STORE-03 · GAP-MOB-E2E-VIS-01 · GAP-QA-REAL-01
- siblings: cuc-tai-san-tra-cuu-detail · hoat-dong-tai-san-tra-cuu = pending_confirm

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/review/findings.md
- qa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/handoff/qa-compact.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/qa/store/cuc-tai-san-tra-cuu/CAPTURE.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/STATUS.md

<!-- compact schemaVersion=1 role=review feature=cuc-tai-san-tra-cuu taskId=task_822193dc -->
