# Handoff compact — design

schemaVersion: 1
feature: xac-nhan-tuyen
packKind: sheet
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T16:30:00.000Z
taskId: task_f146a06b
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHashPrior: sha256:xnt-hint-20261119a

## Decisions
- changeScope: new_page (sheet write confirm · **cấm** typed CRUD)
- formPattern: multi-row RouteChainage + manager checkbox + primary confirm
- thisAction: Sheet ROUTE-CONFIRM only · GET profile hydrate · POST route-confirm · **không** gộp toi-ly-trinh
- parent: shell needsRouteConfirm · sibling toi-ly-trinh?cap-nhat=1
- kit_missing_confirm: implement_kit · LinmLargeTitle/TopBar · LinmCheckbox · RouteChainage shared · LinmPrimaryButton · formError dual
- mfe / be: native · GET auth/profile · POST integration/users/me/route-confirm · GET road-routes/search · **cấm** ERP.* · **cấm** mfeStdUrl
- success: !updating → /trang-chu · updating → /toi/ly-trinh · hide tab bar
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- OUT: invent xac-nhan-tuyen · ERP.* · filter · export · typed CRUD
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Xác nhận / Cập nhật | LargeTitle | query cap-nhat |
| lead | lead copy | Text | static |
| isManager | Tôi là quản lý | Checkbox | POST isManager |
| routeHint | needOne / managerHint | Text hint | routeRequired |
| route.routeCode | Tuyến đường | Search | road-routes/search |
| route.kmFrom / kmTo | Từ km / Đến km | Number | segment |
| route.locate | Lấy vị trí | Button | GPS optional |
| addRoute / removeRoute | Thêm / Xóa tuyến | Button secondary | rows |
| save | Xác nhận | Button primary | POST |
| formError | validation / API | Text error | GAP-F-XNT-01 |

## Screens / zones (ids only)
- DES-MOB-ROUTE-CONFIRM · ROUTE-CONFIRM · data-feature=web-rmms-route-confirm · data-testid=rmms-route-confirm-page
- filter=none · export=none · tabs=none · tabBar=hidden
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/ui/prototype/ios/index.html
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/ui/prototype/android/index.html
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- board: ios/index.html · android/index.html
- demo-parity: ui/review/demo-parity.md PASS

## API / tasks (ids only)
- GET auth/profile · POST route-confirm · GET road-routes/search
- OUT: invent xac-nhan-tuyen · ERP.* · filter/export · typed CRUD
- sibling: toi-ly-trinh (DEP-XNT close when ship)
- real-data §A/§B: PASS · map: none
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next)

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/ui/prototype/android/index.html
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/ui/review/demo-parity.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/xac-nhan-tuyen-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/xac-nhan-tuyen-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/STATUS.md
