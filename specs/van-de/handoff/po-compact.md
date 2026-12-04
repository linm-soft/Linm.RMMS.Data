# Handoff compact — po

schemaVersion: 1
feature: van-de
packKind: list
role: po
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T00:27:00.000Z
taskId: task_23829505

## Decisions
- changeScope: new_page (list INC-L · filter · cards · FAB nav · **cấm** typed CRUD / ERP.* / export)
- formPattern: N/A (list + filter sheet/chips · no write on slug)
- APIs: GET `incident/incidents` (+ road-routes · optional patrol) · DOMAIN Incident · Step 4b N/A
- entry: Home «Vấn đề» / shell Incident · back `trang-chu` · `/van-de` · INC-L
- CTX: created `docs/context/features/van-de.md` · cite peers incident-list · web-rmms-incident
- filter: sheet+chips+orgBand · export: none · demo: N/A
- DoD: dual list · live GET · filter persist · map embed peer · FAB/nav siblings · no mock
- siblings: van-de-moi · van-de-detail · van-de-checklist · van-de-trao-doi (pending_confirm · cấm start)
- open questions: GAP-F-VD-04 siblings enqueue only · VD-01..03 closed

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Quản lý vấn đề | LargeTitle | INC-L |
| btnFilter | Lọc | Toolbar | filter.sheet |
| btnChecklist | Mẫu kiểm tra | Toolbar | write → checklist |
| segment | Danh sách / Bản đồ | Segment | map=peer Gis |
| chips | status/severity | Chip | open · high/medium |
| orgBand | summary/group | Band | page.summary |
| card.* | title/type/place/… | Card | GET → detail |
| fabCreate | Tạo | FAB | → van-de-moi |
| export/CRUD | — | OUT | cấm invent |

## Screens / zones (ids only)
- INC-L · segment · filter.sheet · chips · fabCreate · banner.vis · incident.map
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- action: list + filter only · siblings không gộp

## Device AC (ids)
- AC-VD-01..16 · appear live · empty/error/offline · filter persist · map embed · write-nav · dual · token · no raw alert

## API / tasks (ids only)
- GET incident/incidents · integration/road-routes/search · optional patrol
- OUT: invent api/v1/van-de · ERP.* · POST create/close/assign · export
- enqueue: van-de-moi · van-de-detail · van-de-checklist · van-de-trao-doi
- T-*: Design dual pack next

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/po/requirement.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/van-de.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/handoff/data_analy-compact.md
