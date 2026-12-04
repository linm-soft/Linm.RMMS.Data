# Handoff compact — po

schemaVersion: 1
feature: tai-san-dieu-chinh
packKind: list
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T15:45:00.000Z
taskId: task_78408d6a

## Decisions
- changeScope: new_page (list + soft DELETE modal · Sửa→peer · **cấm** typed CRUD/PUT)
- formPattern: N/A (list + confirm modal · Leave dirty N/A)
- Grid AC / Report AC: N/A (list native)
- packKind: **list** confirmed · tabs: none
- mfe / be: native dual · GET+DELETE `asset/road-assets` · BFF `RoadAssetsMobileController` · BE Asset · **cấm ERP.*** · **cấm** mfeStdUrl
- query P1: search debounce 320ms · page · pageSize=50 · **cấm** Kind B filter / export / FAB
- Sửa: reuse `tai-san-danh-sach?id=` · Bớt: DELETE soft cùng slug AA-08
- real-data: **cấm** demoItems · empty/error+retry · toastFail giữ row
- open questions: none (UNCLEAR none · hash skip · GAP-PO-DEMO-RESCAN-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Bớt hoặc sửa tài sản | Text | LOOKUP title |
| navBack | Quay lại | BackButton | → tai-san |
| guestGate/Login | Đăng nhập… | Empty+CTA | → trang-chu · no GET |
| search AA-03 | Tìm mã / loại / tuyến… | SearchText | debounce → GET search |
| list AA-04 / row | code/type/route | List/ListRow | GET size 50 |
| btnEdit AA-07 | Sửa | Button | → tai-san-danh-sach?id= |
| btnRemove AA-06 | Bớt | Button | open AA-08 |
| empty/error/retry AA-05 | … | Empty/Text/Button | **cấm** demoItems |
| pager | Trước / Sau | Pagination | pageSize 50 |
| mdConfirm AA-08 | Bớt | Modal+Button | DELETE soft · toast |

controlHint cite: `specs/_data-analy/tai-san-dieu-chinh-control-hint.md`

## Screens / zones (ids only)
- `#sc-tai-san-dieu-chinh` · AA-03…AA-08
- Pattern: List (+soft-delete modal) · FormMode none · tabs: none
- reviewUrl= (Design sau · dual file:// prototype)
- peerStdUrl= — (**cấm** mfeStdUrl)
- Frame: iOS 390×844 · Android 412×915
- demo=N/A · route `/tai-san/dieu-chinh` · alias `/asset/adjust`

## API / tasks (ids only)
- In-slug: GET asset/road-assets (?search&page&pageSize=50) · DELETE asset/road-assets/{id}
- real-data §A/B: PASS · map: none · progress: list refresh + soft-delete
- Device AC: offline error+retry · leave N/A · cấm native alert · guest gate · typography 13/≥16 · soft-delete only
- OUT: invent path · PUT typed CRUD · Kind B filter · export · FAB · ERP · mfeStdUrl · demoItems · hard delete
- sibling enqueue: none (Sửa reuse · DELETE same-slug)
- devSlash: /agent-dev-ios + /agent-dev-android
- Next: /agent-design-mobile
- Step 4b: N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-dieu-chinh-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-dieu-chinh-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-dieu-chinh-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-dieu-chinh-action-tree.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/STATUS.md
