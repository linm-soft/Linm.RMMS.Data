# Handoff compact — qa

schemaVersion: 1
feature: xac-nhan-tuyen
packKind: sheet
role: qa
status: fail
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T16:53:30.000Z
taskId: task_7fe2ec93
autoApprove: ON
e2eQa: ON
slash: /agent-qa-mobile
changeScope: new_page
analyHash: sha256:xnt-hint-20261119a
bffContentHash: sha256:xnt-bff-20261119a

## Decisions
- formPattern: multi-row RouteChainage + manager checkbox + primary confirm
- thisAction: Sheet ROUTE-CONFIRM · GET profile · POST route-confirm · search
- verdict: **FAIL** · CLI e2e-qa-mobile ×1 `ok=false` · A10-BFF PASS · A11+ blocked · visual **SKIP** (no CORE PNG)
- error: simctl launch `org.linmsoft.rmms` FAIL · FBSOpenApplicationServiceErrorDomain code=4 · installed=`com.drvn.rmms.store`
- **cấm** re-run Maestro/xcodebuild/assemble · worker skip capture → Pending capture / review code
- mfeStdUrl: — (**cấm**)
- runtime: API:5101 · BFF:5202 healthy · iPhone 17 Pro Max Booted · Android AVD Pixel_2 not attached
- DoR: **không PASS** · **không** yarn queue completed → queue `failed` · qa_fail_rollback / Pending capture
- open questions: none
- next: Pending capture re-run e2e (fix bundle id) · then `/agent-review-mobile` when capture PASS / worker review-code path

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Xác nhận / Cập nhật | LargeTitle | not captured |
| isManager | Tôi là quản lý | Checkbox | POST isManager |
| route.routeCode | Tuyến đường | Search | road-routes/search |
| route.kmFrom / kmTo | Từ km / Đến km | Number | segments[] |
| addRoute / removeRoute | Thêm / Xóa | Button secondary | client rows |
| save | Xác nhận | Button primary | POST route-confirm |
| formError | validation / API / offline | Text error | GAP-F-XNT-01 |

## Screens / zones (ids only)
- S-XNT-01 · DES-MOB-ROUTE-CONFIRM · ROUTE-CONFIRM · data-testid=rmms-route-confirm-page
- PNG: none (launch FAIL) · store `qa/store/xac-nhan-tuyen/` manifest ok=false
- reviewUrlIos/Android = prototype/ios|android/index.html · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- A10-BFF PASS · GET profile / POST route-confirm not exercised in UI
- **T-QA-XNT-01** FAIL (capture) · deps T-IOS-XNT,T-AND-XNT done

## Debt
- **GAP-QA-E2E-MOB-02** — CLI bundle `org.linmsoft.rmms` ≠ installed `com.drvn.rmms.store`
- Android emulator not attached at run
- DEP-XNT closed in Dev · capture still incomplete for ship

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/qa/store/xac-nhan-tuyen/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/qa/store/xac-nhan-tuyen/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/STATUS.md
