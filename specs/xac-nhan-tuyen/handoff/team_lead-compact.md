# Handoff compact — team_lead

schemaVersion: 1
feature: xac-nhan-tuyen
packKind: sheet
role: team_lead
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T16:50:00.000Z
taskId: task_827009f6
autoApprove: ON
e2eQa: ON
route_confirm: approve
analyHash: sha256:xnt-hint-20261119a
bffContentHash: sha256:xnt-bff-20261119a

## Decisions
- changeScope: new_page (sheet write confirm · **cấm** typed CRUD)
- formPattern: multi-row RouteChainage + manager checkbox + primary confirm
- thisAction: Sheet ROUTE-CONFIRM only · GET profile hydrate · POST route-confirm · search · **không** gộp toi-ly-trinh
- ownership: UI iOS+Android · BFF live ConfirmRoute+profile+search · **cấm ERP.*** · **cấm** mfeStdUrl
- be_repo_confirm: rmms · Step 4b SKIP · migration none · T-BE n/a
- route: `/xac-nhan-tuyen` · cap-nhat=1 updating · tabBar=hidden
- success: !updating → /trang-chu · updating → /toi/ly-trinh
- entry: shell needsRouteConfirm · sibling toi-ly-trinh?cap-nhat=1
- kit_missing_confirm: implement_kit · LargeTitle/Checkbox/RouteChainage/PrimaryButton/formError
- OUT: invent xac-nhan-tuyen · ERP.* · filter · export · typed CRUD · GIS · Step 4b
- DEP-XNT: closes when this ships
- open questions: none

## Inventory (slim)
| id | label | controlHint | API |
|----|-------|-------------|-----|
| pageTitle | Xác nhận / Cập nhật | LargeTitle | query cap-nhat |
| isManager | Tôi là quản lý | Checkbox | POST isManager · hydrate |
| routeHint | needOne / managerHint | Text hint | routeRequired |
| route.routeCode | Tuyến đường | Search | GET road-routes/search |
| route.kmFrom / kmTo | Từ km / Đến km | Number | segments[] |
| route.locate | Lấy vị trí | Button | GPS soft |
| addRoute / removeRoute | Thêm / Xóa | Button secondary | client rows |
| save | Xác nhận | Button primary | POST route-confirm |
| formError | validation / API | Text error | GAP-F-XNT-01 |

## Screens / zones (ids only)
- S-XNT-01 · DES-MOB-ROUTE-CONFIRM · ROUTE-CONFIRM · data-testid=rmms-route-confirm-page
- filter=none · export=none · tabBar=hidden
- reviewUrlIos/Android = prototype/ios|android/index.html · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 GET auth/profile · API-02 POST route-confirm · API-03 GET road-routes/search
- T-IOS-XNT · T-AND-XNT · T-BE n/a · T-QA-XNT-01 queued
- OUT: invent · ERP.* · filter/export · CRUD · GIS
- next: /agent-dev-ios + /agent-dev-android · then /agent-qa-mobile

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/task/xac-nhan-tuyen.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/task/route_confirm.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/handoff/design-compact.md
- sa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/STATUS.md
