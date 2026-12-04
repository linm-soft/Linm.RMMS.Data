# Handoff compact — qa

schemaVersion: 1
feature: nhat-ky
packKind: hub
role: qa
status: failed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T08:15:00.000Z
taskId: task_50b24ee4
priorTaskId: task_d5820532
contentHash: sha256:nhat-ky-control-hint-20261120
bffContentHash: sha256:nhat-ky-bff-20261120
analyHash: sha256:nhat-ky-control-hint-20261120
autoApprove: ON
e2eQa: ON
route_confirm: route_a
changeScope: new_page

## Decisions
- changeScope: new_page · hub resolve · cấm mfeStdUrl / start:std / ERP.*
- e2e: `yarn e2e-qa-mobile` **×1** · cases A11,A10,A9,A3,P6,P6-2
- verdict: **FAIL** · DoR not PASS · **cấm** CLI/Maestro/xcodebuild/assemble lần 2
- A10-BFF **PASS** · A11-LAUNCH **FAIL** (simctl `org.linmsoft.rmms` · installed `com.drvn.rmms.store`)
- A9/A3/P6 **SKIP** · visual CORE **BLOCKED** (no PNG) · GAP-MOB-E2E-VIS-01
- API :5101 up · BFF :5202 health 200 · sim iPhone 17 Pro Max + Pixel_2 booted
- Worker: skip Pending capture · enqueue review code
- open questions: none (root = bundleId mismatch GAP-QA-E2E-LAUNCH-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Sổ nhật ký | LargeTitle | not captured |
| loading | Đang tải… | Loading | not captured |
| emptyTitle/Body | Chưa có ca… | Empty | not captured |
| btnBackPatrol | Về tuần đường | PrimaryButton | not captured |
| loadError | Không tải được ca | Error | not captured |

## Screens / zones (ids only)
- DES-MOB-NK-HUB `#sc-nhat-ky` · TD-04 · loading/empty/error/hit-redirect
- evidence: `qa/screens/` empty · store CAPTURE FAIL · manifest ok:false
- reviewUrlIos=`…/prototype/ios/index.html#sc-nhat-ky`
- reviewUrlAndroid=`…/prototype/android/index.html#sc-nhat-ky`
- peerStdUrl=— · mfeStdUrl=cấm

## API / tasks (ids only)
- A10-BFF PASS · A11 FAIL · rest SKIP
- T-NK-QA-01 **failed** · T-QA-STORE blocked · T-QA-ALIGN blocked
- debt: sibling nhat-ky-session toast stub (from Dev)

## UNCLEAR
- none

## Full paths (Read only if needed)
- qa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/qa/scenarios.md
- store: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/qa/store/nhat-ky/
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/STATUS.md
- prior: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/handoff/dev-compact.md

## Handoff next
| Role | Do |
|------|----|
| Review | Code review · cite FAIL A11 bundleId · cấm re-e2e trong QA task |
| Capture | Pending capture sau fix iOS launch id → match installed (`com.drvn.rmms.store` / PRODUCT_BUNDLE_IDENTIFIER) |

## Cấm
- ERP.* · mfeStdUrl · start:std · kill yarn/node worker · CLI e2e lần 2 · start role khác trong task này

<!-- compact schemaVersion=1 role=qa feature=nhat-ky taskId=task_50b24ee4 -->
