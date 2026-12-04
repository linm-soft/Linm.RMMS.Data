# Handoff compact — po

schemaVersion: 1
feature: cuc-tuan
packKind: hub
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T03:13:16.000Z
taskId: task_087b1ef3

## Decisions
- changeScope: new_page (hub static · **cấm** typed CRUD · **cấm** invent tiles ngoài web)
- formPattern: N/A (hub · no submit)
- mfe / be: BY-URL `/cuc/tuan` · api: — · BFF none · **cấm** mfeStdUrl · ERP.*
- CTA P1: tileRoad → `cuc-tuan-tuan-duong` (done) · tileInspect → `cuc-tuan-tuan-kiem` (done)
- twin `hoat-dong-tuan` pending_confirm · **cấm** auto start
- DoD: auth + LOOKUP title + đúng 2 live tiles · offline OK sau auth
- analy hash skip: sha256:9bf5f868…da414fa · **cấm** re-scan demo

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
- SC-01 hub · LAY-PAT · PH-HUB · `#sc-cuc-tuan` · tabs:none
- peerStdUrl= — · demo=N/A
- Device AC: AC-HUB-01…07

## API / tasks (ids only)
- api: — (hub)
- OUT: invent hub API · tile 3+ · ERP · mfeStdUrl · gộp list/detail · typed CRUD
- sibling: tuan-duong=done · tuan-kiem=done · hoat-dong-tuan=pending_confirm
- T-*: (TL next · Design dual prototype)

## real-data
- §A/B: yes · §D map: none · §E: none · bind LOOKUP only

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/handoff/data_analy-compact.md
