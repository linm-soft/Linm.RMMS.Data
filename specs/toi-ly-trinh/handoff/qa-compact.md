# Handoff compact — qa

schemaVersion: 1
feature: toi-ly-trinh
packKind: sheet
role: qa
status: fail
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T08:07:00.000Z
taskId: task_f4ea993d
autoApprove: ON
e2eQa: ON
slash: /agent-qa-mobile
changeScope: new_page
analyHash: sha256:tlt-ctrl-20261119a
bffContentHash: sha256:tlt-bff-20261119a

## Decisions
- formPattern: N/A (2 cards + primary CTA) · `#meChainage` · DES-MOB-CHAINAGE · ME-CHAINAGE
- verdict: **FAIL** · CLI e2e-qa-mobile ×1 `ok=false` · A10-BFF PASS · A11+ blocked · visual **SKIP** (no CORE PNG)
- error: simctl launch `org.linmsoft.rmms` FAIL · FBSOpenApplicationServiceErrorDomain code=4
- **cấm** re-run Maestro/xcodebuild/assemble · worker skip capture → Pending capture / review code
- mfeStdUrl: — (**cấm**)
- runtime: API:5101 · BFF:5202 healthy · iPhone 17 Pro Max Booted · Pixel_2 emu
- DoR: **không PASS** · **không** yarn queue completed → queue `failed` · qa_fail_rollback
- open questions: none (DEP-XNT sibling draft = known debt)
- next: Pending capture re-run e2e · then `/agent-review-mobile` when capture PASS

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Lý trình của tôi | TopBar | not captured |
| segment.line | spanLine | Text | GAP-F-TLT-01 |
| noSpan | Chưa có tuyến… | Text empty | GAP-F-TLT-03 |
| confirmation.when | datetime | Text | vi-VN |
| confirmation.meta | span / manager | Text | GAP-F-TLT-04 |
| noHistory | Chưa có lần xác nhận. | Text empty | — |
| updateChainage | Cập nhật lý trình | Button primary | toast sibling · OUT POST |
| toastFail | Không tải được lý trình. | Toast | load/offline |

## Screens / zones (ids only)
- S-TLT-01 · DES-MOB-CHAINAGE · ME-CHAINAGE · segment · confirmation · chainage.update · noSpan · noHistory
- PNG: none (launch FAIL) · store `qa/store/toi-ly-trinh/` manifest ok=false
- reviewUrlIos/Android = prototype/ios|android/index.html · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- A10-BFF PASS · GET auth/profile not exercised in UI
- **T-QA-TLT-01** FAIL (capture) · deps T-IOS-TLT,T-AND-TLT done

## Debt
- DEP-XNT: CTA toast-only until sibling `xac-nhan-tuyen` ships
- simctl launch code=4 — Pending capture (không sửa trong QA ×1)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/qa/store/toi-ly-trinh/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/qa/store/toi-ly-trinh/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/STATUS.md
