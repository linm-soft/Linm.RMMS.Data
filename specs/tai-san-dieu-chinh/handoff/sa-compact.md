# Handoff compact — sa

schemaVersion: 1
feature: tai-san-dieu-chinh
packKind: list
role: sa
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T15:50:00.000Z
taskId: task_5aee7129
slash: /agent-sa-mobile
autoApprove: ON
solution_confirm: approve
e2eQa: ON (queued QA)
contentHash: sha256:tsdc-ch-20261119a
analyHash: sha256:tsdc-ch-20261119a

## Decisions
- changeScope: new_page (list + soft DELETE modal · Sửa→peer · **cấm** typed CRUD/PUT)
- formPattern: N/A (list + confirm modal · Leave dirty N/A)
- solution_confirm: approve (autoApprove ON)
- FormMode↔API: List→GET road-assets · SoftDel AA-08→DELETE /{id} · Create/Edit n/a (Sửa=peer)
- entity/migration: none · reuse Asset `rmms_road_assets` · Step 4b N/A · T-BE n/a
- TZ: tz_na · XCO: xco_get_delete · SHARE: tenant_keep
- mfe / be: native dual · BFF `RoadAssetsMobileController` · BE Asset · BackendRoot Linm.RMMS.WebService · **cấm ERP.*** · **cấm** invent path / mfeStdUrl
- query P1: search debounce 320ms · page · pageSize=50 · **cấm** Kind B / export / FAB
- Sửa: reuse `tai-san-danh-sach?id=` · Bớt: DELETE soft cùng slug
- offline: no write queue · GET fail error+retry · DELETE offline toastFail · **cấm** demoItems / fake 200
- GPS: n/a (no lat/lng row P1 · **cấm** device GPS)
- peer: cite web-rmms-asset-adjust · tai-san-danh-sach · tai-san hub · **cấm** overwrite
- open questions: none
- next: TL · roleOnly stop here (GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Bớt hoặc sửa tài sản | Text | LOOKUP title |
| navBack | Quay lại | BackButton | → tai-san |
| guestGate/Login | Đăng nhập… | Empty+CTA | → trang-chu · no GET |
| search AA-03 | Tìm mã / loại / tuyến… | SearchText | debounce → GET search |
| list/row AA-04 | code/type/route | List/ListRow | GET size 50 |
| btnEdit AA-07 | Sửa | Button | → tai-san-danh-sach?id= |
| btnRemove AA-06 | Bớt | Button | open AA-08 |
| empty/error/retry AA-05 | … | Empty/Text/Button | **cấm** demoItems |
| pager | Trước / Sau | Pagination | pageSize 50 |
| mdConfirm AA-08 | Bớt | Modal+Button | DELETE soft · toast |

## Screens / zones (ids only)
- DES-MOB-ASSET-ADJUST `#sc-tai-san-dieu-chinh` · AA-03…AA-08 · data-testid=tai-san-dieu-chinh
- tabs: none · Pattern=List(+soft-delete modal) · FormMode=none
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/ui/prototype/ios/index.html#sc-tai-san-dieu-chinh
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/ui/prototype/android/index.html#sc-tai-san-dieu-chinh
- peerStdUrl: — (native)

## API / tasks (ids only)
- FormMode↔API: List→GET asset/road-assets · SoftDel→DELETE /{id} · CRUD n/a
- GET asset/road-assets (?search&page&pageSize=50)
- DELETE asset/road-assets/{id}
- OUT: invent path · PUT · Kind B · export · FAB · ERP · mfeStdUrl · demoItems · hard delete · init-data · summary
- Gates: TZ=tz_na · XCO=xco_get_delete · SHARE=tenant_keep · migration=none
- T-*: T-IOS-TAI-SAN-DIEU-CHINH · T-AND-TAI-SAN-DIEU-CHINH · T-BE n/a
- next: /agent-tl-mobile · e2eQa queued QA
- sibling enqueue: none (Sửa reuse · DELETE same-slug)

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-dieu-chinh-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-dieu-chinh-real-data.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/STATUS.md
