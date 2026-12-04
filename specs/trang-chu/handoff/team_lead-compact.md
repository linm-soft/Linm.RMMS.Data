# Handoff compact — team_lead

schemaVersion: 1
feature: trang-chu
packKind: hub
role: team_lead
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T12:10:00.000Z
taskId: task_04fd6e78

## Decisions
- changeScope: new_page (native greenfield · web HomePage SSOT · BY-URL `/trang-chu`)
- formPattern: N/A (hub · no submit)
- ios_repo_confirm / android_repo_confirm: confirm
- route_confirm: approve (tab Trang Chủ · deep link `/trang-chu` · guest sheets in-page)
- scaffold_new: N/A · T-KIT n/a (reuse) · T-BE n/a (Step 4b N/A)
- mfe / be: native dual · BFF API-01…04 live · **cấm ERP.*** · **cấm mfeStdUrl**
- peer pack `home`: keep separate
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| profile.fullName | Họ tên / Khách | Text | API-01 |
| orgSignal | company + signal | Text + SignalQuality | JWT + OS |
| activeView | View chip | Chip | toast → web-rmms-role-gate |
| guest* | login / FAQ / privacy | Button / Sheet | dang-nhap · local |
| qa* / supervise* / grid* | tiles | Quick/HomeTile | toast sibling |
| walletAsset | Hồ sơ tài sản | WalletCard | API-03+04 |

## Screens / zones (ids only)
- DES-MOB-TC · HM-00…HM-06 · LAY-SUP · #sc-faq · #sc-privacy · DES-MOB-TABBAR
- reviewUrlIos/Android: file://…/ui/prototype/{ios|android}/index.html
- peerStdUrl= — · real_view_parity=v1

## API / tasks (ids only)
- API-01…04 read-only on appear · FormMode↔API hub N/A
- T-IOS-TRANG-CHU · devSlash=/agent-dev-ios · deps=—
- T-AND-TRANG-CHU · devSlash=/agent-dev-android · deps=—
- T-BE n/a · T-KIT n/a
- Gates: tz_na · xco_na · share_n/a
- next: /agent-dev-ios + /agent-dev-android · e2eQa queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/task/trang-chu.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/ui/design.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/ui/html-to-native-map.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/STATUS.md
