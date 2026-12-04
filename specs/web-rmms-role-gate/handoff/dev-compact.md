# Handoff compact — dev

schemaVersion: 1
feature: web-rmms-role-gate
packKind: shell
role: dev
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T13:25:00.000Z
contentHash: sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798
taskId: task_766d7bb2
changeScope: edit_page
route_confirm: keep
autoApprove: ON

## Decisions
- changeScope: edit_page · cấm RoleGateController · cấm ERP.* · cấm mock roleCaps
- formPattern: Mobile full ≤430 · profile RO + visibility · assign peer · LeaveConfirmModal
- packKind: shell · dual native bind same BFF GET auth/profile enrich
- mfe peer: Linm.Web.RMMS.Mobile · mfeStdRoute=/web-rmms-role-gate · mfeStdUrl http://localhost:9301/web-rmms-role-gate
- be: Linm.RMMS.WebService · Mobile.Bff AuthProfileEnrichMiddleware · Seed_JobTitleQlHatNghiemThu cite (no new Schema)
- build: iOS xcodegen+xcodebuild Pro Max PASS · Android assembleDebug PASS · BFF+Api dotnet PASS
- next: /agent-qa* · e2eQa ON · GAP-PKT-ROLE-01 stop · **cấm** e2e/start:std Dev

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| profile.jobTitleCode/packageCode | Chip RO | Me bind enrich |
| roleCaps.* | Flag RO | BE derive · FE bind |
| home/hub tiles | gated | TrangChu from caps |
| incident.btnAssign | Button gated | qlHat only |
| assign.dueAt | DateTime | TT41 · editable · no SLA 24h |
| seed.packageHint | Dropdown | on-device N/A · BE seed cite |

## Screens / zones (ids only)
- RG-00 · RG-01 · RG-02(N/A device) · RG-03a..d
- reviewUrlIos= file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/ui/prototype/ios/index.html
- reviewUrlAndroid= file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/ui/prototype/android/index.html
- peerStdUrl= http://localhost:9301/web-rmms-role-gate
- DES-GRID: N/A WAIVE

## API / tasks (ids only)
- FormMode↔API: GET auth/profile(+roleCaps) · users/me enrich · job-titles seed cite · peers assign
- T-BE-PROF/SEED cite done prior · T-IOS-* · T-AND-* done · T-QA-RG-01 pending
- debt: e2e AC-RG queued QA · findings Pass/Fail peer cite

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement/ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/implement/ios.md
- implement/android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/STATUS.md
