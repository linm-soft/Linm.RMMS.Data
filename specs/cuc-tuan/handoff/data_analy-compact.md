# Handoff compact — data_analy

schemaVersion: 1
feature: cuc-tuan
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T03:10:13.000Z
taskId: task_0e59f289

## Decisions
- changeScope: new_page (hub static · **cấm** typed CRUD · **cấm** invent tiles ngoài web)
- formPattern: N/A (hub · no submit)
- mfe / be: BY-URL `/cuc/tuan` → PatrolActivityPage · URL-MAP **api: —** · BE N/A trên slug · BFF none
- CTA P1: tileRoad → `cuc-tuan-tuan-duong` (done) · tileInspect → `cuc-tuan-tuan-kiem` (done) · twin `hoat-dong-tuan` pending_confirm
- open questions: none on live hub path

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Hoạt động Tuần đường và Tuần kiểm đường bộ | Text | LOOKUP patrolTitle |
| navBack | (dbvn/hoat-dong) | BackButton | useActivityBase |
| tileRoad | Tuần đường | HubTile/NavLink | → cuc-tuan-tuan-duong |
| tileRoadSub | Ghi nhận… | Text | LOOKUP patrolRoadSub |
| tileInspect | Tuần kiểm | HubTile/NavLink | → cuc-tuan-tuan-kiem |
| tileInspectSub | Kiểm tra… | Text | LOOKUP patrolInspectSub |

## Screens / zones (ids only)
- LAY-PAT · PH-HUB · `#sc-cuc-tuan` · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A

## API / tasks (ids only)
- api: — (hub)
- OUT: invent hub API · invent tile 3+ · ERP · mfeStdUrl · gộp list/detail
- sibling: cuc-tuan-tuan-duong=done · cuc-tuan-tuan-kiem=done · hoat-dong-tuan=pending_confirm
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: none

## UNCLEAR
- none on live hub (api — · web SSOT PatrolActivityPage)

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-tuan.md
