# Handoff compact — design

schemaVersion: 1
feature: web-rmms-role-gate
packKind: shell
role: design
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T13:10:00.000Z
contentHash: sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798
taskId: task_b6bbdffa

## Decisions
- changeScope: edit_page · cấm new_page · cấm route mới
- packKind: shell · formPattern: Mobile full ≤430 · N/A ERP Modal
- real_view_parity: v1
- design_confirm: approve (autoApprove=ON)
- demo: N/A · hash skip · cấm re-scan (GAP-DES-DEMO-RESCAN-01)
- dual board: ios/ + android/ (GAP-MOB-DES-PFX-01)
- mfe: Linm.Web.RMMS.Mobile · peerStdUrl http://localhost:9301/web-rmms-role-gate
- be: Linm.RMMS.WebService · bff Mobile.Bff · cấm ERP.* · cấm invent role-gate/*
- native: /agent-dev-ios + /agent-dev-android · cấm mock profile
- Leave: LeaveConfirmModal dirty Master/assign · toast deny · cấm alert
- open questions: none
- next: sa (GAP-PKT-ROLE-01 · không start trong task này)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| profile.jobTitleCode | chức danh | Text/Chip RO | job-titles |
| profile.packageCode | package | Chip RO | QL_HAT only HAT-* |
| roleCaps.* | caps | Flag RO | tuanDuong/tuanKiem/nghiemThu/qlHat |
| seed.packageHint | seed | Dropdown | HAT-* → QL_HAT |
| incident.btnAssign | Giao việc xử lý | Button gated | qlHat only |
| assign.dueAt | hạn | DateTime | TT41 · editable |
| home/hub/shell | nav | gated | theo vai · shared_kit |

## Screens / zones (ids only)
- RG-00 · RG-01 · RG-02 · RG-03a..d · DES-MOB-RG-*
- formPattern: Mobile full · tabs=none (gate) · shell tabs peer
- reviewUrlIos= file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/ui/prototype/ios/index.html
- reviewUrlAndroid= file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/ui/prototype/android/index.html
- peerStdUrl= http://localhost:9301/web-rmms-role-gate
- real_view_parity= v1
- DES-GRID / export: N/A shell

## API / tasks (ids only)
- FormMode↔API: GET auth/profile (+enrich) · GET/PUT integration/job-titles · cite peers assign/findings
- real-data §A+§B: PASS · ux-analy §1–§9 PASS · demo-parity Must=0
- T-*: edit visibility bind native (SA/TL next) · no sibling enqueue

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/ui/html-to-native-map.md
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/ui/review/demo-parity.md
- proto-ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/ui/prototype/ios/index.html
- proto-android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/web-rmms-role-gate-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/web-rmms-role-gate-real-data.md
- po-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/STATUS.md
