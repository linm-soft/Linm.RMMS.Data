# Handoff compact — qa

schemaVersion: 1
feature: toi-thiet-bi
packKind: list
role: qa
status: fail
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T07:37:17.000Z
taskId: task_f788b346
autoApprove: ON
e2eQa: ON
slash: /agent-qa-mobile
changeScope: new_page
analyHash: sha256:be97e9dd115552c9d337cdd9d2b0265a21417469eb69143f95f7b705a3cd345a

## Decisions
- formPattern: N/A (list + revoke confirm) · `#sc-toi-thiet-bi` · DES-MOB-DEVICES · ME-DEVICES
- verdict: **FAIL** · CLI e2e-qa-mobile ×1 `ok=false` · A10-BFF PASS · A11+ blocked · visual **SKIP** (no CORE PNG)
- error: simctl launch `org.linmsoft.rmms` FAIL · FBSOpenApplicationServiceErrorDomain code=4
- **cấm** re-run Maestro/xcodebuild/assemble · worker skip capture → Pending capture / review code
- mfeStdUrl: — (**cấm**)
- runtime: API:5101 · BFF:5202 healthy · iPhone 17 Pro Max Booted · Pixel_2 emu
- DoR: **không PASS** · **không** yarn queue completed
- open questions: none (revoke-all / ipAddress UI = OUT)
- next: Pending capture re-run e2e · then `/agent-review-mobile` when capture PASS

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thiết bị đăng nhập | TopBar | not captured |
| devicesHint | Mỗi thiết bị… | Text meta | — |
| device.label | label / Thiết bị | Card | GET sessions |
| device.isCurrent | Thiết bị này | Badge | — |
| device.signedInAt / lastSeenAt | datetime | Text | — |
| deviceLogout / confirmRevoke / toastOk | revoke flow | kit | — |
| ipAddress / revokeAll | — | OUT | cấm UI |

## Screens / zones (ids only)
- S-TTB-01 · DES-MOB-DEVICES · ME-DEVICES · `#sc-toi-thiet-bi`
- PNG: none (launch FAIL) · store `qa/store/toi-thiet-bi/` manifest ok=false
- reviewUrlIos/Android = STATUS prototype · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- A10-BFF PASS · GET auth/sessions / POST revoke not exercised in UI
- **T-QA-TTB** FAIL (capture) · deps T-IOS-TTB,T-AND-TTB done

## Debt
- simctl launch code=4 — Pending capture (không sửa trong QA ×1)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/qa/store/toi-thiet-bi/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/qa/store/toi-thiet-bi/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/STATUS.md
