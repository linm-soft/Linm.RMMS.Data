# Handoff compact — review

schemaVersion: 1
feature: thong-bao
packKind: list
role: review
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T10:45:00.000Z
taskId: task_1f7e0e5e
priorTaskId: task_9ff85d5c
contentHashPrior: sha256:thong-bao-analy-20261119
devContentHash: sha256:thong-bao-dev-impl-20261119a
qaContentHash: sha256:thong-bao-qa-e2e-20261119a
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
- Spec/Dev/API chain: PASS · GET inbox + POST mark-read · A10 PASS · Dev VERIFY PASS
- Visual/E2E: FAIL · GAP-QA-STORE-01 · GAP-QA-STORE-03 · GAP-MOB-E2E-VIS-01 · store_capture=skip
- Step4b/migration/e2e@review: N/A · **cấm**
- UNCLEAR: none

## Decisions
- changeScope: new_page (list inbox · reload · unread mark-read · dual native)
- review_confirm: **fix_gaps** · không ship khi QA FAIL block
- Product/spec/dev chain: **PASS** · hash aligned · no invent API/CRUD/ERP/mfeStdUrl
- Visual align: **BLOCKED** · no A3/P6 CORE PNG
- Open: GAP-QA-STORE-01 · GAP-QA-STORE-03 · GAP-MOB-E2E-VIS-01
- next: fix login→home + Android ANR → `/agent-qa*` re-QA (giữ store bundle flags) · store_capture=skip
- OUT: filter · mark-all · detail · GAP-F-TB-01/02 · peer ops no-overwrite
- mfe / be: Notification BFF DONE · Step 4b SKIP · **cấm** mfeStdUrl · **cấm ERP.*** · **cấm** e2e@review

## Inventory (slim)
| id | result |
|----|--------|
| AC-TB-01..15 artifact | PASS (Dev DoD) |
| A10-BFF | PASS |
| A11/A9 | PASS px · home FAIL |
| A3/P6/P6-2 | FAIL · no CORE PNG |
| list+mark-read+guest | PASS artifact · runtime unverified |

## Screens / zones (ids only)
- DES-MOB-INBOX · OP-02 · OP-03 · OP-04 · OP-06 · `#sc-thong-bao`
- PNG CORE: **none**
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/ui/prototype/ios/index.html
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/ui/prototype/android/index.html

## API / tasks (ids only)
- GET notification/inbox?page=1&pageSize=50
- POST notification/inbox/{id}/mark-read
- T-QA-TB: fail → re-QA · T-IOS/AND-LIST+MARK: prior PASS · T-BFF/BE n/a
- OUT: e2e@review · Dev rework preemptively · ERP · mfeStdUrl

## Debt
- GAP-QA-STORE-01 · GAP-QA-STORE-03 · GAP-MOB-E2E-VIS-01 (block ship)
- GAP-F-TB-01/02 OUT (unchanged)

## Full paths
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/review/findings.md
- qa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/handoff/qa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/STATUS.md

<!-- compact schemaVersion=1 role=review feature=thong-bao taskId=task_1f7e0e5e -->
