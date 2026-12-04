# Handoff compact — data_analy

schemaVersion: 1
feature: cuc-tuan-tuan-duong
packKind: list
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T23:35:00.000Z
taskId: task_dd1d8417

## Decisions
- changeScope: new_page (list RO · **cấm** typed CRUD)
- formPattern: N/A (list view · search + pager)
- mfe / be: BY-URL `/cuc/tuan/tuan-duong` → PatrolRoadListPage · BE `Linm.RMMS.WebService` Patrol · BFF mobile-bff proxy
- twin: hoat-dong-tuan-tuan-duong same component · reuse · no fork
- toolbar/export: **none** P1
- open questions: twin alias ownership for enqueue · detail sibling timing (PO/TL)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| searchInput | Tìm mã / tuyến / người tuần | SearchField | PH-02 |
| searchBtn | Tìm | TextButton | submit → page=1 |
| listHost | Danh sách | List | GET sessions |
| rowCode/Route/Status | Mã / Tuyến / Status | Text/Chip | PatrolSessionDto |
| rowDate/User/Km | Ngày tuần / Người tuần / KM | Text | ICT · chainage |
| empty/error/retry | Empty states | EmptyState / SecondaryButton | PH-04 |
| pager* | Trang {page}/{total} | IconButton/Text | PH-05 · size 20 |

## Screens / zones (ids only)
- PH-01..05 · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A

## API / tasks (ids only)
- GET patrol/sessions?patrolType=Tuần đường&search&page&pageSize
- OUT: invent cuc-tuan-tuan-duong · POST/PUT/DELETE · export · ERP
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: N/A · §E: GET refresh only · write = OUT list

## UNCLEAR
- none on live patrol/sessions + patrolType
- twin ownership · detail sibling enqueue timing

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-duong-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-duong-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-duong-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-duong-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-tuan-tuan-duong.md
