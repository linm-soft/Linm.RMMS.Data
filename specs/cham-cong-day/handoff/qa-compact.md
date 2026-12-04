# Handoff compact — qa

schemaVersion: 1
feature: cham-cong-day
packKind: list
role: qa
status: fail
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T02:22:18.000Z
taskId: task_a07d6afb
autoApprove: ON
e2eQa: ON
slash: /agent-qa-mobile
changeScope: new_page
contentHash: sha256:cham-cong-day-qa-fail-simctl-20261120
contentHashPrior: sha256:cham-cong-day-dev-20261120
analyHash: sha256:cham-cong-day-control-20261120

## Decisions
- formPattern: summary + log list · filter=none · export=none · RO
- thisAction: day detail `#sc-attendance-day` · GET patrol/attendance-logs + client dayKey
- verdict: **FAIL** · CLI e2e-qa-mobile ×1 `ok=false` · A10-BFF PASS · A11/A9/A3/P6 blocked · visual **SKIP** (no CORE PNG)
- error: `simctl launch FAIL` org.linmsoft.rmms · FBSOpenApplicationServiceErrorDomain code=4 · **GAP-QA-E2E-MOB-01**
- **cấm** re-run Maestro/xcodebuild/assemble · worker skip capture → Pending capture / review code
- mfeStdUrl: — (**cấm**)
- runtime: API:5101 · BFF:5202 healthy · iPhone 17 Pro Max Booted · emulator-5554 device · bundle=`org.linmsoft.rmms`
- DoR: **không PASS** · **không** yarn queue completed → queue `failed` · qa_fail_rollback / Pending capture
- open questions: none
- next: Pending capture (install/launch org.linmsoft.rmms on sim) + `/agent-review-mobile` when capture PASS / worker review-code path

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack | Chấm công | BackButton | not captured |
| title | Chi tiết ngày công | TopBar | not captured |
| dayHero | dayTitle | Text | not captured |
| dayBadge | Đủ công/Nghỉ/… | Badge | not captured |
| rowRange/Route/Count | summary | ListRow | not captured |
| sectionLogs | Các lần chấm | SectionLabel | not captured |
| logRows | time · sub · badge | ListRow | not captured |
| emptyDay | Không có lần chấm… | EmptyChrome | not captured |

## Screens / zones (ids only)
- DES-MOB-ATT-DAY · `#sc-attendance-day` · data-feature=cham-cong-day
- PNG: none (simctl abort) · store `qa/store/cham-cong-day/` manifest ok=false
- reviewUrlIos/Android = prototype/ios|android/index.html#sc-attendance-day · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- A10-BFF PASS · GET patrol/attendance-logs not exercised in UI
- **T-DAY-QA-01** FAIL (capture) · deps T-DAY-IOS/AND done · T-BE n/a

## Debt
- **GAP-QA-E2E-MOB-01** — simctl launch FAIL org.linmsoft.rmms
- **GAP-QA-STORE-01** · **GAP-MOB-E2E-VIS-01** — no CORE PNG
- Pending capture: ensure app installed on Booted sim before re-queue

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/qa/store/cham-cong-day/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/qa/store/cham-cong-day/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/STATUS.md
