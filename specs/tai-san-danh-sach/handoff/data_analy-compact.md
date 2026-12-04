# Handoff compact — data_analy

schemaVersion: 1
feature: tai-san-danh-sach
packKind: list
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T13:43:02.000Z
taskId: task_cd6e49e5

## Decisions
- changeScope: new_page (list+detail RO same-slug · **cấm** typed CRUD)
- formPattern: N/A (list+detail RO)
- mfe / be: BY-URL `/tai-san/danh-sach` → AssetListPage · BE `Linm.RMMS.WebService` Asset · BFF `RoadAssetsMobileController`
- query P1: `search` debounce · `page` · `pageSize=50` · optional `type`/`zoneOrgCode` passthrough · **cấm** invent Kind B filter / export / PUT
- detail: same-slug `?id=` · pin → `ban-do?focus=` reuse
- open questions: none on live path

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Danh sách tài sản | Text | LOOKUP title · detail.title |
| navBack | Quay lại | BackButton | list→tai-san · detail clear id |
| search | Tìm mã / loại / tuyến… | SearchText | AL-03 · debounce → GET search |
| list | danh sách | List | GET road-assets · size 50 |
| row | name/type/code·route·km | ListRow | AL-06 → ?id= |
| empty/error/retry | … | EmptyChrome/Text/Button | AL-05 |
| pager | Trước / Sau | Pagination | pageSize 50 |
| detail.* | Chi tiết RO | ReadonlyField | AL-11 |
| pinMap | Xem trên bản đồ | Button | AL-12 → ban-do |

## Screens / zones (ids only)
- AL-03..AL-13 · `#sc-tai-san-danh-sach` · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A

## API / tasks (ids only)
- GET asset/road-assets (?search&page&pageSize=50&type&zoneOrgCode)
- GET asset/road-assets/{id}
- OUT: invent path · CRUD/PUT · Kind B filter · export · ERP · mfeStdUrl
- sibling enqueue: none (detail same-slug · ban-do reuse)
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none (pin nav) · §E: list/detail refresh only

## UNCLEAR
- none on live `asset/road-assets`

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-danh-sach-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-danh-sach-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-danh-sach-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-danh-sach-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/tai-san-danh-sach.md
