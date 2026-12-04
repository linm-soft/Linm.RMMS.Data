# Handoff compact — data_analy

schemaVersion: 1
feature: thong-bao
packKind: list
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T09:52:18.000Z
taskId: task_bc71b6e4

## Decisions
- changeScope: new_page (list inbox · mark-read · **cấm** typed CRUD / filter invent)
- formPattern: N/A (list + reload + unread tap)
- mfe / be: BY-URL `/thong-bao` → OpsInboxPage · GET `notification/inbox` · POST `…/{id}/mark-read` · Notification domain · **cấm ERP.***
- parent: shell / Home bell · guest CTA → `trang-chu`
- siblings: none (web **no detail P1**)
- peer: `ops` legacy `#sc-ops` — same API · **không** overwrite
- CTX: MISSING — PO tạo từ packet
- open questions: GAP-F-TB-01 filter OUT · GAP-F-TB-02 mark-all OUT
- filter: none · export: none · toolbar: reload

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thông báo | LargeTitle | OPS_LOOKUP_STATIC |
| btnReload | Làm mới | Toolbar | GET refetch |
| guestGate | Đăng nhập… | Empty+CTA | → trang-chu |
| row.title | title | Text | GET title |
| row.unread | Chưa đọc | Badge/dot | isUnread |
| row.priority/type | chips | Chip meta | optional |
| row.sentAt | datetime | Text datetime | sentAt\|\|createdAt ICT |
| markRead | tap unread | Row action | POST mark-read |
| search/filter/export/detail | — | OUT | cấm invent |

## Screens / zones (ids only)
- OP-02 (list) · OP-03 (row) · OP-04 (unread) · OP-06 (empty/guest)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none · toolbar=reload

## API / tasks (ids only)
- GET notification/inbox?page=1&pageSize=50
- POST notification/inbox/{id}/mark-read
- OUT: filter UI · mark-all · create/edit/delete · GET by id detail · api/v1/ops
- peer: ops (done · không overwrite)
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: guest/load/empty/error/mark-read/reload

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/thong-bao-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/thong-bao-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/thong-bao-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/thong-bao-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/thong-bao.md (MISSING · PO)
