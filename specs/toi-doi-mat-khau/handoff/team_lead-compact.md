# Handoff compact — team_lead

schemaVersion: 1
feature: toi-doi-mat-khau
packKind: sheet
role: team_lead
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T09:00:00.000Z
taskId: task_a8c87d19
autoApprove: ON
e2eQa: ON
route_confirm: approve
changeScope: new_page
analyHash: sha256:tdmk-control-20261119a
bffContentHash: sha256:tdmk-sa-20261119a

## Decisions
- thisAction: Sheet ME-PASSWORD only · POST Auth · leave dirty · **không** gộp shell
- formPattern: 3 SecureField + policy rules + primary POST · confirm local only
- route_confirm: approve · `/toi/doi-mat-khau` · parent `toi` `#mePassword` · back + dirty leave DES
- ios/android_repo_confirm: confirm · dual T-IOS-TDMK + T-AND-TDMK
- T-BE: n/a · Step 4b SKIP · migration none · Auth ChangePassword live · **cấm ERP.*** · **cấm** mfeStdUrl · **cấm** invent doi-mat-khau
- kit: LinmSecureTextField · Rule · LinmPrimaryButton · Confirm · LinmToast · **cấm** T-KIT mới · kit_missing_confirm=implement_kit
- policy: ≥6 + digit · againPassword local only · session Bearer giữ sau 200 · toast→`/toi` replace
- OUT: confirm wire · GET load · forgot · peer me-profile overwrite · export/filter
- open questions: none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle | TopBar | Đổi mật khẩu |
| currentPassword/newPassword | SecureField | → currentPassword/newPassword |
| againPassword | SecureField | local only |
| ruleLength/Digit/Match | Rule | idle/ok/bad |
| showPass | IconButton | shared toggle |
| btnSave | PrimaryButton | POST · busy |
| toastOk/formError | Toast/error | 200 / fail·offline |
| leaveModal | Confirm | DES copy · cấm UIAlert |
| export/forgot | OUT | cấm invent |

## Screens / zones (ids only)
- S-TDMK-01 · DES-MOB-PASSWORD · ME-PASSWORD · #passwordSheet
- filter=none · export=none · Leave dirty confirm
- reviewUrlIos/Android = prototype/ios|android/index.html · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 POST auth/change-password { currentPassword, newPassword }
- T-IOS-TDMK · T-AND-TDMK · T-BE n/a · T-QA-TDMK-01 queued
- Gaps→Dev: GAP-MOB-TDMK-NAV/SCR/POST/POLICY/LEAVE/PEER/OFF-01
- next: /agent-dev-ios rồi /agent-dev-android · then /agent-qa-mobile
- full task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/task/toi-doi-mat-khau.md

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/task/toi-doi-mat-khau.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/task/route_confirm.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/handoff/design-compact.md
- sa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/STATUS.md
