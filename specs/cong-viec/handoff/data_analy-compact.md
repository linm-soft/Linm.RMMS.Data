# Handoff compact — data_analy

schemaVersion: 1
feature: cong-viec
packKind: list
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T04:10:00.000Z
taskId: task_fb2905fb

## Decisions
- changeScope: new_page (list GV-W · filter sheet · orgBand · cards · hub qlHat · peer icons · **cấm** typed CRUD / export invent)
- formPattern: N/A (list + filter · no write mutate on primary list DoD; `?mode=assign` in-slug embed)
- mfe / be: BY-URL `/cong-viec` → WorkListPage · GET `maintenance/work-orders` · `integration/road-routes/search` · Maintenance domain · **cấm ERP.***
- parent: shell Work tab / Home «Công việc» · back → `trang-chu`
- siblings: cong-viec-detail · cong-viec-tien-do · cong-viec-nhat-ky · cong-viec-trao-doi · uoc-luong · van-de (hub) — enqueue
- peer: mnt-list · web-rmms-work — **không** overwrite
- CTX: MISSING cong-viec.md — PO tạo · cite peers
- open questions: GAP-F-CV-01 CTX · GAP-F-CV-02 assign embed DoD · GAP-F-CV-03 export OUT · GAP-F-CV-04 siblings enqueue
- filter: sheet+orgBand · export: none · toolbar: filter

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Danh sách công việc | LargeTitle | WORK_LOOKUP_STATIC |
| btnFilter | Lọc | Toolbar | filter sheet |
| orgBand | summary/group | Band | page.summary |
| search | Tìm kiếm công việc… | SearchField | GET search debounce |
| hubAssign | Giao việc xử lý | HubRow | qlHat only |
| card.* | title/org/facts/status | Card | GET WorkOrderDto |
| act.* | chat/progress/log/estimate | Icon | sibling nav |
| export/CRUD | — | OUT | cấm invent |

## Screens / zones (ids only)
- GV-W (list) · WORK-L (card) · filter.sheet · row-mnt-hub · mnt-search · mode=assign embed
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=sheet+orgBand · export=none · toolbar=filter

## API / tasks (ids only)
- GET maintenance/work-orders?page=1&pageSize=50 (+ search/routeName/fromDate/toDate/group/incidentId/status/overdue)
- GET integration/road-routes/search
- GET maintenance/work-orders/init-data (opt)
- OUT: POST progress/comments/create · export · invent api/v1/cong-viec
- enqueue: cong-viec-detail · cong-viec-tien-do · cong-viec-nhat-ky · cong-viec-trao-doi · uoc-luong · van-de
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: offline/load/empty/error/filter/nav · **cấm** fake rows

## UNCLEAR
- none (GAPs documented · không chặn DoR)

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cong-viec-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cong-viec-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cong-viec-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cong-viec-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cong-viec.md (MISSING · PO)
- peer: docs/context/features/mnt-list.md · web-rmms-work.md
