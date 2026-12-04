# Handoff compact — team_lead

schemaVersion: 1
feature: web-rmms-role-gate
packKind: shell
role: team_lead
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T13:04:59.000Z
contentHash: sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798
taskId: task_6c969a09
team_lead_confirm: approve
autoApprove: ON
changeScope: edit_page
route_confirm: keep

## Decisions
- changeScope: edit_page · cấm new_page · cấm invent RoleGateController / role-gate/*
- formPattern: Mobile full ≤430 · profile RO + visibility · N/A ERP Modal · DES-GRID N/A
- packKind: shell · WAIVE Kind B T-UI-LIST/FILTER/CFG · GAP-TL-FORMTYPE-01 PASS
- ios_repo + android_repo: confirmed · scaffold=reuse
- mfe peer: Linm.Web.RMMS.Mobile · mfeStdRoute=/web-rmms-role-gate · mfeStdUrl http://localhost:9301/web-rmms-role-gate
- be: Linm.RMMS.WebService · bff Mobile.Bff :5202 · cấm ERP.* · cấm web-bff · GAP-MOB-BFF-01=no
- Seed Step 4b Dev · no Schema · HAT-*→QL_HAT · NGHIEM-THU
- Leave: T-*-LEAVE-01 LeaveConfirmModal · cấm alert
- action-tree: 1 slug · cấm sibling enqueue
- next: /agent-dev-ios + /agent-dev-android · GAP-PKT-ROLE-01 · e2eQa queued QA

## Inventory (slim)
| id | controlHint | T-* |
|----|-------------|-----|
| profile.jobTitleCode/packageCode | Chip RO | T-IOS-PROF-01 · T-AND-PROF-01 |
| roleCaps.* | Flag RO | T-BE-PROF-01 · T-*-VIS-01 |
| seed.packageHint | Dropdown | T-*-SEED-01 · T-BE-SEED-01 |
| incident.btnAssign | Button gated | T-*-ASSIGN-01 |
| assign.dueAt | DateTime | T-*-ASSIGN-01 |
| finding.btnPass/Fail | Button gated | T-*-VIS-01 |
| home/hub/shell | nav gated | T-*-VIS-01 · shared_kit |

## Screens / zones (ids only)
- RG-00 · RG-01 · RG-02 · RG-03a..d · DES-MOB-RG-*
- reviewUrlIos= file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/ui/prototype/ios/index.html
- reviewUrlAndroid= file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/ui/prototype/android/index.html
- peerStdUrl= http://localhost:9301/web-rmms-role-gate
- DES-GRID: N/A

## API / tasks (ids only)
- FormMode↔API: API-01 enrich profile · API-02..05 job-titles · API-SEED · peers cite
- T-BE-PROF-01 · T-BE-SEED-01 · T-IOS-PROF/VIS/ASSIGN/SEED/LEAVE/UX/BUILD · T-AND-* (mirror) · T-PERM-01 · T-QA-RG-01
- deps: T-BE-* → T-IOS/AND-* → T-QA-RG-01
- devSlash=/agent-dev-ios + /agent-dev-android · qaSlash=/agent-qa*
- DoD: xcodebuild iPhone 17 Pro Max + iPad Pro 13-inch (M5) · gradlew · T-BE dotnet build
- WAIVE: Kind B LIST/FILTER/CFG · T-QA-FILTER/CRUD

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/task/web-rmms-role-gate.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/ui/design.md
- sa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/STATUS.md
