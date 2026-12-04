# Handoff compact — review

schemaVersion: 1
feature: tuan-kiem
packKind: hub
role: review
status: fix_gaps
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T23:49:11.000Z
taskId: task_f3313018
contentHash: sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8
priorQaHash: sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8
priorDevHash: sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8
analyHash: sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8
autoApprove: ON
e2eQa: ON
review_confirm: fix_gaps
ship: NO
slash: /agent-review-mobile

## Decisions
- changeScope: new_page (hub InspectHubPage · **cấm** typed CRUD / FilterBar / ERP.*)
- formPattern: N/A (hub · **không** POST trên hub)
- review_confirm: **fix_gaps** (QA FAIL · no CORE PNG · store_capture=skip)
- ship: **NO** · **cấm** mfeStdUrl · **cấm** approve visual
- prior chain data_analy→…→dev: PASS compact/hash · Dev VERIFY prior PASS
- QA: A10 PASS · A11/A9/A3/P6/P6-2 FAIL · GAP-QA-E2E-XCODE-LOCK-01 · GAP-MOB-E2E-VIS-01 · GAP-QA-STORE-01
- next: qa_fail_rollback → clear `build/e2e-dd` lock → `/agent-qa-mobile` same cases + store bundle → CORE PNG → re-review
- open questions: none · **cấm** implement · **cấm** e2e ở role này

## Inventory (slim)
| id | controlHint | review |
|----|-------------|--------|
| pageTitle | LargeTitle | ok (spec) |
| inspect-hero | Hero · ẩn checkIn | ok (spec) · no PNG |
| btn-open-inspect | PrimaryButton stub | ok (spec) · no PNG |
| inspect-assigned-routes | ListRow | ok (spec) · no PNG |
| inspect-work ×6 | ListRow | ok (spec) · no PNG |
| inspect-active | CardList | ok (spec) · no PNG |
| inspect-ended | List+badge | ok (spec) · no PNG |

## Screens / zones (ids only)
- DES-MOB-TK-HUB `#sc-tuan-kiem` · inspect-hero · btn-open-inspect · inspect-assigned-routes · inspect-work · inspect-active · inspect-ended
- PNG: **none** under `qa/screens/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/ui/prototype/ios/index.html#sc-tuan-kiem
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/ui/prototype/android/index.html#sc-tuan-kiem

## API / tasks (ids only)
- FormMode↔API: N/A hub · GET sessions+start-options · Step 4b N/A
- T-TK-QA-01: **fail** · T-TK-IOS/AND-01..04: Dev PASS
- Gaps block: GAP-QA-E2E-XCODE-LOCK-01 · GAP-MOB-E2E-VIS-01 · GAP-QA-STORE-01

## VERIFY
- review DoR artifact: PASS (findings + compact)
- review_confirm: fix_gaps · ship=NO
- e2e/build: **cấm** (role review)

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/review/findings.md
- qa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/handoff/qa-compact.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/qa/store/tuan-kiem/CAPTURE.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/STATUS.md
