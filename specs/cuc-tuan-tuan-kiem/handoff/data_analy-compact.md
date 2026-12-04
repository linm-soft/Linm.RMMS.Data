# Handoff compact — data_analy

schemaVersion: 1
feature: cuc-tuan-tuan-kiem
packKind: list
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T02:05:54.000Z
taskId: task_5c7886be

## Decisions
- changeScope: new_page (list RO · **cấm** typed CRUD)
- formPattern: N/A (list · session picker + search + findings + journal RO + pager)
- mfe / be: BY-URL `/cuc/tuan/tuan-kiem` → PatrolInspectListPage · BE `Linm.RMMS.WebService` Patrol · BFF mobile-bff proxy
- twin: hoat-dong-tuan-tuan-kiem same component · reuse · no fork
- session gate: **cấm** findings GET without sessionId
- toolbar/export: **none** P1
- open questions: twin alias ownership · detail sibling timing (PO/TL)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| sessionPicker | Phiên tuần kiểm | Select | PH-01 · GET sessions patrolType=Tuần kiểm |
| searchInput | Tìm mã / hạng mục / loại | SearchField | PH-02 · client haystack |
| searchBtn | Tìm | TextButton | submit → page=1 |
| listHost | Phát hiện | List | GET findings?sessionId= |
| rowCode/HangMuc/Kind/Status | Mã / Hạng mục / Loại / Status | Text/Chip | PatrolFindingDto |
| rowKm/Due | KM / Hạn xử lý | Text | chainage · dueAt ICT |
| journalHost | Nhật ký đã duyệt | List | reviewed-journal-lines · static |
| needSession/empty/error/retry | Empty states | EmptyState / SecondaryButton | PH-04 |
| pager* | Trang {page}/{total} | IconButton/Text | PH-05 · size 20 |

## Screens / zones (ids only)
- PH-01..05 · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A

## API / tasks (ids only)
- GET patrol/sessions?patrolType=Tuần kiểm&page&pageSize=50
- GET patrol/findings?sessionId&page&pageSize=20
- GET patrol/sessions/{sessionId}/reviewed-journal-lines
- OUT: invent cuc-tuan-tuan-kiem · findings-without-session · POST/PUT/DELETE · export · ERP
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: N/A · §E: GET refresh only · write = OUT list · session gate HARD

## UNCLEAR
- none on live sessions + findings + reviewed-journal-lines
- twin ownership · detail sibling enqueue timing

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-kiem-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-kiem-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-kiem-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-kiem-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-tuan-tuan-kiem.md
