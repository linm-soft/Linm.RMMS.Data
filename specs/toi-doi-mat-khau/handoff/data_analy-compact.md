# Handoff compact — data_analy

schemaVersion: 1
feature: toi-doi-mat-khau
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T08:42:00.000Z
taskId: task_301d897c

## Decisions
- changeScope: new_page (sheet form đổi MK · **cấm** typed CRUD)
- formPattern: 3 SecureField + policy rules + primary POST · confirm local only
- mfe / be: BY-URL `/toi/doi-mat-khau` → ChangePasswordPage · POST `auth/change-password` · Auth package · **cấm ERP.***
- parent: `toi` `#mePassword` · back only (dirty leave confirm)
- peer: `me-profile` section pwd — **không** overwrite
- CTX: MISSING — PO tạo từ packet + web SSOT
- open questions: none (Design dual + leave copy)
- filter: none · export: none
- policy: ≥6 chars + ≥1 digit · Identity mirror

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Đổi mật khẩu | TopBar | passwordTitle |
| currentPassword | Mật khẩu hiện tại | SecureField | → CurrentPassword |
| newPassword | Mật khẩu mới | SecureField | → NewPassword |
| againPassword | Nhập lại mật khẩu mới | SecureField | local only |
| ruleLength/Digit/Match | policy | Rule | idle/ok/bad |
| btnSave | Đổi mật khẩu | PrimaryButton | POST · busy Đang lưu… |
| toastOk / formError | Đã đổi… / Không đổi… | Toast / error | after 200 / fail |
| leaveModal | dirty discard | Confirm | **cấm** UIAlert |
| showPass / export / map | — | OUT | toggle local · cấm invent export |

## Screens / zones (ids only)
- ME-PASSWORD · #passwordSheet · DES-MOB-PASSWORD · data-phone-frame=430 · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none

## API / tasks (ids only)
- POST auth/change-password { currentPassword, newPassword }
- OUT: confirm wire · GET load · integration/users/*/change-password · invent api/v1/doi-mat-khau · forgot/reset
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: local validate → POST → toast → /toi replace

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-doi-mat-khau-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-doi-mat-khau-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-doi-mat-khau-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-doi-mat-khau-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/toi-doi-mat-khau.md (MISSING · PO)
