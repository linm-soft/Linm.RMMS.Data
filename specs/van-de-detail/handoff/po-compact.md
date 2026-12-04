# Handoff compact — po

schemaVersion: 1
feature: van-de-detail
packKind: sheet
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T11:15:08.000Z
taskId: task_15461d83

## Decisions
- changeScope: new_page (sheet INC-D · GET by id · close + peer CTAs · **cấm** typed CRUD / export invent)
- thisAction: Chi tiết sự cố only · 1 action = 1 feature
- formPattern: IncidentDetail read sheet · owns chrome «Chi tiết sự cố» · photos RO
- mfe / be: BY-URL `/van-de/:id` → native owner · GET `incident/incidents/{id}` · POST `…/{id}/close` · **cấm ERP.*** · **cấm** invent van-de API
- parent: van-de card/icon · after van-de-moi · back → van-de · GPS map-focus on van-de
- siblings: van-de-trao-doi · uoc-luong · cong-viec (nav only · **không** enqueue)
- peer: incident-detail · web-rmms-incident — **không** overwrite
- DoD: AC-01…10 dual · live bind · close roleCaps · no fake GPS · banner+retry on GET fail
- open questions: GAP-MOB-VDD-DUAL-01 Design · GAP-MOB-VDD-ROLE-01 Dev · GAP-MOB-VDD-GPS-01 Dev
- filter: none · export: none · toolbar: none · tabs: none
- analy: hash skip · control-hint + real-data reused · **cấm** re-scan demo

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
- T-*: Design dual + Dev roleCaps next

## Device AC (ids)
- AC-01 live bind · AC-02 photos RO · AC-03 peer nav · AC-04 assign caps
- AC-05 close · AC-06 GET fail banner · AC-07 GPS no fake · AC-08 back/title
- AC-09 phone≤430 · AC-10 dual proto+reviewUrl

## real-data
- §A/B: yes · §D map: none (GPS → van-de map-focus) · §E: load/close/peer-nav

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-detail-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-detail-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-detail-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/handoff/data_analy-compact.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/van-de-detail.md
