# Handoff compact — data_analy

schemaVersion: 1
feature: cuc-tai-san-tra-cuu
packKind: list
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T21:24:50.000Z
taskId: task_6da9e80b

## Decisions
- changeScope: new_page (list RO · **cấm** typed CRUD)
- formPattern: N/A (list RO)
- mfe / be: BY-URL `/cuc/tai-san/tra-cuu` → AssetSearchListPage · BE `Linm.RMMS.WebService` Asset · BFF `RoadAssetsMobileController`
- query P1: `search` · `page` · `pageSize=20` · **cấm** invent Kind B type/zone filter / export
- open questions: none on live path

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Tra cứu, thống kê tài sản | Text | LOOKUP title |
| navBack | (hub) | BackButton | → cuc-tai-san |
| search | Tìm mã / loại / tuyến | SearchText | PH-02 · GET search |
| list | danh sách | List | GET road-assets |
| row.code/name | Mã / Tên | Text | card |
| row.type | Loại | Chip | assetTypeLabel |
| row.route | Tuyến | Text | shownRouteName |
| empty/error/retry | … | EmptyChrome/Text/Button | PH-04 |
| pager | Trang {page}/{total} | Pagination | PH-05 · size 20 |

## Screens / zones (ids only)
- PH-01..05 · `#sc-cuc-tai-san-tra-cuu` · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A

## API / tasks (ids only)
- GET asset/road-assets (?search&page&pageSize=20)
- OUT: invent path · CRUD · GET {id} on list · summary-by-type UI · ERP · mfeStdUrl
- sibling pending_confirm: cuc-tai-san-tra-cuu-detail · hoat-dong-tai-san-tra-cuu
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: list refresh only

## UNCLEAR
- none on live `asset/road-assets`

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-tra-cuu-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-tra-cuu-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-tra-cuu-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-tra-cuu-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-tai-san-tra-cuu.md
