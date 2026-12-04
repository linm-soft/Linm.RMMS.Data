# Handoff compact — sa

schemaVersion: 1
feature: toi-doi-mat-khau
packKind: sheet
role: sa
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T08:53:20.000Z
taskId: task_5b2db114
autoApprove: ON
e2eQa: ON
solution_confirm: approve
contentHashPrior: sha256:tdmk-control-20261119a
contentHash: sha256:tdmk-sa-20261119a

## Decisions
- changeScope: new_page (sheet form đổi MK · **cấm** typed CRUD)
- formPattern: 3 SecureField + policy rules + primary POST · confirm local only
- thisAction: Sheet ME-PASSWORD only · POST Auth · leave dirty · **không** gộp shell
- parent: `toi` `#mePassword` · back · dirty leave confirm DES
- peer: `me-profile` section pwd — **cấm** overwrite
- mfe / be: native · `{BffPrefix}` POST `auth/change-password` · Auth NuGet + rewrite · downstream `users/me/change-password` · **cấm** ERP.* · **cấm** mfeStdUrl · **cấm** invent doi-mat-khau
- Step 4b / migration: **Skip** — Auth Identity DONE
- session: giữ Bearer sau 200 · toast → `/toi` replace
- offline: formError · no queue · no GPS/cam
- kit: LinmSecureTextField · Rule · LinmPrimaryButton · Confirm · LinmToast dual · **cấm** UIAlert
- solution_confirm: approve (autoApprove)
- open questions: none
- OUT: confirm wire · GET load · integration/users/*/change-password · forgot · ERP.*

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Đổi mật khẩu | TopBar | passwordTitle |
| currentPassword | Mật khẩu hiện tại | SecureField | → currentPassword |
| newPassword | Mật khẩu mới | SecureField | → newPassword |
| againPassword | Nhập lại mật khẩu mới | SecureField | local only |
| ruleLength/Digit/Match | policy | Rule | idle/ok/bad · ≥6 + digit |
| showPass | Hiện/Ẩn | IconButton | shared toggle |
| btnSave | Đổi mật khẩu | PrimaryButton | POST · busy |
| toastOk / formError | Đã đổi… / Không đổi… | Toast / error | 200 / fail |
| leaveModal | dirty discard | Confirm | DES copy · **cấm** UIAlert |
| export / map / forgot | — | OUT | cấm invent |

## Screens / zones (ids only)
- S-TDMK-01 · DES-MOB-PASSWORD · ME-PASSWORD · #passwordSheet
- filter=none · export=none · tabs=none · Leave dirty confirm
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/ui/prototype/ios/index.html
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/ui/prototype/android/index.html
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- demo=N/A

## API / tasks (ids only)
- POST auth/change-password { currentPassword, newPassword } · MobileAuthChangePasswordRequest
- BFF: Auth package ChangePassword [Authorize] · **không** new controller
- OUT: confirm wire · GET · integration/users/*/change-password · invent doi-mat-khau · forgot · Step 4b
- Gaps: GAP-MOB-TDMK-NAV/SCR/POST/POLICY/LEAVE/PEER/OFF-01 → TL T-*
- next: /agent-team-lead-mobile · then devSlash=/agent-dev-ios + /agent-dev-android · e2e queued QA

## Device AC (slim)
- offline→formError · token Keychain/Encrypted · session giữ · no GPS · leave kit · iOS≥13 · Android≥16

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/be/solution-discovery.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/handoff/design-compact.md
- po compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/handoff/po-compact.md
- data_analy compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/handoff/data_analy-compact.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-doi-mat-khau-bff-endpoints.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/STATUS.md
