# Handoff compact — data_analy

schemaVersion: 1
feature: van-de
packKind: list
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T17:24:54.000Z
taskId: task_ad71cb31

## Decisions
- changeScope: new_page (list INC-L · filter · cards · FAB nav · **cấm** typed CRUD / export invent)
- formPattern: N/A (list + filter sheet/chips · no write on slug)
- mfe / be: BY-URL `/van-de` → IncidentListPage · GET `incident/incidents` · road-routes/search · optional patrol session/findings · Incident domain · **cấm ERP.***
- parent: shell Incident tab / Home «Vấn đề» · back → `trang-chu`
- siblings: van-de-moi · van-de-detail · van-de-checklist · van-de-trao-doi (enqueue)
- peer: incident-list · web-rmms-incident · ban-do embed · cong-viec assign — **không** overwrite
- CTX: MISSING van-de.md — PO tạo · cite peers
- open questions: GAP-F-VD-01 CTX · GAP-F-VD-02 map embed · GAP-F-VD-03 export OUT · GAP-F-VD-04 siblings enqueue
- filter: sheet+chips+orgBand · export: none · toolbar: filter (+ checklist write)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Quản lý vấn đề | LargeTitle | INCIDENT_LOOKUP_STATIC |
| btnFilter | Lọc | Toolbar | filter sheet |
| btnChecklist | Mẫu kiểm tra | Toolbar | write → checklist |
| segment | Danh sách / Bản đồ | Segment | map=peer Gis |
| chips | status/severity | Chip | open · high/medium |
| orgBand | summary/group | Band | page.summary |
| card.* | title/type/place/… | Card | GET IncidentDto |
| fabCreate | Tạo | FAB | → van-de-moi |
| export/CRUD/close | — | OUT | cấm invent |

## Screens / zones (ids only)
- INC-L (list cards) · segment · filter.sheet · chips · fabCreate · banner.vis · incident.map
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=sheet+chips · export=none · toolbar=filter(+checklist)

## API / tasks (ids only)
- GET incident/incidents?page=1&pageSize=50 (+ search/status/severity/incidentType/routeName/fromDate/toDate/group/km*)
- GET integration/road-routes/search
- GET patrol/sessions/{id} · patrol/findings (optional sessionId)
- OUT: POST create/close/assign · export · invent api/v1/van-de
- enqueue: van-de-moi · van-de-detail · van-de-checklist · van-de-trao-doi
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: embed peer · §E: offline/load/empty/error/filter/map/nav

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/van-de.md (MISSING · PO)
- peer: docs/context/features/incident-list.md · web-rmms-incident.md
