# Handoff compact — qa

schemaVersion: 1
feature: tuan-duong
packKind: hub
role: qa
status: fail
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T21:02:11.000Z
taskId: task_19ab5d2c
autoApprove: ON
e2eQa: ON
slash: /agent-qa-mobile
changeScope: new_page
contentHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68
priorDevHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68
bffContentHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68
analyHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68

## Decisions
- formPattern: N/A (hub · POST begin-shift · mo-ca/ket-ca = siblings)
- thisAction: Hub GET×3 + POST begin-shift · offline block+toast · staff=!ordinary
- verdict: **FAIL** · CLI e2e-qa-mobile ×1 `ok=false` · A10-BFF PASS · A11+ blocked · visual **SKIP** (no CORE PNG)
- error: simctl launch `org.linmsoft.rmms` FAIL · FBSOpenApplicationServiceErrorDomain code=4 · installed=`com.drvn.rmms.store`
- **cấm** re-run Maestro/xcodebuild/assemble · worker skip capture → Pending capture / review code
- mfeStdUrl: — (**cấm**)
- runtime: API:5101 · BFF:5202 healthy · iPhone 17 Pro Max Booted · Android adb empty
- DoR: **không PASS** · **không** yarn queue completed → queue `failed` · qa_fail_rollback / Pending capture
- open questions: none
- next: Pending capture re-run e2e (`--bundle-id=com.drvn.rmms.store`) + attach emulator · then `/agent-review-mobile` when capture PASS / worker review-code path

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Tuần đường | LargeTitle | not captured |
| navSync | Lưu trữ | IconButton | not captured |
| segPatrol/Attendance | Segment | Segment | not captured |
| hero.* | Ca / empty | Hero+Progress+Signal | not captured |
| startOptions | Bắt đầu ca | ListRow | not captured |
| btnOpenSession | Mở ca | PrimaryButton | not captured |
| kpi.* | 3 KPI | KpiStrip | not captured |
| today.* | Hôm nay | List expand | not captured |
| quick.* | Thao tác nhanh | ListRow | not captured |
| staff.* | Ca nhân sự | Search+List | not captured |

## Screens / zones (ids only)
- DES-MOB-TD-HUB `#sc-tuan-duong` · patrol-hero* · patrol-kpi · patrol-today* · patrol-quick · patrol-staff* · patrol-segment
- PNG: none (launch FAIL) · store `qa/store/tuan-duong/` manifest ok=false
- reviewUrlIos/Android = prototype/ios|android/index.html#sc-tuan-duong · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- A10-BFF PASS · GET/POST patrol not exercised in UI
- **T-TD-QA-01** FAIL (capture) · deps T-TD-IOS/AND done

## Debt
- **GAP-QA-E2E-MOB-02** — CLI bundle `org.linmsoft.rmms` ≠ installed `com.drvn.rmms.store`
- **GAP-QA-STORE-01** · **GAP-MOB-E2E-VIS-01** — no CORE PNG
- Android emulator not attached at run

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/qa/store/tuan-duong/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/qa/store/tuan-duong/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/STATUS.md
