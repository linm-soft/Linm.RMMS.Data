# Handoff compact — review

schemaVersion: 1
feature: luu-tru
packKind: list
role: review
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T12:26:35.000Z
taskId: task_0e43419f
priorTaskId: task_650abeea
contentHash: sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507
priorHash: sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507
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
- Spec/Dev/API chain: PASS · sync 2xx-only · peer store · A10 PASS · Dev VERIFY PASS
- Visual/E2E: FAIL · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01 · store_capture=skip
- Step4b/migration/e2e@review: N/A · **cấm**
- UNCLEAR: none

## Decisions
- changeScope: new_page · `/luu-tru` · alias `/offline` · peer PatrolOffline
- review_confirm: **fix_gaps** · không ship khi QA FAIL block
- Product/spec/dev chain: **PASS** · hash aligned · no invent API/ERP/mfeStdUrl
- Visual align: **BLOCKED** · no A3/P6 CORE PNG
- Open: GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01
- next: qa_fail_rollback · Pixel_2 adb stable + store bundle → `/agent-qa*` re-QA · store_capture=skip
- OUT: invent GET · clear-all · FilterBar/Export · ERP · mfeStdUrl · e2e@review · Step 4b
- mfe / be: native_dual · BFF proxy · Step 4b N/A · **cấm** mfeStdUrl · **cấm ERP.***

## Inventory (slim)
| id | result |
|----|--------|
| AC-D/T/F artifact | PASS (Dev DoD) |
| A10-BFF | PASS |
| A11/A9 | FAIL · early-stop |
| A3/P6/P6-2 | FAIL · no CORE PNG |
| sync+guest+toast | PASS artifact · runtime unverified |

## Screens / zones (ids only)
- DES-MOB-PAT-OFFLINE `#sc-luu-tru` · NAV · SEG · BANNER · CARD · empty · guestGate · `#btn-sync`
- PNG CORE: **none**
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/ui/prototype/ios/index.html#sc-luu-tru
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/ui/prototype/android/index.html#sc-luu-tru

## API / tasks (ids only)
- POST patrol/sessions/{sessionId}/check-ins · POST incident/incidents · optional offline-batch
- T-QA-LT: fail → re-QA · T-IOS-LT/T-AND-LT: prior PASS · T-BE/T-BFF n/a
- OUT: e2e@review · Dev rework preemptively · ERP · mfeStdUrl

## Debt
- GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01 (block ship)

## Full paths
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/review/findings.md
- qa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/handoff/qa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/STATUS.md

<!-- compact schemaVersion=1 role=review feature=luu-tru taskId=task_0e43419f -->
