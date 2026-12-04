# Handoff compact — data_analy

schemaVersion: 1
feature: xac-nhan-tuyen
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T16:16:52.000Z
taskId: task_2831f496

## Decisions
- changeScope: new_page (sheet write confirm · **cấm** typed CRUD)
- formPattern: multi-row RouteChainage + manager checkbox + primary confirm
- mfe / be: BY-URL `/xac-nhan-tuyen` → RouteConfirmPage · GET `auth/profile` hydrate · POST `integration/users/me/route-confirm` · GET `integration/road-routes/search` · DOMAIN Integration · **cấm ERP.***
- entry: shell `needsRouteConfirm` · sibling `toi-ly-trinh?cap-nhat=1`
- success nav: !updating → `/trang-chu` · updating → `/toi/ly-trinh` · hide tab bar
- open questions: none
- filter: none · export: none (toolbar theo web)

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
- ROUTE-CONFIRM · data-feature=web-rmms-route-confirm · data-testid=rmms-route-confirm-page
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none

## API / tasks (ids only)
- GET auth/profile (hydrate segments + manager + routeRequired)
- POST integration/users/me/route-confirm
- GET integration/road-routes/search
- OUT: invent xac-nhan-tuyen · ERP.* · filter/export · typed CRUD
- sibling: toi-ly-trinh (RO · DEP-XNT close when this ships)
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: hydrate/validate/POST/nav · manager optional segments

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/xac-nhan-tuyen-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/xac-nhan-tuyen-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/xac-nhan-tuyen-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/xac-nhan-tuyen-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/xac-nhan-tuyen.md
