# Handoff compact — data_analy

schemaVersion: 1
feature: cuc-nghiem-thu-danh-sach
packKind: list
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T03:42:46.000Z
taskId: task_25e4ad79

## Decisions
- changeScope: new_page (list RO · **cấm** typed CRUD / FAB Tạo)
- formPattern: N/A (list RO)
- mfe / be: BY-URL `/cuc/nghiem-thu/danh-sach` → AcceptListPage · BE `Linm.RMMS.WebService` Patrol · BFF catch-all `patrol/nghiem-thu`
- query P1: `search` · `page` · `pageSize=20` · **cấm** invent Kind B status/result filter / export
- open questions: none on live path

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Nghiệm thu | Text | LOOKUP accept.title |
| navBack | (hub) | BackButton | → cuc-nghiem-thu |
| search | Tìm mã / tuyến / kết quả | SearchText | PH-02 · GET search |
| list | danh sách NT | List | GET patrol/nghiem-thu |
| row.code | Mã | Text | card |
| row.route | Tuyến | Text | title fallback code |
| row.status/result | Trạng thái / Kết quả | Chip | DTO · ẩn result nếu empty |
| row.km | KM | Text | chainage helper |
| empty/error/retry | … | EmptyChrome/Text/Button | PH-04 |
| pager | Trang {page}/{total} | Pagination | PH-05 · size 20 |

## Screens / zones (ids only)
- PH-01..05 · `#sc-cuc-nghiem-thu-danh-sach` · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A

## API / tasks (ids only)
- GET patrol/nghiem-thu (?search&page&pageSize=20)
- OUT: invent path · CRUD · GET {id} on list · Kind B filter · FAB Tạo · ERP · mfeStdUrl
- sibling pending_confirm: cuc-nghiem-thu-danh-sach-detail · hoat-dong-nghiem-thu-danh-sach
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: list refresh only

## UNCLEAR
- none on live `patrol/nghiem-thu`

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-danh-sach-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-danh-sach-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-danh-sach-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-danh-sach-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-nghiem-thu-danh-sach.md
