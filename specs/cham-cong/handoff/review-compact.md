# Handoff compact — review

schemaVersion: 1
feature: cham-cong
packKind: hub
role: review
status: blocked
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T00:25:00.000Z
taskId: task_66ca52a1
contentHash: sha256:cham-cong-review-fixgaps-20261120
contentHashPrior: sha256:cham-cong-qa-fail-20261120
priorDevHash: sha256:cham-cong-dev-impl-20261120
bffContentHash: sha256:cham-cong-mobile-bff-20261119
autoApprove: ON
e2eQa: ON
review_confirm: fix_gaps
align_confirm: blocked
changeScope: new_page

## Decisions
- changeScope: new_page (hub Chấm công · **cấm** typed CRUD / ERP.* / Excel)
- formPattern: hero check-in GPS + 7-day list · Pattern B CTA
- review_confirm: **fix_gaps** (autoApprove=ON) · ship=**NO**
- align_confirm: blocked · GAP-MOB-E2E-VIS-01 (no CORE PNG)
- findings: P0 open=4 · Must align OPEN · security P0=0
- mfe / be: native · Mobile.Bff patrol/attendance-logs · Step 4b SKIP · **cấm** mfeStdUrl · **cấm ERP.***
- prior QA: FAIL · A10-BFF PASS · launch `org.linmsoft.rmms` ≠ `com.drvn.rmms.store`
- open questions: none
- next: Pending capture → re-QA (fix bundle/package) → re-review · **cấm** phase=done

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| largeTitle | Chấm công | LargeTitle | hub |
| segPatrol/segAtt | Tuần đường / Chấm công | Segment | idx 0 pop · 1 owner |
| hero | status + GPS meta | HeroCard | GET today |
| checkIn | Chấm vào | Button primary | POST + GPS · Pattern B |
| report | Báo cáo | Button ghost | → cham-cong-report |
| section7d | 7 ngày gần đây | SectionLabel | |
| dayRows | day · time · badge | ListRow | → cham-cong-day |
| gpsDeny | GpsDenyModal | Modal | no POST |

## Screens / zones (ids only)
- ATT-01 / `#sc-attendance` · DES-MOB-ATT · data-feature=web-rmms-attendance
- DES-MOB-GPS-DENY · gpsDeny
- PNG: **none** · store `qa/store/cham-cong/` ok=false
- reviewUrlIos/Android=ui/prototype/{ios,android}/index.html · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- GET/POST patrol/attendance-logs · GET{id} sibling only
- T-CC-IOS/AND-01..04 done · T-BE n/a · T-CC-QA-01 FAIL · T-REVIEW fix_gaps
- GAP: GAP-QA-E2E-MOB-02 · GAP-QA-STORE-01 · GAP-MOB-E2E-VIS-01 · Android adb empty

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/review/findings.md
- qa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/handoff/qa-compact.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/qa/store/cham-cong/CAPTURE.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/STATUS.md
