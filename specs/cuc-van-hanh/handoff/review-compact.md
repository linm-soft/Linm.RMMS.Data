# Handoff compact — review

schemaVersion: 1
feature: cuc-van-hanh
packKind: hub
role: review
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T16:49:00.000+07:00
taskId: task_fdcd58e7
priorTaskId: task_bbb5a91e
contentHash: sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea
analyHash: sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea
autoApprove: ON
e2eQa: ON (queued re-QA)
slash: /agent-review-mobile
review_confirm: fix_gaps
ship: NO
align_confirm: blocked
post_review: re_qa
changeScope: new_page
lane: mobile
mfeStdUrl: —

## DoR
- findings.md: PASS · review_confirm=fix_gaps
- Spec/Dev/API chain: PASS · GET cuc/zones/{code}/dashboard · A10 PASS · Dev VERIFY PASS
- Visual/E2E: FAIL · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01 · store_capture=skip
- Step4b/migration/e2e@review: N/A · **cấm**
- UNCLEAR: none

## Decisions
- changeScope: new_page (native dual hub · `/cuc/:khuKey/van-hanh` · GET dashboard)
- review_confirm: **fix_gaps** · không ship khi QA FAIL block
- Product/spec/dev chain: **PASS** · hash aligned · no invent API/CRUD/ERP/mfeStdUrl
- Visual align: **BLOCKED** · no CORE PNG
- Open: GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01
- next: Pixel_2 adb stable → `/agent-qa*` re-QA (giữ store bundle flags) · store_capture=skip
- siblings: giam-sat / cuc-phien / van-de / cong-viec pending_confirm · **cấm** auto start · **cấm** list bind
- mfe / be: GET dashboard · BFF MobileApiProxy · Step 4b N/A · **cấm** mfeStdUrl · **cấm ERP.*** · **cấm** e2e@review

## Inventory (slim)
| id | result |
|----|--------|
| AC-CVH-01..12 artifact | PASS (Dev DoD) |
| A10-BFF | PASS |
| A11/A9/A3/P6/P6-2 | FAIL · emulator/visual |
| cards + filter + states | PASS artifact · runtime unverified |

## Screens / zones (ids only)
- DES-MOB-CUC-VAN-HANH `#sc-cuc-van-hanh` · data-testid=cuc-ops
- zones: NAV · FILTER · SHEET · LEAD · WORK · EMPTY · ERROR · LOADING
- PNG: **none**
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/ui/prototype/ios/index.html#sc-cuc-van-hanh
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/ui/prototype/android/index.html#sc-cuc-van-hanh

## API / tasks (ids only)
- FormMode↔API: read-only GET by zone+from+to
- BFF: GET cuc/zones/{code}/dashboard · MobileApiProxy → CucBoardController
- T-QA-E2E: fail → re-QA · T-IOS-CVH / T-AND-CVH: prior PASS · T-BE n/a
- OUT: e2e@review · Dev rework preemptively · ERP · mfeStdUrl · sibling list bind

## Debt
- GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01 (block ship)
- cuc-khu entry missing · siblings pending_confirm · soft cache skip

## Full paths
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/review/findings.md
- qa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/handoff/qa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/STATUS.md

<!-- compact schemaVersion=1 role=review feature=cuc-van-hanh taskId=task_fdcd58e7 -->
