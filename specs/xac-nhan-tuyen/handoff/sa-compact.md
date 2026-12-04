# Handoff compact — sa

schemaVersion: 1
feature: xac-nhan-tuyen
packKind: sheet
role: sa
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T16:45:00.000Z
taskId: task_f529b81d
autoApprove: ON
e2eQa: ON
solution_confirm: approve
analyHash: sha256:xnt-hint-20261119a
bffContentHash: sha256:xnt-bff-20261119a

## Decisions
- changeScope: new_page (sheet write confirm · **cấm** typed CRUD)
- formPattern: multi-row RouteChainage + manager checkbox + primary confirm
- thisAction: Sheet ROUTE-CONFIRM only · GET profile hydrate · POST route-confirm · search · **không** gộp toi-ly-trinh
- ownership: UI iOS+Android · BFF Auth GetProfile+enrich · ConfirmRoute · RoadRoutes search · RMMS Integration · **cấm ERP.*** · **cấm** mfeStdUrl
- be_repo_confirm: rmms · Step 4b SKIP · migration none · BFF/WebService **no change**
- gates: TZ=n/a · XCO=forward-only · SHARE=n/a
- mobile: offline→block save+formError · GPS locate optional soft · kit dual · hide tab bar
- success: !updating → /trang-chu · updating → /toi/ly-trinh
- OUT: invent xac-nhan-tuyen · ERP.* · filter · export · typed CRUD · GIS draw
- DEP-XNT: closes when this ships
- open questions: none

## Inventory (slim)
| id | label | controlHint | API |
|----|-------|-------------|-----|
| pageTitle | Xác nhận / Cập nhật | LargeTitle | query cap-nhat |
| isManager | Tôi là quản lý | Checkbox | POST isManager · hydrate isDeclaredManager |
| routeHint | needOne / managerHint | Text hint | routeRequired |
| route.routeCode | Tuyến đường | Search | GET road-routes/search |
| route.kmFrom / kmTo | Từ km / Đến km | Number | segments[] |
| route.locate | Lấy vị trí | Button | GPS optional |
| addRoute / removeRoute | Thêm / Xóa | Button secondary | client rows |
| save | Xác nhận | Button primary | POST route-confirm |
| formError | validation / API | Text error | GAP-F-XNT-01 |

## Screens / zones (ids only)
- S-XNT-01 · DES-MOB-ROUTE-CONFIRM · ROUTE-CONFIRM · data-feature=web-rmms-route-confirm · data-testid=rmms-route-confirm-page
- filter=none · export=none · tabBar=hidden
- reviewUrlIos/Android = prototype/ios|android/index.html · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 GET auth/profile (hydrate)
- API-02 POST integration/users/me/route-confirm
- API-03 GET integration/road-routes/search
- OUT: invent xac-nhan-tuyen · ERP.* · filter/export · CRUD
- sibling: toi-ly-trinh (DEP-XNT close on ship)
- T-XNT-IOS-01..03 · T-XNT-AND-01..03 · T-BE n/a · T-XNT-QA-01 queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/xac-nhan-tuyen-bff-endpoints.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/STATUS.md
