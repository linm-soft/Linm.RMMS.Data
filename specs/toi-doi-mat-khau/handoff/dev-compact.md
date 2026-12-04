# Handoff compact — dev

schemaVersion: 1
feature: toi-doi-mat-khau
packKind: sheet
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T09:10:00.000Z
taskId: task_da0a8654
autoApprove: ON
e2eQa: ON
changeScope: new_page
analyHash: sha256:tdmk-control-20261119a
bffContentHash: sha256:tdmk-sa-20261119a
route_confirm: approve
solution_confirm: approve
design_confirm: approve

## Decisions
- thisAction: Sheet ME-PASSWORD only · POST Auth · leave dirty · **không** gộp shell
- formPattern: 3 SecureField + policy rules + primary POST · confirm local only
- ios/android: T-IOS-TDMK · T-AND-TDMK **done** · dual parity
- T-BE: n/a · Step 4b SKIP · Auth ChangePassword live · **cấm ERP.*** · **cấm** mfeStdUrl
- kit: LinmSecureTextField (showPass built-in) · Rule · LinmPrimaryButton · Leave modal · LinmToast
- policy: ≥6 + digit · againPassword local · session Bearer giữ sau 200 · toast→`/toi`
- leave DES: «Rời khỏi trang?» · «Thay đổi chưa lưu sẽ bị mất.» · Ở lại / Rời đi
- peer: me-profile **không** overwrite pwd
- VERIFY: iOS xcodegen+iPhone17Pro · Android assembleDebug · BFF dotnet **PASS**
- e2e: queued QA only — **not** run
- open questions: none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle | TopBar | Đổi mật khẩu |
| currentPassword/newPassword | SecureField | → wire |
| againPassword | SecureField | local only |
| ruleLength/Digit/Match | Rule | idle/ok/bad |
| showPass | kit toggle | LinmSecureTextField |
| btnSave | PrimaryButton | POST · busy |
| toastOk/formError | Toast/error | 200 / fail·offline |
| leaveModal | Confirm | DES · cấm UIAlert |
| export/forgot | OUT | cấm invent |

## Screens / zones (ids only)
- S-TDMK-01 · DES-MOB-PASSWORD · ME-PASSWORD · #passwordSheet
- filter=none · export=none · Leave dirty confirm
- mfeStdUrl=— · **cấm**
- reviewUrlIos/Android = prototype/ios|android/index.html

## API / tasks (ids only)
- API-01 POST auth/change-password { currentPassword, newPassword }
- T-IOS-TDMK · T-AND-TDMK **done** · T-BE n/a
- debt: none
- Gaps closed: GAP-MOB-TDMK-NAV/SCR/POST/POLICY/LEAVE/PEER/OFF-01
- next: /agent-qa-mobile · T-QA-TDMK-01

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/STATUS.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/task/toi-doi-mat-khau.md
