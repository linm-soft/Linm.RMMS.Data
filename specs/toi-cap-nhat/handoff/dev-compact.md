# Handoff compact — dev

schemaVersion: 1
feature: toi-cap-nhat
packKind: sheet
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T10:56:01.000Z
taskId: task_b2919bd8
autoApprove: ON
e2eQa: ON
changeScope: new_page
route_confirm: route_a
solution_confirm: approve
design_confirm: approve

## Decisions
- thisAction: Sheet ME-INFO only · GET hydrate · dual PUT Auth+RMMS (404 OK) · leave dirty · **không** gộp shell
- formPattern: 3 TextField (fullName*/phone/email) + primary dual PUT · dirty leave confirm
- ios/android: T-TCN-IOS-01..03 · T-TCN-AND-01..03 **done** · dual parity · surface=`MeProfile` (PEER-01 · **không** invent CapNhatThongTin)
- T-BE: n/a · Step 4b SKIP · T-BFF reuse · **cấm ERP.*** · **cấm** mfeStdUrl
- kit: LinmTextField · LinmPrimaryButton · Confirm · LinmToast dual
- leave DES: «Rời khỏi trang?» · «Thay đổi chưa lưu sẽ bị mất.» · Ở lại / Rời đi (aligned)
- VERIFY: iOS xcodegen+iPhone17Pro · Android assembleDebug · BFF dotnet **PASS**
- e2e: queued QA only — **not** run
- debt: none
- open questions: none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle | TopBar | Cập nhật thông tin |
| fullName/phone/email | TextField | required / Auth phoneNumber / optional @ |
| btnSave | PrimaryButton | dual PUT · busy |
| toastOk/formError | Toast/error | after ok / fail·offline |
| leaveModal | Confirm | DES · cấm UIAlert |
| export/map/filter | OUT | cấm invent |

## Screens / zones (ids only)
- S-TCN-01 · DES-MOB-INFO · ME-INFO · #infoSheet
- filter=none · export=none · Leave dirty confirm
- mfeStdUrl=— · **cấm**
- entry: toi `#meInfo` · BY-URL `/toi/cap-nhat`

## API / tasks (ids only)
- GET auth/profile · PUT auth/profile { fullName, phoneNumber, email }
- PUT integration/users/me/profile { fullName, phone, email } · 404 OK
- T-TCN-IOS-01..03 · T-TCN-AND-01..03 **done** · T-BE n/a · T-BFF reuse
- next: /agent-qa-mobile · T-TCN-QA-01

## UNCLEAR
- none

## Full paths
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/STATUS.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/task/toi-cap-nhat.md
