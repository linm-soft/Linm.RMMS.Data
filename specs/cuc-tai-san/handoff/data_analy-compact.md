# Handoff compact — data_analy

schemaVersion: 1
feature: cuc-tai-san
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T01:32:40.000Z
taskId: task_8128b914

## Decisions
- changeScope: new_page (hub static · **cấm** typed CRUD · **cấm** invent tile routes)
- formPattern: N/A (hub · no submit)
- mfe / be: BY-URL `/cuc/tai-san` → AssetHubPage (ActivityAssetPage) · URL-MAP **api: —** · BE N/A trên slug · BFF none
- CTA P1: `data-field=assetSearch` → `cuc-tai-san-tra-cuu` (done cite) · twin hub `hoat-dong-tai-san` pending_confirm
- 6 tiles: placeholder only (no `to`) · LOOKUP + pending copy
- open questions: none on live hub path

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Quản lý tài sản kết cấu hạ tầng | Text | LOOKUP assetTitle |
| navBack | (dbvn/hoat-dong) | BackButton | useActivityBase |
| tileRoad..Other | 6 loại TS | HubTile | placeholder · no nav |
| tilePending | Chưa có màn hình. | Text | LOOKUP placeholder |
| btnSearch | Tra cứu, thống kê tài sản | NavLink | assetSearch → list |
| focus | ?focus= | Scroll | chrome only |

## Screens / zones (ids only)
- LAY-ASSET · PH-HUB · `#sc-cuc-tai-san` · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A

## API / tasks (ids only)
- api: — (hub)
- OUT: invent hub API · invent tile product routes · ERP · mfeStdUrl · gộp list/detail
- sibling: cuc-tai-san-tra-cuu=done · hoat-dong-tai-san=pending_confirm
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: none

## UNCLEAR
- none on live hub (api — · web SSOT)

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-tai-san.md
