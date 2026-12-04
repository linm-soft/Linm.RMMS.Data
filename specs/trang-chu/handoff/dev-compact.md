# Handoff compact — dev

schemaVersion: 1
feature: trang-chu
packKind: hub
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T12:20:00.000Z
taskId: task_d85871fd

## Decisions
- changeScope: new_page (native dual · peer `home` keep · **cấm** overwrite)
- formPattern: N/A (hub · no submit)
- mfeStdUrl: — (**cấm** · native only)
- build: iOS xcodegen+xcodebuild iPhone 17 Pro Max **PASS** · Android assembleDebug **PASS** · BFF dotnet **PASS**
- Step 4b / T-BE: n/a (API-01…04 live · no BE Write)
- sibling: toast VN · **cấm** start pending_confirm · guest login → dang-nhap
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| orgSignal | company + signal | StatusCapsule | JWT + OS |
| profile.fullName | Họ tên / Khách | LargeTitle | API-01 |
| activeView | View chip | Chip | toast Chọn vai trò |
| guest* | login/FAQ/privacy | Button/Sheet | local |
| qa*/supervise*/grid* | tiles | Quick/HomeTile | toast · roleCaps |
| walletAsset | Hồ sơ tài sản | WalletCard | API-03+04 |

## Screens / zones (ids only)
- DES-MOB-TC · HM-00…HM-06 · LAY-SUP · #sc-faq · #sc-privacy · sc-home
- deep link: /trang-chu · /trangchu → tab home
- peerStdUrl= — · real_view_parity=v1

## API / tasks (ids only)
- API-01…04 read-only on appear
- T-IOS-TRANG-CHU done · T-AND-TRANG-CHU done · T-BE n/a
- debt: signal 4th kit tier · roleCaps ViewRole heuristic
- next: /agent-qa* · e2eQa ON · **cấm** mfeStdUrl / start:std

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/implement/android.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/task/trang-chu.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/STATUS.md
