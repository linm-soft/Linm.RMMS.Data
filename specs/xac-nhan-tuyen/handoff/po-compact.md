# Handoff compact — po

schemaVersion: 1
feature: xac-nhan-tuyen
packKind: sheet
role: po
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T16:20:32.000Z
taskId: task_3ba38842

## Decisions
- changeScope: new_page (sheet write confirm · **cấm** typed CRUD / filter/export / ERP.*)
- formPattern: multi-row RouteChainage + manager checkbox + primary confirm
- APIs: GET auth/profile · POST integration/users/me/route-confirm · GET integration/road-routes/search
- entry: shell needsRouteConfirm · sibling toi-ly-trinh?cap-nhat=1
- success: !updating → /trang-chu · updating → /toi/ly-trinh · hide tab bar
- DoD: confirm = POST thật · manager optional empty · dual iOS+Android · DEP-XNT close on ship
- open questions: none
- filter: none · export: none · demo: N/A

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
- action: sheet confirm write only · sibling toi-ly-trinh không gộp

## Device AC (ids)
- AC-XNT-01..12 · hydrate · needOne/needRoute/kmOrder · manager empty OK · nav modes · POST fail no fake · add/remove · search+locate

## API / tasks (ids only)
- GET auth/profile · POST route-confirm · GET road-routes/search
- OUT: invent xac-nhan-tuyen · ERP.* · typed CRUD
- Gaps: NAV-01 · SCR-01 · API-01 · KIT-01 · F-XNT-01 · DEP-XNT
- T-*: Design dual pack next

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/xac-nhan-tuyen-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/xac-nhan-tuyen-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/handoff/data_analy-compact.md
