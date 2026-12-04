# Handoff compact — po

schemaVersion: 1
feature: cong-viec
packKind: list
role: po
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T04:15:00.000Z
taskId: task_d402cb21

## Decisions
- changeScope: new_page (list GV-W · filter sheet · orgBand · cards · hub qlHat · peer icons · **cấm** typed CRUD / ERP.* / export)
- formPattern: N/A (list + filter · no write on primary DoD; `?mode=assign` in-slug embed · không list DoD)
- APIs: GET `maintenance/work-orders` (+ road-routes · opt init-data) · DOMAIN Maintenance · Step 4b N/A
- entry: Home «Công việc» / shell Work · back `trang-chu` · `/cong-viec` · GV-W
- CTX: created `docs/context/features/cong-viec.md` · cite peers mnt-list · web-rmms-work
- filter: sheet+orgBand · export: none · demo: N/A
- DoD: dual list · live GET · filter persist · hub qlHat · peer-nav siblings · no mock
- siblings: cong-viec-detail · cong-viec-tien-do · cong-viec-nhat-ky · cong-viec-trao-doi · uoc-luong · van-de (pending_confirm · cấm start)
- open questions: GAP-F-CV-04 siblings enqueue only · CV-01..03 closed

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Danh sách công việc | LargeTitle | GV-W |
| btnFilter | Lọc | Toolbar | filter.sheet |
| orgBand | summary/group | Band | page.summary |
| search | Tìm kiếm công việc… | SearchField | GET search |
| hubAssign | Giao việc xử lý | HubRow | qlHat only |
| card.* | title/org/facts/status | Card | GET → detail |
| act.* | chat/progress/log/estimate | Icon | sibling nav |
| export/CRUD | — | OUT | cấm invent |

## Screens / zones (ids only)
- GV-W · WORK-L · filter.sheet · row-mnt-hub · mnt-search · mode=assign embed
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- action: list + filter only · siblings không gộp

## Device AC (ids)
- AC-CV-01..18 · appear live · empty/error/offline · filter persist · search · hub qlHat · watchOnly · peer-nav · dual · token · no raw alert · mode=assign

## API / tasks (ids only)
- GET maintenance/work-orders · integration/road-routes/search · opt init-data
- OUT: invent api/v1/cong-viec · ERP.* · POST progress/comments · export
- enqueue: cong-viec-detail · cong-viec-tien-do · cong-viec-nhat-ky · cong-viec-trao-doi · uoc-luong · van-de
- T-*: Design dual pack next

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/po/requirement.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cong-viec.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cong-viec-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cong-viec-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/handoff/data_analy-compact.md
