# Handoff compact — po

schemaVersion: 1
feature: web-rmms-role-gate
packKind: shell
role: po
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T13:00:00.000Z
contentHash: sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798
taskId: task_e0296822

## Decisions
- changeScope: edit_page · cấm new_page · cấm route mới
- packKind: shell (PO confirm · BY-URL · supersede prior list)
- formPattern: Mobile full ≤430 · profile + visibility · N/A ERP Modal
- Grid AC: N/A · Report AC: N/A
- Leave: LeaveConfirmModal dirty Master/assign · cấm native alert
- mfe: Linm.Web.RMMS.Mobile · mfeStdUrl http://localhost:9301/web-rmms-role-gate
- be: Linm.RMMS.WebService · cấm ERP.*
- bff: Linm.RMMS.Mobile.Bff · mobile-bff/api/v1 · cấm web-bff
- native: iOS + Android bind same GET auth/profile enrich · cấm mock
- demo: N/A · hash skip · cấm re-scan
- Action-tree: 1 slug gate · không enqueue sibling / submit
- OUT: Excel · invent role-gate/* · SLA 24h · tiền Mục IV
- open questions: none
- autoApprove: ON · e2eQa queued QA only
- next: design-mobile (khi tới lượt) · GAP-PKT-ROLE-01
- devSlash: /agent-dev-ios + /agent-dev-android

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
- RG-00 · RG-01 · RG-02 · RG-03a..d
- Pattern: Mobile full · tabs=none
- reviewUrl= keep existing prototype
- peerStdUrl= http://localhost:9301/web-rmms-role-gate
- DES-GRID / export: N/A shell
- Device AC: typography 13/16 · Leave modal · toast · dual copy

## API / tasks (ids only)
- FormMode↔API: GET auth/profile (+enrich) · GET/PUT integration/job-titles · cite peers assign/findings
- real-data §A+§B: PASS · controlHint cite
- T-*: edit visibility bind native (TL next) · no sibling enqueue

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/web-rmms-role-gate-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/web-rmms-role-gate-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/web-rmms-role-gate-action-tree.md
- data_analy-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/STATUS.md
