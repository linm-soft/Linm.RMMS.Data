# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-role-gate
packKind: shell
role: data_analy
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T12:48:00.000Z
contentHash: sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798
taskId: task_103f5856

## Decisions
- changeScope: edit_page · cấm new_page · cấm route public mới
- packKind: shell (BY-URL) · prior STATUS list → align shell
- formPattern: Mobile full 430 · profile gate + visibility · N/A ERP Modal
- mfe: MFE-Source/Linm.Web.RMMS.Mobile · mfeStdUrl http://localhost:9301/web-rmms-role-gate
- be: Linm.RMMS.WebService · Integration job-titles + Auth profile · cấm ERP.*
- bff: Linm.RMMS.Mobile.Bff :5202 mobile-bff/api/v1 · AuthProfileEnrichMiddleware · cấm web-bff
- demo: N/A
- Delta: mobile artifacts + BFF/action-tree · native bind same GET auth/profile · seed Live QL_HAT · không re-enqueue peers
- OUT: Excel · invent role-gate controller · SLA 24h · tiền Mục IV

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| profile.jobTitleCode | chức danh | Text/Chip RO | job-titles |
| profile.packageCode | package | Chip RO | QL_HAT only HAT-* |
| roleCaps.* | caps | Flag RO | tuanDuong/tuanKiem/nghiemThu/qlHat |
| seed.packageHint | seed | Dropdown | HAT-* → QL_HAT |
| incident.btnAssign | Giao việc xử lý | Button gated | qlHat only |
| assign.dueAt | hạn | DateTime | TT41 · editable |
| home/hub/shell | nav | gated | theo vai |

## Screens / zones (ids only)
- RG-00 · RG-01 · RG-02 · RG-03a..d
- reviewUrl= (keep existing Design)
- peerStdUrl= http://localhost:9301/web-rmms-role-gate
- DES-GRID / export: N/A shell

## API / tasks (ids only)
- FormMode↔API: GET auth/profile (+enrich) · GET/PUT integration/job-titles · cite peers assign/findings
- real-data §A+§B: PASS · bff table PASS · action-tree PASS
- T-*: edit visibility bind native (PO/TL next) · no sibling enqueue

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/web-rmms-role-gate-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/web-rmms-role-gate-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/web-rmms-role-gate-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/web-rmms-role-gate-action-tree.md
- prior-web: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-role-gate-control-hint.md
- context: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-role-gate.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/STATUS.md
