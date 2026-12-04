# Handoff compact — review

schemaVersion: 1
feature: cong-viec
packKind: list
role: review
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T05:15:00.000Z
taskId: task_d346d4a6
slash: /agent-review-mobile
autoApprove: ON
e2eQa: ON
review_confirm: fix_gaps
mode: review-code
contentHash: sha256:cong-viec-review-fixgaps-20261120a
contentHashPrior: sha256:cong-viec-qa-fail-adb-20261120a

## Decisions
- changeScope: new_page (list GV-W · filter sheet+orgBand · hub qlHat · peer toast · **cấm** typed CRUD / export / ERP.*)
- formPattern: N/A (list + filter · `?mode=assign` embed · không list DoD)
- thisAction: review-code dual native vs design/SA/TL/dev · visual SKIP (no CORE PNG)
- review_confirm: **fix_gaps** · code/contract **PASS** · visual **BLOCKED** GAP-QA-E2E-MOB-02
- QA prior: e2e ×1 ok=false · A10-BFF PASS · store_capture skip · **cấm** re-run e2e ở review
- Dev VERIFY: iOS/Android/BFF compile PASS · Step 4b SKIP · **cấm** invent api/v1/cong-viec · **cấm** mfeStdUrl
- siblings: pending_confirm · toast P1 · **cấm** start
- open questions: none · next=Pending capture → `/agent-qa-mobile` rồi review visual

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Danh sách công việc | LargeTitle | code PASS · PNG none |
| btnFilter | Lọc | Toolbar | filter.sheet |
| orgBand | summary/group | Band | page.summary |
| search | Tìm kiếm công việc… | SearchField | GET debounce |
| hubAssign | Giao việc xử lý | HubRow | qlHat → Estimate |
| card.* | title/org/facts/status | Card | toast detail P1 |
| act.* | chat/progress/log/estimate | Icon | toast siblings |
| export/CRUD | — | OUT | cấm invent |

## Screens / zones (ids only)
- DES-MOB-CV-LIST · GV-W · WORK-L · filter.sheet · row-mnt-hub · mnt-search · orgBand · DES-MOB-CV-ACTIONS
- filter=sheet+orgBand · export=none · toolbar=filter
- PNG: none · reviewUrl=prototype/ios|android/index.html#GV-W · mfeStdUrl=cấm

## API / tasks (ids only)
- GET maintenance/work-orders · integration/road-routes/search · OUT invent/ERP/export
- T-CV-IOS/AND done · T-CV-QA-01 FAIL (capture) · T-BE n/a
- Debt: GAP-QA-E2E-MOB-02 · GAP-QA-STORE-01 · GAP-MOB-E2E-VIS-01 · GAP-F-CV-04

## VERIFY
- findings.md + REVIEW-META + compact + STATUS PASS · roleOnly review
- cấm yarn build/e2e/start:std · cấm Step 4b
- next: Pending capture / re-queue qa · không ship visual

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/review/findings.md
- qa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/handoff/qa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/STATUS.md
