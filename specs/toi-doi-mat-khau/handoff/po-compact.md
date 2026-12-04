# Handoff compact — po

schemaVersion: 1
feature: toi-doi-mat-khau
packKind: sheet
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T08:50:00.000Z
taskId: task_e62f1f55

## Decisions
- changeScope: new_page (sheet form đổi MK · **cấm** typed CRUD)
- formPattern: 3 SecureField + policy rules + primary POST · confirm local only
- thisAction: Sheet đổi mật khẩu only · 1 action = 1 feature
- parent: `toi` `#mePassword` · back · dirty leave confirm · **không** gộp shell
- peer: `me-profile` section pwd — **cấm** overwrite
- mfe / be: BY-URL `/toi/doi-mat-khau` → ChangePasswordPage · POST `auth/change-password` · **cấm** ERP.* / mfeStdUrl
- policy: ≥6 chars + ≥1 digit · Identity mirror · session giữ sau 200
- autoApprove: ON · e2eQa ON (queued QA only)
- open questions: none (leave copy + reviewUrl = Design)
- analyHash: sha256:tdmk-control-20261119a (hash skip)
- CTX: created `docs/context/features/toi-doi-mat-khau.md`

## Screens / zones (ids only)
- S-TDMK-01 · ME-PASSWORD · #passwordSheet · data-phone-frame=430
- filter=none · export=none · tabs=none · Leave dirty confirm · Grid/Report N/A
- peerStdUrl= — · reviewUrl= (Design next)
- demo=N/A

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Đổi mật khẩu | TopBar | passwordTitle |
| currentPassword | Mật khẩu hiện tại | SecureField | → currentPassword |
| newPassword | Mật khẩu mới | SecureField | → newPassword |
| againPassword | Nhập lại mật khẩu mới | SecureField | local only |
| ruleLength/Digit/Match | policy | Rule | idle/ok/bad |
| showPass | Hiện/Ẩn | IconButton | shared toggle |
| btnSave | Đổi mật khẩu | PrimaryButton | POST · busy |
| toastOk / formError | Đã đổi… / Không đổi… | Toast / error | 200 / fail |
| leaveModal | dirty discard | Confirm | **cấm** UIAlert |
| export / map / forgot | — | OUT | cấm invent |

## DoD (ids)
- DOD-01..09: empty form · validate · local confirm · POST live · toast+replace · session giữ · leave kit · dual ME-PASSWORD

## API / action-tree (ids only)
- POST auth/change-password { currentPassword, newPassword }
- OUT: confirm wire · GET load · integration/users/*/change-password · invent doi-mat-khau · forgot
- T-*: (TL next)

## Device AC (slim)
- offline→formError · token Keychain · session giữ · no GPS/cam · leave confirm kit · type ≥13/16

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/po/requirement.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/toi-doi-mat-khau.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-doi-mat-khau-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-doi-mat-khau-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-doi-mat-khau-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-doi-mat-khau-action-tree.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/STATUS.md
