# Handoff compact — review

schemaVersion: 1
feature: toi-cap-nhat
packKind: sheet
role: review
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T11:10:10.000Z
taskId: task_528260e5
priorTaskId: task_f81065dc
contentHashPrior: sha256:tcn-control-20261119a
analyHash: sha256:tcn-control-20261119a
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
- Spec/Dev/API chain: PASS · dual PUT Auth+RMMS · A10 PASS · Dev VERIFY PASS
- Visual/E2E: FAIL · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01 · store_capture=skip
- Step4b/migration/e2e@review: N/A · **cấm**
- UNCLEAR: none

## Decisions
- changeScope: new_page (sheet ME-INFO · GET hydrate · dual PUT · leave dirty)
- review_confirm: **fix_gaps** · không ship khi QA FAIL block
- Product/spec/dev chain: **PASS** · hash aligned · no invent API/CRUD/ERP/mfeStdUrl
- Visual align: **BLOCKED** · no A3/P6 CORE PNG
- Open: GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01
- next: ổn định Pixel_2 adb → `/agent-qa*` re-QA (giữ store bundle flags) · store_capture=skip
- OUT: invent cap-nhat · users/{id} · password · sessions · avatar · export/filter/map · peer me-profile no-overwrite
- mfe / be: BFF reuse · Step 4b SKIP · **cấm** mfeStdUrl · **cấm ERP.*** · **cấm** e2e@review

## Inventory (slim)
| id | result |
|----|--------|
| AC NAV/GET/VAL/PUT/LEAVE/PEER/OFF/KIT | PASS (Dev DoD) |
| A10-BFF | PASS |
| A11/A9/A3/P6/P6-2 | FAIL · early-stop · no CORE PNG |
| MeProfile dual + leave DES | PASS artifact · runtime unverified |

## Screens / zones (ids only)
- S-TCN-01 · DES-MOB-INFO · ME-INFO · `#infoSheet`
- PNG CORE: **none**
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/ui/prototype/ios/index.html
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/ui/prototype/android/index.html

## API / tasks (ids only)
- GET auth/profile · PUT auth/profile · PUT integration/users/me/profile (404 OK)
- T-TCN-QA-01: fail → re-QA · T-TCN-IOS/AND-01..03: prior PASS · T-BE n/a
- OUT: e2e@review · Dev rework preemptively · ERP · mfeStdUrl

## Debt
- GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01 (block ship)

## Full paths
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/review/findings.md
- qa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/handoff/qa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/STATUS.md

<!-- compact schemaVersion=1 role=review feature=toi-cap-nhat taskId=task_528260e5 -->
