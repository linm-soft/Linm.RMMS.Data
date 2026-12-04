# Handoff compact — design

schemaVersion: 1
feature: trang-chu
packKind: hub
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T11:57:03.000Z
taskId: task_86e7affd

## Decisions
- changeScope: new_page (native greenfield · web HomePage SSOT · BY-URL `/trang-chu`)
- formPattern: N/A (hub · no submit)
- real_view_parity: v1 · HM-00…HM-06 · LAY-SUP
- kit_missing_confirm: N/A (kit dual map sẵn)
- design_confirm: approve (autoApprove ON)
- mfe / be: native dual · BFF GET auth/profile · notification/overview · road-routes/search · asset-types · **cấm ERP.*** · **cấm mfeStdUrl**
- open questions: none · peer `home` separate
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| profile.fullName | Họ tên / Khách | Text / LargeTitle | GET auth/profile |
| orgSignal | companyId + signal | Text + SignalQuality | 4 hạng |
| activeView | View chip | Chip nav | toast Chọn vai trò |
| guestLoginCta | Đăng nhập | Button | guest |
| guestFaq/privacy | FAQ / Privacy | Sheet static | #sc-faq |
| qa* / supervise* / grid* | tiles | Quick/HomeTile | toast sibling |
| walletAsset | Hồ sơ tài sản | WalletCard | live §B |

## Screens / zones (ids only)
- DES-MOB-TC · HM-00…HM-06 · LAY-SUP · #sc-faq · #sc-privacy · DES-MOB-TABBAR
- formPattern=N/A · tabs:none in-page
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/ui/prototype/ios/index.html`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/ui/prototype/android/index.html`
- peerStdUrl= —
- real_view_parity=v1

## API / tasks (ids only)
- GET auth/profile · notification/overview · road-routes/search · asset-types
- demo-parity: PASS · ux-analy §1–§9 done
- next: SA `/agent-sa-mobile` · then TL · devSlash=/agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/ui/ux-analy.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/ui/html-to-native-map.md
- parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/ui/review/demo-parity.md
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/ui/prototype/ios/index.html
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/ui/prototype/android/index.html
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/STATUS.md
