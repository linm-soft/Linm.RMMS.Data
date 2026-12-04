# Handoff compact — review

schemaVersion: 1
feature: tai-san
packKind: hub
role: review
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T21:00:00.000+07:00
taskId: task_369bba02
autoApprove: ON
e2eQa: ON (queued — **cấm** e2e @ review)
review_confirm: fix_gaps
slash: /agent-review-mobile

## Decisions
- changeScope: new_page (hub · wallet Live + 5 tiles toast + rowGis + AH-07 · **cấm** typed CRUD)
- formPattern: N/A (hub · no submit)
- review_confirm: **fix_gaps** — spec/dev chain PASS · QA E2E **FAIL** (GAP-QA-E2E-MOB-02 · no CORE PNG)
- mfe / be: native dual · BFF 3 GET · Step 4b N/A · **cấm ERP.*** · **cấm** invent asset-hub · **cấm** mfeStdUrl
- GAP-F-TS-01/02: SPEC PASS · **chưa** E2E-proven
- peer: cite AssetHub · **≠** cuc-tai-san · **cấm** overwrite
- next: `qa_fail_rollback` → `/agent-qa-mobile` (1 run · adb stable) · **cấm** Dev rewrite trừ GAP product mới
- open questions: none (P0 = env QA only)

## Inventory (slim)
| id | label | review |
|----|-------|--------|
| pageTitle..guestGate | hub chrome | SPEC/Dev PASS · E2E n/a |
| walletTitle/Sub | Live route/count | SPEC PASS · E2E not proven |
| tileKcht..Adjust | 5 tiles toast | SPEC/Dev PASS · E2E n/a |
| rowGis | → ban-do | SPEC/Dev PASS · E2E n/a |
| pending* | AH-07 Draft | SPEC/Dev PASS · E2E n/a |

## Screens / zones (ids only)
- DES-MOB-TS `#sc-tai-san` · AH-02…AH-07 · guestGate
- PNG: **none** · visual align blocked (GAP-MOB-E2E-VIS-01)
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/ui/prototype/ios/index.html#sc-tai-san`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/ui/prototype/android/index.html#sc-tai-san`

## API / tasks (ids only)
- API-01..03: BFF A10 PASS · UI GET not proven E2E
- FormMode↔API: hub N/A
- T-IOS/T-AND: Dev done · T-BE n/a · T-QA: **fail** → re-QA
- Findings: REV-TS-01/02 P0 · REV-TS-03/04 P1
- OUT: invent asset-hub · ERP · mfeStdUrl · CRUD hub · gộp cuc-tai-san — không vi phạm

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/review/findings.md
- prior qa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/handoff/qa-compact.md
- prior dev: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/handoff/dev-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/STATUS.md
