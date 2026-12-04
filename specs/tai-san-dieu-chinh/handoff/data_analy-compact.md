# Handoff compact — data_analy

schemaVersion: 1
feature: tai-san-dieu-chinh
packKind: list
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T15:36:23.000Z
taskId: task_d77828c2

## Decisions
- changeScope: new_page (list + soft DELETE modal · Sửa→peer · **cấm** typed CRUD/PUT)
- formPattern: N/A (list + confirm modal)
- mfe / be: BY-URL `/tai-san/dieu-chinh` → AssetAdjustPage · BE `Linm.RMMS.WebService` Asset · BFF `RoadAssetsMobileController`
- query P1: `search` debounce · `page` · `pageSize=50` · **cấm** invent Kind B filter / export / PUT
- Sửa: reuse `tai-san-danh-sach?id=` · Bớt: DELETE soft cùng slug AA-08
- open questions: none on live path

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Bớt hoặc sửa tài sản | Text | LOOKUP title |
| navBack | Quay lại | BackButton | → tai-san |
| search | Tìm mã / loại / tuyến… | SearchText | AA-03 · debounce → GET search |
| list | danh sách | List | GET road-assets · size 50 |
| row | code/type/route | ListRow | AA-04 |
| btnEdit | Sửa | Button | AA-07 → tai-san-danh-sach?id= |
| btnRemove | Bớt | Button | AA-06 → AA-08 |
| empty/error/retry | … | EmptyChrome/Text/Button | AA-05 |
| pager | Trước / Sau | Pagination | pageSize 50 |
| mdConfirm | Bớt | Button | AA-08 · DELETE soft |

## Screens / zones (ids only)
- AA-03..AA-08 · `#sc-tai-san-dieu-chinh` · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A

## API / tasks (ids only)
- GET asset/road-assets (?search&page&pageSize=50)
- DELETE asset/road-assets/{id}
- OUT: invent path · PUT typed CRUD · Kind B filter · export · ERP · mfeStdUrl · hard delete
- sibling enqueue: none (Sửa reuse tai-san-danh-sach · DELETE same-slug)
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: list refresh + soft-delete

## UNCLEAR
- none on live `asset/road-assets` GET+DELETE

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-dieu-chinh-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-dieu-chinh-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-dieu-chinh-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-dieu-chinh-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/tai-san-dieu-chinh.md
