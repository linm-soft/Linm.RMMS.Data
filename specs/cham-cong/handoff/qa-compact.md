# Handoff compact — qa

schemaVersion: 1
feature: cham-cong
packKind: hub
role: qa
status: fail
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T17:18:39.000Z
taskId: task_e7eef4e3
autoApprove: ON
e2eQa: ON
slash: /agent-qa-mobile
changeScope: new_page
contentHash: sha256:cham-cong-qa-fail-20261120
priorDevHash: sha256:cham-cong-dev-impl-20261120
bffContentHash: sha256:cham-cong-mobile-bff-20261119

## Decisions
- formPattern: hero check-in GPS + 7-day list · Pattern B CTA
- thisAction: Hub only · GET+POST patrol/attendance-logs · GpsDeny
- verdict: **FAIL** · CLI e2e-qa-mobile ×1 `ok=false` · A10-BFF PASS · A11+ blocked · visual **SKIP** (no CORE PNG)
- error: simctl launch `org.linmsoft.rmms` FAIL · FBSOpenApplicationServiceErrorDomain code=4 · installed=`com.drvn.rmms.store`
- **cấm** re-run Maestro/xcodebuild/assemble · worker skip capture → Pending capture / review code
- mfeStdUrl: — (**cấm**)
- runtime: API:5101 · BFF:5202 healthy · iPhone 17 Pro Max Booted · Android adb empty
- DoR: **không PASS** · **không** yarn queue completed → queue `failed` · qa_fail_rollback / Pending capture
- open questions: none
- next: Pending capture re-run e2e (fix bundle id) · then `/agent-review-mobile` when capture PASS / worker review-code path

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| largeTitle | Chấm công | LargeTitle | not captured |
| segPatrol/segAtt | Tuần đường / Chấm công | Segment | idx 0 pop · 1 owner |
| hero | status + GPS meta | HeroCard | GET today |
| checkIn | Chấm vào | Button primary | POST + GPS |
| report | Báo cáo | Button ghost | → cham-cong-report |
| section7d | 7 ngày gần đây | SectionLabel | |
| dayRows | day · time · badge | ListRow | → cham-cong-day |
| gpsDeny | GpsDenyModal | Modal | no POST |

## Screens / zones (ids only)
- ATT-01 / `#sc-attendance` · DES-MOB-ATT · data-feature=web-rmms-attendance
- PNG: none (launch FAIL) · store `qa/store/cham-cong/` manifest ok=false
- reviewUrlIos/Android = prototype/ios|android/index.html · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- A10-BFF PASS · GET/POST attendance-logs not exercised in UI
- **T-CC-QA-01** FAIL (capture) · deps T-CC-IOS/AND done

## Debt
- **GAP-QA-E2E-MOB-02** — CLI bundle `org.linmsoft.rmms` ≠ installed `com.drvn.rmms.store`
- **GAP-QA-STORE-01** · **GAP-MOB-E2E-VIS-01** — no CORE PNG
- Android emulator not attached at run

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/qa/store/cham-cong/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/qa/store/cham-cong/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/STATUS.md
