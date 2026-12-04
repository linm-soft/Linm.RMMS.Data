# Handoff compact — po

schemaVersion: 1
feature: cuc-tai-san
packKind: hub
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T01:36:00.000Z
taskId: task_c2da25f2

## Decisions
- changeScope: new_page (hub static · formPattern=N/A · **cấm** typed CRUD / Lưu)
- mfe / be: BY-URL `/cuc/tai-san` · api — · BFF none · **cấm** ERP.* · mfeStdUrl
- AC DoD: auth + LOOKUP title + 6 placeholder tiles + CTA assetSearch → cuc-tai-san-tra-cuu
- CTA P1: data-field=assetSearch · sibling done cite · twin hoat-dong-tai-san pending_confirm
- 6 tiles: placeholder only · tap no-op · **cấm** invent tile routes
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Quản lý tài sản kết cấu hạ tầng | Text | LOOKUP assetTitle |
| navBack | (dbvn/hoat-dong) | BackButton | useActivityBase |
| tileRoad..Other | 6 loại TS | HubTile | placeholder · no nav |
| tilePending | Chưa có màn hình. | Text | LOOKUP placeholder |
| btnSearch | Tra cứu, thống kê tài sản | NavLink | → tra-cuu |
| focus | ?focus= | Scroll | chrome only |

## Screens / zones (ids only)
- #sc-cuc-tai-san · LAY-ASSET · PH-HUB · reviewUrl=(Design)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · hash skip analy

## API / tasks (ids only)
- api: — (hub)
- OUT: invent hub API · invent tile routes · ERP · mfeStdUrl · gộp list/detail · Lưu
- sibling: cuc-tai-san-tra-cuu=done · hoat-dong-tai-san=pending_confirm
- T-*: Design/SA/TL next · Device AC in requirement §6

## real-data
- §A/B: yes · analyHash sha256:4b102841…d8b1fb5 · §D/E none

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/handoff/data_analy-compact.md
