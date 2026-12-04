# Handoff compact — review

schemaVersion: 1
feature: cham-cong-day
packKind: list
role: review
status: blocked
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T02:26:11.000Z
taskId: task_737ef69c
contentHash: sha256:cham-cong-day-review-fixgaps-20261120
contentHashPrior: sha256:cham-cong-day-qa-fail-simctl-20261120
priorDevHash: sha256:cham-cong-day-dev-20261120
bffContentHash: sha256:patrol-attendance-logs-list-day-filter
autoApprove: ON
e2eQa: ON
review_confirm: fix_gaps
align_confirm: blocked
changeScope: new_page

## Decisions
- changeScope: new_page · RO summary+logs · **cấm** typed CRUD / ERP.* / Excel
- formPattern: summary + log list · filter=none · export=none · RO
- review_confirm: **fix_gaps** (autoApprove=ON) · ship=**NO**
- align_confirm: blocked · GAP-MOB-E2E-VIS-01 (no CORE PNG)
- findings: P0 open=3 · Must align OPEN · security P0=0 · code spot-check OK
- mfe / be: native · Mobile.Bff GET patrol/attendance-logs · client dayKey · Step 4b SKIP · **cấm** mfeStdUrl · **cấm ERP.***
- prior QA: FAIL · A10-BFF PASS · launch `org.linmsoft.rmms` ≠ `com.drvn.rmms.store`
- open questions: none
- next: Pending capture → re-QA (fix bundle/package) → re-review · **cấm** phase=done

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack | Chấm công | BackButton | pop hub |
| title | Chi tiết ngày công | TopBar | fixed |
| dayHero | dayTitle | Text | 28/24 |
| dayBadge | Đủ công/Nghỉ/… | Badge | derived |
| rowRange/Route/Count | summary | ListRow | 3 rows |
| sectionLogs | Các lần chấm | SectionLabel | hide empty |
| logRows | time · sub · badge | ListRow | → cham-cong-log |
| emptyDay | Không có lần chấm… | EmptyChrome | Nghỉ |

## Screens / zones (ids only)
- DES-MOB-ATT-DAY · `#sc-attendance-day` · data-feature=cham-cong-day
- PNG: **none** · store `qa/store/cham-cong-day/` ok=false
- reviewUrlIos/Android=ui/prototype/{ios,android}/index.html#sc-attendance-day · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- GET patrol/attendance-logs · client dayKey · GetById sibling only
- T-DAY-IOS/AND-01..03 done · T-BE n/a · T-DAY-QA-01 FAIL · T-REVIEW fix_gaps
- GAP: GAP-QA-E2E-MOB-01 · GAP-QA-STORE-01 · GAP-MOB-E2E-VIS-01

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/review/findings.md
- qa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/handoff/qa-compact.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/qa/store/cham-cong-day/CAPTURE.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/STATUS.md
