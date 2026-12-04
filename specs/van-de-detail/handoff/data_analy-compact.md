# Handoff compact — data_analy

schemaVersion: 1
feature: van-de-detail
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T11:11:48.000Z
taskId: task_6ce155ad

## Decisions
- changeScope: new_page (sheet INC-D · GET by id · close + peer CTAs · **cấm** typed CRUD / export invent)
- formPattern: IncidentDetail read sheet · owns chrome «Chi tiết sự cố» · photos RO
- mfe / be: BY-URL `/van-de/:id` → IncidentDetailPage · GET `incident/incidents/{id}` · POST `…/{id}/close` · Incident domain · **cấm ERP.***
- parent: van-de card/icon · after van-de-moi · back → van-de · GPS map-focus on van-de
- siblings: van-de-trao-doi · uoc-luong · cong-viec (nav only · **không** enqueue this turn)
- peer: incident-detail · web-rmms-incident — **không** overwrite
- CTX: created docs/context/features/van-de-detail.md this run
- open questions: GAP-MOB-VDD-DUAL-01 Design proto · GAP-MOB-VDD-ROLE-01 roleCaps · GAP-MOB-VDD-GPS-01 no fake coords
- filter: none · export: none · toolbar: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Chi tiết sự cố | LargeTitle | INC-D owns chrome |
| code / status | Mã · TT | Text / Badge | GET |
| rows.* | loại/tuyến/Km/mức/GPS/… | ListRow | GET IncidentDto |
| photos | Ảnh | Gallery RO | mediaIds · pins |
| btnChat | Trao đổi | PeerButton | → van-de-trao-doi |
| btnEstimate | Ước lượng | PeerButton | → uoc-luong |
| btnAssign | Giao việc xử lý | PeerButton | roleCaps → cong-viec |
| closeNote / btnClose | Ghi chú / Đóng | Textarea / Primary | POST close |
| export/PUT/DELETE | — | OUT | cấm invent |

## Screens / zones (ids only)
- INC-D · hero · rows.* · detail.photos · entry.chatIcon · peer.estimate · assignCta · close.note · detail.close
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- GET incident/incidents/{id}
- POST incident/incidents/{id}/close (Note opt)
- optional GET files/{id}/object
- OUT: invent api/v1/van-de* · assign POST · PUT/DELETE · Excel/export · list/create/checklist/chat forms
- enqueue: none
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none (GPS → van-de map-focus) · §E: load/close/peer-nav

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-detail-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-detail-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-detail-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-detail-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/van-de-detail.md
- peer: docs/context/features/incident-detail.md · van-de.md · van-de-moi.md
